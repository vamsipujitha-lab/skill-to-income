// Weekly update for Mock interview > By company. Run by .github/workflows/companies.yml (free: GitHub Actions only).
// No AI and no API key: GitHub's free AI service (GitHub Models) was shut down on 30 July 2026.
//  1. Picks new companies: names in data/company-requests.txt, then open GitHub issues titled "Company request: <name>",
//     then companies that often appear in our daily job openings (js/data/feed.js).
//  2. Facts come from Wikipedia (summary) and Wikidata (official website, head office, year founded).
//  3. The rounds are our own general hiring pattern for that kind of company (IT services, product company or startup),
//     the same patterns the page uses for a company we don't have, and the page says so.
//  4. Writes data/companies-auto.json and status/company-report.md. The workflow then runs tools/check.js; if anything
//     fails, nothing is saved, so a bad run can never reach the site.
// Env: GITHUB_TOKEN, GITHUB_REPOSITORY, MAX (companies per run, default 10), ONLY (one company name, used when a student
//      opens a request issue), MOCK=1 (offline test with made-up Wikipedia replies).
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), P = f => path.join(root, f);
const MOCK = process.env.MOCK === "1", TOKEN = process.env.GITHUB_TOKEN || "", REPO = process.env.GITHUB_REPOSITORY || "vamsipujitha-lab/skill-to-income";
const MAX = Math.max(1, Math.min(10, +process.env.MAX || 10)), ONLY = (process.env.ONLY || "").replace(/^company request:\s*/i, "").trim();
const UA = { "User-Agent": "SkillToIncomeBot/1.0 (https://github.com/" + REPO + ")", "Api-User-Agent": "SkillToIncomeBot/1.0" };
const today = new Date().toISOString().slice(0, 10), log = [];
const norm = s => String(s || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
const clean = (s, n) => String(s || "").replace(/https?:\/\/\S+/g, "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const TIMEOUT = () => AbortSignal.timeout(60000); // one minute per web call
const LEGAL = /[,\s]+(inc|incorporated|plc|ltd|limited|llc|llp|gmbh|ag|sa|nv|bv|corp|corporation|co|pvt|private)\.?$/i;
const short = t => { let x = String(t || "").replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim(); for (let i = 0; i < 3 && LEGAL.test(x); i++) x = x.replace(LEGAL, "").trim(); return x };
// The Wikipedia page must be about the same company: the short names match, or one is the other plus more words
// ("WPP" and "WPP plc" match; "Paytm Payments Services" and "Paytm Payments Bank" are two different companies).
const sameCo = (a, b) => { const x = short(a).toLowerCase(), y = short(b).toLowerCase(); return x === y || x.startsWith(y + " ") || y.startsWith(x + " ") || norm(x) === norm(y) };
const readJSON = (f, d) => { try { return JSON.parse(fs.readFileSync(P(f), "utf8")) } catch (e) { return d } };

// The page's own code, so new data is tested exactly as the site will use it.
function loadSite() {
  const D = require(path.join(root, "tools/load-data.js"))(root);
  const cx = { console, crypto: require("crypto").webcrypto, jget: () => ({}), jset: () => true, esc: x => String(x), QB: D.QBANK || {} }; vm.createContext(cx);
  vm.runInContext(["gen", "coding", "banks", "companies", "ui"].map(n => fs.readFileSync(P("js/co/" + n + ".js"), "utf8")).join("\n;\n") + ";this.R={CG,CP,CB,COMPANIES,CompanyPrep};", cx);
  return { ...cx.R, FEEDCOS: D.FEEDCOS };
}

// ---------- facts from Wikipedia and Wikidata ----------
const get = async (u, json = true) => { if (MOCK) return mockWeb(u); const r = await fetch(u, { headers: UA, signal: TIMEOUT() }).catch(() => null); if (!r || !r.ok) return null; return json ? r.json().catch(() => null) : r.text() };
const COMPANYWORDS = /\b(company|corporation|conglomerate|multinational|firm|provider|startup|enterprise|bank|manufacturer|developer|subsidiary|business|platform|consultancy|marketplace)\b/i;
async function facts(name) {
  // Try the page with the company's own name first ("Razorpay", "Razorpay (company)"): a search for "X company"
  // often ranks other pages above a short company name. Then the search results. Repeats are skipped.
  const s = await get(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(name + " company")}&srlimit=5&format=json`);
  const seen = new Set(), hits = [{ title: short(name) }, { title: short(name) + " (company)" }, ...(((s || {}).query || {}).search || [])].filter(h => !seen.has(h.title.toLowerCase()) && seen.add(h.title.toLowerCase()));
  for (const h of hits) {
    if (!sameCo(h.title, name)) continue;
    const sum = await get(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(h.title.replace(/ /g, "_"))}`);
    if (!sum || !sum.extract || !COMPANYWORDS.test(sum.description + " " + sum.extract)) continue;
    // a company that has closed is not useful for job practice ("X was an Indian payments bank", "defunct")
    if (/\bdefunct\b/i.test(sum.description || "") || new RegExp("^" + short(sum.title).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[^.]{0,80}?\\bwas an?\\b", "i").test(sum.extract)) return { closed: sum.title };
    const out = { title: sum.title, desc: clean(sum.description, 200), extract: clean(sum.extract, 1500), wiki: ((sum.content_urls || {}).desktop || {}).page || "" };
    if (sum.wikibase_item) { const wd = await get(`https://www.wikidata.org/wiki/Special:EntityData/${sum.wikibase_item}.json`), e = wd && wd.entities && wd.entities[sum.wikibase_item], cl = (e && e.claims) || {};
      const val = p => (((cl[p] || [])[0] || {}).mainsnak || {}).datavalue;
      const site = (val("P856") || {}).value; if (typeof site === "string" && /^https:\/\//.test(site)) out.site = site.replace(/\/+$/, "/");
      const inc = ((val("P571") || {}).value || {}).time; if (inc) out.since = +String(inc).slice(1, 5) || undefined;
      const hqId = ((val("P159") || {}).value || {}).id; if (hqId) { const h2 = await get(`https://www.wikidata.org/wiki/Special:EntityData/${hqId}.json`); const l = h2 && h2.entities && h2.entities[hqId] && h2.entities[hqId].labels && h2.entities[hqId].labels.en; if (l) out.hq = clean(l.value, 40) } }
    return out;
  }
  return null;
}

// ---------- picking companies ----------
async function openRequests() {
  if (MOCK || !TOKEN) return [];
  const r = await fetch(`https://api.github.com/repos/${REPO}/issues?state=open&per_page=100`, { headers: { Authorization: "Bearer " + TOKEN, Accept: "application/vnd.github+json", ...UA }, signal: TIMEOUT() }).catch(() => null);
  if (!r || !r.ok) return []; const list = await r.json().catch(() => []);
  return (Array.isArray(list) ? list : []).filter(i => i && typeof i.title === "string").filter(i => !i.pull_request && /^company request:/i.test(i.title)).map(i => ({ name: clean(i.title.replace(/^company request:\s*/i, ""), 60), issue: i.number }));
}
async function issueReply(num, text, close) {
  if (MOCK || !TOKEN || !num) return; const h = { Authorization: "Bearer " + TOKEN, Accept: "application/vnd.github+json", "Content-Type": "application/json", ...UA };
  await fetch(`https://api.github.com/repos/${REPO}/issues/${num}/comments`, { method: "POST", headers: h, body: JSON.stringify({ body: text }), signal: TIMEOUT() }).catch(() => {});
  if (close) await fetch(`https://api.github.com/repos/${REPO}/issues/${num}`, { method: "PATCH", headers: h, body: JSON.stringify({ state: "closed" }), signal: TIMEOUT() }).catch(() => {});
}

// ---------- main ----------
(async () => {
  const S = loadSite(), auto = readJSON("data/companies-auto.json", []);
  // job-feed names that failed are left alone for 90 days, then tried again (Wikipedia pages change)
  const skip = readJSON("status/company-skip.json", {}), skipped = k => !!skip[k] && Date.now() - Date.parse(skip[k]) < 90 * 864e5;
  Object.keys(skip).forEach(k => !skipped(k) && delete skip[k]);
  const have = new Set(S.COMPANIES.concat(auto).flatMap(c => [c.id, norm(c.name), norm(c.full), ...(c.aliases || []).map(norm)]).filter(Boolean));
  // 1. candidates in order: our list, student requests, job feed
  // "Paytm Payments Services" and "Paytm", or "WPP Media" and "WPP", are one company for students
  const safeName = n => String(n || "").replace(/[^A-Za-z0-9 &.()\-]/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
  const cand = [], near = k => [...have, ...cand.map(c => norm(c.name))].some(h => h.length >= 4 && k.length >= 4 && (k.startsWith(h) || h.startsWith(k))), add = (name, from, issue) => { name = safeName(name); const k = norm(name); if (k.length < 2 || have.has(k) || near(k) || cand.some(c => norm(c.name) === k) || (from === "job feed" && skipped(k))) return; cand.push({ name: clean(name, 60), from, issue }) };
  if (ONLY) add(ONLY, "request");
  else {
    (fs.existsSync(P("data/company-requests.txt")) ? fs.readFileSync(P("data/company-requests.txt"), "utf8").split("\n") : []).map(l => l.trim()).filter(l => l && !l.startsWith("#")).forEach(n => add(n, "our list"));
    (await openRequests()).forEach(r => add(r.name, "student request", r.issue));
    (S.FEEDCOS || []).forEach(([n, c]) => { if (c >= 3) add(n, "job feed") });
  }
  const reqIssues = ONLY ? (await openRequests()).filter(r => norm(r.name) === norm(ONLY)) : [];
  const picked = cand.slice(0, MAX), added = [];
  log.push(`# Company update ${today}`, "", `Candidates: ${cand.length}. Trying ${picked.length}.`, "");
  // 2-3. each company
  for (const c of picked) try {
    const f = await facts(c.name);
    if (!f) { log.push(`- ${c.name} (${c.from}): skipped, no company page found on Wikipedia.`); skip[norm(c.name)] = today; await issueReply(c.issue || (reqIssues[0] || {}).issue, `Thanks for the request. We could not find public information about "${c.name}" on Wikipedia, so it was not added automatically. You can still practise with the general pattern on the Mock interview page.`, true); continue }
    if (f.closed) { log.push(`- ${c.name} (${c.from}): skipped, ${f.closed} has closed (Wikipedia).`); skip[norm(c.name)] = today; continue }
    const name = clean(short(f.title) || short(c.name), 60), id = norm(name).slice(0, 40);
    if (have.has(id) || [...have].some(h => h.length >= 4 && id.length >= 4 && (id.startsWith(h) || h.startsWith(id)))) { log.push(`- ${c.name}: skipped, it is the same company as one we already have (${f.title}).`); continue }
    const k = S.CompanyPrep._kind({ desc: f.desc, extract: f.extract, since: f.since }), g = S.CompanyPrep._gen[k];
    const co = { id, name, full: norm(f.title.replace(/\([^)]*\)/g, "")) !== norm(name) ? clean(f.title.replace(/\s*\([^)]*\)\s*/g, " "), 80) : undefined, kind: g.kind, kindKey: k, hq: f.hq, since: f.since,
      about: clean(S.CompanyPrep._about(f.extract, 2), 400), careers: f.site, aliases: [...new Set([f.title, c.name].map(x => clean(x, 60)).filter(x => norm(x) !== id))], added: today, src: "Wikipedia, Wikidata",
      pattern: "general", how: "Apply on the company's careers page, or through your college if it visits your campus.", rounds: JSON.parse(JSON.stringify(g.rounds)) };
    Object.keys(co).forEach(k => (co[k] === undefined || co[k] === "" || (Array.isArray(co[k]) && !co[k].length)) && delete co[k]);
    if (!co.about) co.about = clean(String(f.extract || "").split(". ").slice(0, 2).join(". "), 400);
    let ok = S.CompanyPrep._ok(co);
    // saved without the rounds: the page fills them in from our general pattern for this kind (see fill() in ui.js)
    if (ok) try { co.rounds.forEach(r => r.sections.forEach(x => { if (S.CompanyPrep._build(x, co).length !== x.n) throw new Error(x.name) })) } catch (e) { ok = false }
    if (!ok) { log.push(`- ${c.name}: skipped, the page did not pass our checks.`); skip[norm(c.name)] = today; continue }
    S.COMPANIES.push(co); auto.push(Object.fromEntries(Object.entries(co).filter(([k]) => k !== "rounds"))); have.add(id); have.add(norm(co.name)); added.push(co);
    log.push(`- Added **${co.name}** (${c.from}; ${g.label} pattern, ${co.rounds.length} rounds).`);
    for (const iss of [c.issue, ...reqIssues.map(r => r.issue)].filter(Boolean)) await issueReply(iss, `Added! ${co.name} is now on the Mock interview page (By company). The new page appears after the next deploy, usually within minutes.`, true);
  } catch (e) { log.push(`- ${c.name}: skipped, something went wrong (${clean(e && e.message, 120)}).`) }
  if (!added.length) log.push("", "No new companies this time.");
  fs.writeFileSync(P("data/companies-auto.json"), JSON.stringify(auto, null, 1) + "\n");
  fs.writeFileSync(P("status/company-skip.json"), JSON.stringify(skip, null, 1) + "\n");
  report();
})().catch(e => { log.push("", `**The update stopped:** ${clean(e && e.stack || e, 600)}`); report(); process.exit(1) });
// The report goes to status/company-report.md and to the run's Summary page (Actions tab), so a problem can be read
// there without opening the logs.
function report() {
  const txt = log.join("\n") + "\n"; try { fs.mkdirSync(P("status"), { recursive: true }); fs.writeFileSync(P("status/company-report.md"), txt) } catch (e) {}
  if (process.env.GITHUB_STEP_SUMMARY) try { fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, txt) } catch (e) {}
  console.log(txt);
}

// ---------- offline test data (MOCK=1): made-up Wikipedia replies in the same shape as the real ones ----------
function mockWeb(u) {
  if (u.includes("list=search")) { const q = decodeURIComponent(u.split("srsearch=")[1].split("&")[0]).replace(/ company$/, ""); return q.startsWith("Nowhere") ? { query: { search: [] } } : { query: { search: [{ title: q }] } } }
  if (u.includes("/page/summary/")) { const t = decodeURIComponent(u.split("/page/summary/")[1]).replace(/_/g, " ").replace(/ rm -rf.*$/, ""); if (t.startsWith("Nowhere")) return null; return { title: t, description: "Indian software company", extract: `${t} is an Indian software company that makes business software. It was started in Chennai and sells its products to small businesses around the world.`, wikibase_item: "Q1", content_urls: { desktop: { page: "https://en.wikipedia.org/wiki/" + t } } } }
  if (u.includes("Q1.json")) return { entities: { Q1: { claims: { P856: [{ mainsnak: { datavalue: { value: "https://www.example.com/" } } }], P571: [{ mainsnak: { datavalue: { value: { time: "+2010-01-01T00:00:00Z" } } } }], P159: [{ mainsnak: { datavalue: { value: { id: "Q2" } } } }] } } } };
  if (u.includes("Q2.json")) return { entities: { Q2: { labels: { en: { value: "Chennai" } } } } };
  return null;
}
