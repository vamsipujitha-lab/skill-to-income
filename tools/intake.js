// Intake helper for questions people reported from real interviews. Runs on our machine only; nothing here ships to the site.
//   node tools/intake.js inbox1.jsonl [inbox2.jsonl ...] > review.md      (add --json for a file a script can read)
// Each inbox line is JSON: {co, role, lvl, yr, round, kind:"q"|"topic"|"pattern", idea, rec, gist, note, tags[], src, first}
// "idea" must already be in OUR words (we write it while reading the report; we never paste a post's text).
// The tool does the boring parts so a person can decide fast:
//   1. cleans each line and drops empty or spam-looking ones
//   2. groups repeats (same question from different reports) and counts how many different sources said it
//   3. flags questions that are already in the site (in QBANK or REPORTED), so we do not add them twice
//   4. suggests the course and topic each question belongs to (top 3, with a score)
// It prints a Markdown review sheet. A person then writes the final entries into js/data/reported.js; check.js validates them.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");

function loadSite() {
  const c = vm.createContext({ console }); c.window = c; c.globalThis = c;
  const files = fs.readFileSync(path.join(root, "js/SCRIPTS.txt"), "utf8").split(/\s+/).filter(x => x && x.startsWith("js/data/"));
  vm.runInContext(files.map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n;\n") +
    "\n;globalThis.__={SYL,QBANK:typeof QBANK!=='undefined'?QBANK:{},REPORTED:typeof REPORTED!=='undefined'?REPORTED:{q:[]}};", c);
  return c.__;
}

// ---- text helpers ----
const STOP = new Set("a an the of to in on for and or is are was were be been it its this that these those with as at by from how what why when which who whom do does did you your we our i me my can could would should will shall explain tell difference between vs versus about give write example examples use using used into out one two any some all each more most than then them they there their if not no yes also only just like so such very".split(" "));
const norm = s => String(s || "").toLowerCase().replace(/https?:\/\/\S+/g, " ").replace(/^\s*(q\d+[.):]|\d+[.)]|[-*•])\s*/, "").replace(/[^a-z0-9#+.\s]/g, " ").replace(/\s+/g, " ").trim();
const words = s => norm(s).split(" ").filter(w => w && !STOP.has(w));
const grams = (s, n = 4) => { const t = norm(s).replace(/\s/g, "_"), g = new Set(); for (let i = 0; i + n <= t.length; i++) g.add(t.slice(i, i + n)); return g };
const jacc = (A, B) => { if (!A.size || !B.size) return 0; let x = 0; for (const a of A) if (B.has(a)) x++; return x / (A.size + B.size - x) };
const SAME = 0.8, NEAR = 0.55; // 4-gram Jaccard: >= SAME is a repeat; NEAR..SAME is "look at it"
// Second pass: the same question in other words. Words are cut to a simple stem and common synonyms are joined,
// then two groups merge when they share most key words AND land on the same suggested topic (or share almost all words).
const SYN = { tab: "window", tabs: "window", windows: "window", webdriver: "selenium", wait: "wait", waits: "wait", waiting: "wait", highest: "max", largest: "max", biggest: "max", maximum: "max",
  smallest: "min", lowest: "min", minimum: "min", employee: "emp", employees: "emp", salary: "sal", salaries: "sal", duplicate: "dup", duplicates: "dup", repeated: "dup",
  string: "str", strings: "str", reverse: "rev", reversing: "rev", palindrome: "pal", array: "arr", arrays: "arr", list: "arr", lists: "arr", handle: "handl", handling: "handl",
  oops: "oop", object: "oop", oriented: "oop", programming: "", introduce: "intro", introduction: "intro", yourself: "intro", self: "intro" };
const stem = w => { w = SYN[w] !== undefined ? SYN[w] : w; if (!w) return ""; return w.length > 4 ? w.replace(/(ations?|ings?|ies|es|ed|ly|s)$/, "") : w };
const keyset = s => new Set(words(s).map(stem).filter(w => w && w.length > 1));
const wj = (A, B) => { if (!A.size || !B.size) return 0; let x = 0; for (const a of A) if (B.has(a)) x++; return x / (A.size + B.size - x) };
const MEAN_TOPIC = 0.5, MEAN_ANY = 0.7;

function main(files, asJson) {
  const site = loadSite(), SYL = site.SYL, QB = site.QBANK, REP = (site.REPORTED && site.REPORTED.q) || [];
  // existing questions in the site
  const have = [];
  for (const k in QB) { const c = QB[k] || {}; ["full", "prog", "tasks"].forEach(x => (c[x] || []).forEach(q => have.push({ k, t: "", q: Array.isArray(q) ? q[0] : q })));
    for (const t in c.topics || {}) (c.topics[t] || []).forEach(q => have.push({ k, t, q: Array.isArray(q) ? q[0] : q })) }
  REP.forEach(r => have.push({ k: r.c, t: r.t || "", q: r.q, rep: true }));
  have.forEach(h => h.g = grams(h.q));
  // topic documents for the course/topic suggestion (simple IDF-weighted word overlap; no AI, no network)
  const docs = [];
  for (const k in SYL) SYL[k].levels.forEach(L => L.modules.forEach(m => m.topics.forEach(t => { const [n, d] = String(t).split("|");
    docs.push({ k, t: n, w: new Map([...words(n).map(w => [w, 3]), ...words(m.name).map(w => [w, 1.5]), ...words(d || "").map(w => [w, 1])].reduce((M, [w, v]) => M.set(w, Math.max(M.get(w) || 0, v)), new Map())) }) })));
  const df = new Map(); docs.forEach(d => d.w.forEach((_, w) => df.set(w, (df.get(w) || 0) + 1)));
  const idf = w => Math.log(1 + docs.length / (df.get(w) || docs.length));
  const suggest = (text, tags, hint) => { const W = new Set([...words(text), ...(tags || []).flatMap(words)]);
    return docs.map(d => { let s = 0; W.forEach(w => { if (d.w.has(w)) s += d.w.get(w) * idf(w) }); if (hint && hint.includes(d.k)) s *= 1.35; return { k: d.k, t: d.t, s } })
      .filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 3) };
  const ROLEHINT = [[/sdet|qa|test|automation|quality/i, ["testing", "java", "csqa", "pyqa", "sql", "aitest"]], [/data ?anal|power bi|excel/i, ["data", "sql"]],
    [/data scien|machine learn|\bml\b/i, ["ds", "ai", "python"]], [/front|react|full ?stack|web|node/i, ["frontend", "fullstack"]], [/devops|cloud|aws|sre/i, ["devops", "cloud"]],
    [/cyber|security|soc/i, ["cyber"]], [/android/i, ["android"]], [/sap/i, ["sap"]], [/ece|embedded|vlsi|electronic/i, ["embedded", "vlsi", "pcb"]],
    [/eee|electrical|power/i, ["powerev", "plc"]], [/mech|get mechanical|manufactur/i, ["cad", "cae", "mfg"]], [/civil|construct|structur/i, ["civilcad", "structural", "bim"]],
    [/fresher|nqt|genc|ninja|digital|elite|hr/i, ["placement", "java", "python", "c", "sql", "dsa"]]];
  const hintOf = r => { const s = [r.role, r.branch, (r.tags || []).join(" ")].join(" "); return ROLEHINT.filter(([re]) => re.test(s)).flatMap(x => x[1]) };
  // read the inboxes
  const rows = [], bad = [];
  files.forEach(f => fs.readFileSync(f, "utf8").split(/\r?\n/).forEach((line, i) => { if (!line.trim()) return;
    let r; try { r = JSON.parse(line) } catch (e) { bad.push(`${path.basename(f)}:${i + 1} not JSON`); return }
    if (!r.idea || norm(r.idea).length < 8) { bad.push(`${path.basename(f)}:${i + 1} too short`); return }
    if (/\b(whatsapp|telegram|join (our|my)|coaching|paid course|dm me|referral fee)\b/i.test(r.idea)) { bad.push(`${path.basename(f)}:${i + 1} looks like spam`); return }
    r.g = grams(r.idea); rows.push(r) }));
  // group repeats (greedy: each row joins the first group it matches)
  const groups = [];
  rows.forEach(r => { if (r.kind === "pattern") { groups.push({ rows: [r], pattern: true }); return }
    const g = groups.find(G => !G.pattern && jacc(G.rows[0].g, r.g) >= SAME); if (g) g.rows.push(r); else groups.push({ rows: [r] }) });
  // second pass: join groups that ask the same thing in other words
  const Qg = groups.filter(g => !g.pattern);
  Qg.forEach(g => { g.ks = keyset(g.rows[0].idea); const top = suggest(g.rows[0].idea, g.rows[0].tags, hintOf(g.rows[0]))[0]; g.top = top ? top.k + "|" + top.t : "" });
  for (let i = 0; i < Qg.length; i++) { const a = Qg[i]; if (a.gone) continue;
    for (let j = i + 1; j < Qg.length; j++) { const b = Qg[j]; if (b.gone || a.rows[0].kind !== b.rows[0].kind) continue; const x = wj(a.ks, b.ks);
      if (x >= MEAN_ANY || (x >= MEAN_TOPIC && a.top && a.top === b.top)) { a.rows.push(...b.rows); a.alt = (a.alt || []).concat(b.rows[0].idea); b.gone = true } } }
  for (let i = groups.length - 1; i >= 0; i--) if (groups[i].gone) groups.splice(i, 1);
  // report
  const out = [`# Intake review (${new Date().toISOString().slice(0, 10)})`, "", `${rows.length} lines read, ${groups.length} groups, ${bad.length} dropped.`, ""];
  if (bad.length) out.push("## Dropped", ...bad.map(x => "- " + x), "");
  const P = groups.filter(g => g.pattern), Q = groups.filter(g => !g.pattern);
  Q.forEach(g => { const h = g.rows[0], srcs = [...new Set(g.rows.map(r => r.src).filter(Boolean))], cos = [...new Set(g.rows.map(r => r.co).filter(Boolean))], yrs = [...new Set(g.rows.map(r => r.yr).filter(Boolean))].sort();
    const dupe = have.map(x => ({ x, j: jacc(x.g, h.g) })).filter(o => o.j >= NEAR).sort((a, b) => b.j - a.j)[0];
    g.score = srcs.length + g.rows.filter(r => r.first).length * 0.5 + (yrs.some(y => +y >= new Date().getFullYear() - 1) ? 1 : 0);
    g.json = { idea: h.idea, alt: g.alt || [], members: g.rows.map(r => ({ idea: r.idea, src: r.src, co: r.co || "", yr: r.yr || null, round: r.round || "", rec: !!r.rec, note: r.note || "" })), kind: h.kind, rec: g.rows.some(r => r.rec), notes: g.rows.map(r => r.note).filter(Boolean), srcs, cos, yrs: yrs.map(Number),
      rounds: [...new Set(g.rows.map(r => r.round).filter(Boolean))], first: g.rows.filter(r => r.first).length, roles: [...new Set(g.rows.map(r => r.role).filter(Boolean))], branch: h.branch || "",
      dupe: dupe ? { j: +dupe.j.toFixed(2), k: dupe.x.k, t: dupe.x.t, q: dupe.x.q, rep: !!dupe.x.rep } : null, place: suggest(h.idea, h.tags, hintOf(h)).map(x => ({ k: x.k, t: x.t, s: +x.s.toFixed(1) })), hint: hintOf(h) };
    g.md = [`### ${h.kind === "topic" ? "[topic] " : ""}${h.idea}`,
      `- reports: ${srcs.length} · first-hand: ${g.rows.filter(r => r.first).length} · companies: ${cos.join(", ") || "-"} · years: ${yrs.join(", ") || "-"}${g.rows.some(r => r.rec) ? " · **reconstructed**" : ""}`,
      dupe ? `- ${dupe.j >= SAME ? "**ALREADY IN SITE**" : "similar to"} (${dupe.j.toFixed(2)}): ${dupe.x.k}${dupe.x.t ? " / " + dupe.x.t : ""}${dupe.x.rep ? " [reported]" : ""}: ${dupe.x.q}` : "- new",
      `- suggested place: ${suggest(h.idea, h.tags, hintOf(h)).map(s => `${s.k} / ${s.t} (${s.s.toFixed(1)})`).join(" · ") || "none: pick by hand"}`,
      ...(g.alt || []).map(a => `- same as: ${a}`), ...g.rows.filter(r => r.note).map(r => `- note: ${r.note}`), ...srcs.map(s => `- src: ${s}`), ""].join("\n") });
  if (asJson) return JSON.stringify({ questions: Q.sort((a, b) => b.score - a.score).map(g => g.json), patterns: P.map(g => ({ co: g.rows[0].co, yr: g.rows[0].yr, t: g.rows[0].idea, src: g.rows[0].src, first: !!g.rows[0].first })) }, null, 1);
  out.push("## Questions (most reported first)", ...Q.sort((a, b) => b.score - a.score).map(g => g.md));
  if (P.length) out.push("## Round patterns", ...P.map(g => `- ${g.rows[0].co || "?"} (${g.rows[0].yr || "?"}): ${g.rows[0].idea} · ${g.rows[0].src || ""}`));
  return out.join("\n");
}
if (require.main === module) {
  const asJson = process.argv.includes("--json"), files = process.argv.slice(2).filter(a => a !== "--json");
  if (!files.length) { console.error("usage: node tools/intake.js inbox.jsonl [more.jsonl] > review.md"); process.exit(1) }
  console.log(main(files, asJson));
}
module.exports = { main, norm, grams, jacc, SAME, NEAR };
