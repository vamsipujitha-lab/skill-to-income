// Builds js/data/reported.js from reviewed intake entries. Runs on our machine only.
//   node tools/reported-build.js --raw raw1.jsonl [raw2.jsonl ...] --dec dec1.jsonl [dec2.jsonl ...] [--pat pat.jsonl] [--keep]
// raw*.jsonl: what we wrote while reading reports (used for source labels and first-hand flags).
// dec*.jsonl: reviewed entries {q, c, t, g, st, r, co[], yr[], src[]} or {drop}.
// pat*.jsonl: short round patterns {co, yr, t, src[]}.
// --keep: also keep the entries already in js/data/reported.js (so a weekly run adds to them instead of replacing).
// Links are cleaned (no tracking parts, no mirrors) and repeats are joined (same course and same words).
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), out = path.join(root, "js/data/reported.js");
const args = process.argv.slice(2), lists = { raw: [], dec: [], pat: [] }; let cur = null, keep = false;
args.forEach(a => { if (a === "--keep") keep = true; else if (a.startsWith("--")) cur = a.slice(2); else if (cur && lists[cur]) lists[cur].push(a) });
const jl = f => fs.readFileSync(f, "utf8").split(/\r?\n/).filter(x => x.trim()).map((x, i) => { try { return JSON.parse(x) } catch (e) { console.error(`${f}:${i + 1} is not JSON`); return null } }).filter(Boolean);

// ---- links ----
const MIRROR = [[/^(redlib|libreddit|teddit)\.[^/]+$|^(old|new|np|i)\.reddit\.com$/, "www.reddit.com"], [/^[a-z-]+\.glassdoor\.[a-z.]+$|^glassdoor\.[a-z.]+$/, "www.glassdoor.co.in"]];
function cleanUrl(u) { let x; try { x = new URL(String(u).trim()) } catch (e) { return "" } if (x.protocol !== "https:" && x.protocol !== "http:") return "";
  x.protocol = "https:"; MIRROR.forEach(([re, h]) => { if (re.test(x.hostname) && !(h === "www.reddit.com" && !/^\/r\//.test(x.pathname))) x.hostname = h });
  [...x.searchParams.keys()].forEach(k => { if (/^(utm_|fbclid|gclid|ref|source|si|vyral|aff|trk|share)/i.test(k)) x.searchParams.delete(k) });
  x.hash = "";
  const md = /^\/@[^/]+\/.*-([0-9a-f]{10,14})$/.exec(x.pathname); if (/(^|\.)medium\.com$/.test(x.hostname) && md) { x.hostname = "medium.com"; x.pathname = "/p/" + md[1]; x.search = "" } // no author handle in our links
  if (x.hostname === "ambitionbox.com") x.hostname = "www.ambitionbox.com";
  return x.toString().replace(/\?$/, "") }
const SITE = { "leetcode.com": "LeetCode Discuss", "www.geeksforgeeks.org": "GeeksforGeeks", "geeksforgeeks.org": "GeeksforGeeks", "www.jointaro.com": "Taro", "jointaro.com": "Taro",
  "www.ambitionbox.com": "AmbitionBox", "www.glassdoor.co.in": "Glassdoor", "www.reddit.com": "Reddit", "medium.com": "Medium", "dev.to": "DEV Community", "gateoverflow.in": "GATE Overflow" };
const siteName = u => { try { const h = new URL(u).hostname; return SITE[h] || (/medium\.com$/.test(h) ? "Medium" : h.replace(/^www\./, "")) } catch (e) { return "" } };

// ---- sources from the raw notes ----
const raw = new Map();
lists.raw.forEach(f => jl(f).forEach(r => { const u = cleanUrl(r.src); if (u && !raw.has(u)) raw.set(u, r) }));
const clean = s => String(s || "").replace(/^\(aggregator\)\s*/i, "").trim();
const label = u => { const r = raw.get(u) || {}, co = clean(r.co), ro = String(r.role || "").trim(); const who = (co && ro && ro.toLowerCase().includes(co.toLowerCase()) ? ro : co && ro && co.toLowerCase().includes(ro.toLowerCase()) ? co : [co, ro].filter(Boolean).join(" ")).replace(/\s+/g, " ").slice(0, 60);
  return [who || "Interview report", r.yr, siteName(u)].filter(Boolean).join(", ") };

// ---- old entries (with --keep) ----
let old = { src: {}, q: [], pat: [] };
if (keep && fs.existsSync(out)) { const c = vm.createContext({}); vm.runInContext(fs.readFileSync(out, "utf8") + ";globalThis.__=REPORTED;", c); old = c.__ }
const oldUrl = id => (old.src[id] || [])[1];

// ---- entries ----
const nz = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const byKey = new Map(), drops = [];
const add = e => { const q = String(e.q || "").replace(/\s+/g, " ").trim(); if (!q || !e.c) return;
  const key = e.c + "|" + nz(q), src = (e.src || []).map(cleanUrl).filter(Boolean);
  if (!src.length) { drops.push("no source: " + q.slice(0, 60)); return }
  const x = byKey.get(key) || { q, c: e.c, t: e.t || "", g: e.g, st: e.st === "r" ? "r" : "v", r: e.r || "", co: [], yr: [], src: [] };
  if (e.st === "r") x.st = "r"; if (!x.t && e.t) x.t = e.t; if (!x.r && e.r) x.r = e.r;
  (e.co || []).map(clean).filter(Boolean).forEach(c => x.co.includes(c) || x.co.push(c));
  (e.yr || []).filter(y => Number.isInteger(y)).forEach(y => x.yr.includes(y) || x.yr.push(y));
  src.forEach(u => x.src.includes(u) || x.src.push(u)); byKey.set(key, x) };
old.q.forEach(r => add({ ...r, src: (r.s || []).map(oldUrl) }));
lists.dec.forEach(f => jl(f).forEach(e => { if (e.drop) drops.push(e.drop); else add(e) }));
const pats = [];
old.pat.forEach(p => pats.push({ ...p, src: (p.s || []).map(oldUrl) }));
lists.pat.forEach(f => jl(f).forEach(p => { if (p.co && p.t) pats.push({ co: clean(p.co), yr: Number.isInteger(p.yr) ? p.yr : null, t: String(p.t).trim(), src: (p.src || []).map(cleanUrl).filter(Boolean) }) }));

// ---- source ids: short and stable (s + first 7 hex of a hash of the link) ----
const crypto = require("crypto"), SRC = {}, idOf = u => { const id = "s" + crypto.createHash("sha1").update(u).digest("hex").slice(0, 7);
  if (!SRC[id]) { const r = raw.get(u), o = Object.values(old.src).find(x => x[1] === u); SRC[id] = [o && !r ? o[0] : label(u), u, r ? (r.first === false ? 0 : 1) : (o ? o[2] : 1)] } return id };
const Q = [...byKey.values()].map(x => ({ c: x.c, t: x.t, q: x.q, g: x.g, st: x.st, r: x.r, co: x.co, yr: x.yr.sort(), s: x.src.map(idOf) }))
  .sort((a, b) => a.c.localeCompare(b.c) || a.t.localeCompare(b.t) || b.s.length - a.s.length || a.q.localeCompare(b.q));
const P = pats.filter(p => p.src.length).map(p => ({ co: p.co, yr: p.yr, t: p.t, s: [...new Set(p.src.map(idOf))] })).sort((a, b) => a.co.localeCompare(b.co));

const J = o => JSON.stringify(o);
const text = `// Asked in real interviews: questions that students and working people reported after real interviews (built ${new Date().toISOString().slice(0, 10)}).
// We read each public report, wrote the question in our own words (nothing is copied), completed half questions from the
// context (st:"r" = completed by us; st:"v" = as reported), removed repeats and placed each one under a course (c) and topic (t).
// g: qa | fresher | core | role. r: round. co: companies. yr: years. s: source ids (see src: [label, link, 1 first-hand / 0 prep page]).
// Built by tools/reported-build.js from the intake notes; tools/check.js validates every entry. No names or personal data.
const REPORTED = {
src: {
${Object.entries(SRC).sort().map(([k, v]) => ` ${k}: ${J(v)}`).join(",\n")}
},
q: [
${Q.map(J).join(",\n")}
],
pat: [
${P.map(J).join(",\n")}
]
};
`;
fs.writeFileSync(out, text);
console.log(`reported.js: ${Q.length} questions, ${Object.keys(SRC).length} sources, ${P.length} patterns, ${drops.length} dropped`);
