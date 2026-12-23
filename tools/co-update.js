// Weekly update for Mock interview > By company. Run by .github/workflows/companies.yml (free: GitHub Actions + GitHub Models).
//  1. Picks new companies: names in data/company-requests.txt, then open GitHub issues titled "Company request: <name>",
//     then companies that often appear in our daily job openings (js/data/feed.js).
//  2. Facts come from Wikipedia (summary) and Wikidata (official website, head office, year founded), never from the AI.
//  3. The AI (GitHub Models, with the workflow's own token: no key is stored anywhere) drafts the hiring rounds in our
//     format, using only our section types, and writes new practice questions in our style.
//  4. Every multiple-choice answer is checked again by a second, separate AI call; a question is kept only when both agree
//     and the checker finds exactly one right option. Interview questions must stand on their own.
//  5. Writes data/companies-auto.json, data/questions-auto.json and status/company-report.md. The workflow then runs
//     tools/check.js; if anything fails, nothing is saved, so a bad run can never reach the site.
// Env: GITHUB_TOKEN, GITHUB_REPOSITORY, MAX (companies per run, default 10), QUESTIONS (0 = skip new questions),
//      ONLY (one company name, used when a student opens a request issue), MOCK=1 (offline test with made-up replies).
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), P = f => path.join(root, f);
const MOCK = process.env.MOCK === "1", TOKEN = process.env.GITHUB_TOKEN || "", REPO = process.env.GITHUB_REPOSITORY || "vamsipujitha-lab/skill-to-income";
const MAX = Math.max(1, Math.min(10, +process.env.MAX || 10)), WANT_Q = process.env.QUESTIONS !== "0", ONLY = (process.env.ONLY || "").replace(/^company request:\s*/i, "").trim();
const MODELS = (process.env.MODEL || "openai/gpt-4.1,openai/gpt-4o,openai/gpt-4o-mini").split(",").map(s => s.trim()).filter(Boolean);
const CHECKER = (process.env.CHECK_MODEL || "openai/gpt-4o-mini,openai/gpt-4.1").split(",").map(s => s.trim()).filter(Boolean);
const UA = { "User-Agent": "SkillToIncomeBot/1.0 (https://github.com/" + REPO + ")", "Api-User-Agent": "SkillToIncomeBot/1.0" };
const today = new Date().toISOString().slice(0, 10), log = [], sleep = ms => new Promise(r => setTimeout(r, ms));
const norm = s => String(s || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
const clean = (s, n) => String(s || "").replace(/https?:\/\/\S+/g, "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const TIMEOUT = () => AbortSignal.timeout(60000); // one minute per web call
const isObj = x => !!x && typeof x === "object" && !Array.isArray(x);
const readJSON = (f, d) => { try { return JSON.parse(fs.readFileSync(P(f), "utf8")) } catch (e) { return d } };

// The page's own code, so new data is tested exactly as the site will use it.
function loadSite() {
  const D = require(path.join(root, "tools/load-data.js"))(root);
  const cx = { console, crypto: require("crypto").webcrypto, jget: () => ({}), jset: () => true, esc: x => String(x), QB: D.QBANK || {} }; vm.createContext(cx);
  vm.runInContext(["gen", "coding", "banks", "companies", "ui"].map(n => fs.readFileSync(P("js/co/" + n + ".js"), "utf8")).join("\n;\n") + ";this.R={CG,CP,CB,COMPANIES,CompanyPrep};", cx);
  return { ...cx.R, FEEDCOS: D.FEEDCOS };
}

// ---------- AI (GitHub Models) ----------
// The reply's text. Newer API replies can give "content" as a list of parts instead of one string.
function replyText(j) {
  const m = ((((j && j.choices) || [])[0]) || {}).message || {}; let c = m.content;
  if (Array.isArray(c)) c = c.map(p => typeof p === "string" ? p : (p && (p.text || p.content)) || "").join("");
  return typeof c === "string" ? c : "";
}
// A JSON object from the reply: plain JSON, JSON inside ``` fences, or JSON with a sentence before or after it.
function parseObj(txt) {
  const t = String(txt || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  for (const x of [t, t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1)]) { try { const d = JSON.parse(x); if (isObj(d)) return d } catch (e) {} }
  return null;
}
let aiFails = 0; // replies in a row that could not be used; after 6 the AI part stops, so the free daily limit is not wasted
async function ai(models, system, user, tag) {
  if (MOCK) return mockAI(tag, user);
  if (aiFails >= 6) return null;
  for (const model of models) for (let t = 0; t < 3; t++) {
    const r = await fetch("https://models.github.ai/inference/chat/completions", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", Authorization: "Bearer " + TOKEN },
      // max_tokens: without it a long answer can be cut off in the middle, and half a JSON object cannot be read
      body: JSON.stringify({ model, temperature: 0.2, max_tokens: 4000, response_format: { type: "json_object" }, messages: [{ role: "system", content: system }, { role: "user", content: user }] }), signal: TIMEOUT() }).catch(e => ({ ok: false, status: 0, text: async () => e.message }));
    if (r.ok) {
      const raw = await r.text().catch(() => ""); let j = null; try { j = JSON.parse(raw) } catch (e) {}
      const txt = replyText(j), d = parseObj(txt);
      if (d) { aiFails = 0; return d }
      aiFails++; const fin = ((((j && j.choices) || [])[0]) || {}).finish_reason;
log.push(`- AI reply from ${model} could not be read (${tag}): status ${r.status}, type ${clean(r.headers && r.headers.get && r.headers.get("content-type"), 60) || "?"}, ${j ? `finish=${fin || "?"}, ${txt.length} characters, starts "${clean(txt, 80)}"` : `not JSON (${raw.length} characters), starts "${clean(raw, 80)}"`}`);
      if (aiFails >= 6) { log.push("- Stopped asking the AI: 6 replies in a row could not be used. The reasons are in the lines above.",
        "- If the replies say \"OK\" or the status is 401/403: open the repository's Settings → Models and set \"Models in this repository\" to Enabled, then run again."); return null }
      break; // try the next model
    }
    const why = String(await r.text().catch(() => "")).slice(0, 160).replace(/\s+/g, " "); log.push(`- ${model} answered ${r.status} for ${tag}: ${why}`);
    if (r.status === 429) { await sleep(20000 * (t + 1)); continue } aiFails++; break;
  }
  return null;
}

// ---------- facts from Wikipedia and Wikidata ----------
const get = async (u, json = true) => { if (MOCK) return mockWeb(u); const r = await fetch(u, { headers: UA, signal: TIMEOUT() }).catch(() => null); if (!r || !r.ok) return null; return json ? r.json().catch(() => null) : r.text() };
const COMPANYWORDS = /\b(company|corporation|conglomerate|multinational|firm|provider|startup|enterprise|bank|manufacturer|developer|subsidiary|business|platform|consultancy|marketplace)\b/i;
async function facts(name) {
  const s = await get(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(name + " company")}&srlimit=5&format=json`);
  const hits = ((s || {}).query || {}).search || [], n = norm(name);
  for (const h of hits) {
    if (!norm(h.title).includes(n.slice(0, Math.max(3, Math.min(n.length, 6))))) continue;
    const sum = await get(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(h.title.replace(/ /g, "_"))}`);
    if (!sum || !sum.extract || !COMPANYWORDS.test(sum.description + " " + sum.extract)) continue;
    const out = { title: sum.title, extract: clean(sum.extract, 1500), wiki: ((sum.content_urls || {}).desktop || {}).page || "" };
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

// ---------- prompts ----------
const SYS = "You help an Indian free learning website for engineering students. Write in simple English (short sentences, common words). Reply with JSON only.";
const ROUND_RULES = `Section types you may use (field "t"):
quant = maths aptitude MCQs; reason = logical reasoning MCQs; verbal = English MCQs; tech = computer basics MCQs (OS, DBMS, networks, OOP, data structures, testing, cloud);
pseudo = predict the output of code (add "style":"c" or "pseudo"); sql = SQL query output; coding = coding problems (add "tier": "easy" | "easy-medium" | "medium" | "medium-hard");
essay = write an essay; speak = spoken English; sjt = work-style situations; talk = interview questions answered out loud (add "src": a list from hr, mr, lp, proj, design, growth, dbms, c, java, python, sql, dsa, tech).
Each round: {"name", "what" (one simple sentence), "timer": "section" (each section has its own minutes, give "min" on every section) or "round" (give "min" on the round), "sections": [{"t","name","n" (number of questions, 1-40), "min"?}]}.
Use 2 to 5 rounds. Use realistic numbers. Interview rounds are "talk" sections with timer "round".`;
const EXAMPLE = JSON.stringify({ kind: "IT services", full: "Example Technologies Limited", about: "An Indian IT services company that builds and runs software for banks and shops.", work: ["Software for banks", "Testing and support of client systems", "Cloud projects"],
  roles: ["Associate Software Engineer (entry role)"], how: "Apply through your college or the company careers site.", confidence: "medium",
  rec: { pay: [["Associate Software Engineer", "₹4–4.5 LPA"]], elig: ["B.E. or B.Tech, 60% in 10th, 12th and degree.", "No active backlog."], cal: ["Campus drives from about August to December."] },
  rounds: [{ name: "Online test", timer: "section", what: "Maths, reasoning and English.", sections: [{ t: "quant", name: "Quantitative aptitude", n: 15, min: 20 }, { t: "reason", name: "Logical reasoning", n: 15, min: 20 }, { t: "verbal", name: "English", n: 15, min: 15 }] },
   { name: "Coding round", timer: "round", min: 45, what: "Two coding problems.", sections: [{ t: "coding", name: "Coding", n: 2, tier: "easy" }] },
   { name: "Technical and HR interview", timer: "round", min: 30, what: "Project, basics and HR questions.", sections: [{ t: "talk", name: "Technical questions", n: 6, src: ["proj", "java", "dbms"] }, { t: "talk", name: "HR questions", n: 3, src: ["hr"] }] }] });
const companyPrompt = (name, f) => `Company: ${name}
Facts from Wikipedia (use ONLY these facts for "about" and "work"; do not add numbers, dates, people or claims that are not here):
"""${f.extract}"""

Write this company's page for freshers in India as JSON with: kind (for example "IT services", "Product company", "Consulting", "Bank", "Engineering company", "Startup"),
full (official name), about (1-2 sentences), work (3-4 short items), roles (fresher roles this company is widely known to hire for; if you are not sure, give ["Software engineer (fresher)"]),
how (one sentence on how freshers usually apply), confidence ("high" if this company's fresher hiring pattern is widely reported, otherwise "low"), and rounds: the hiring rounds
widely reported for freshers in India. If you do not know this company's rounds, use the usual rounds for its kind of company.
Also give "rec" only if you are fairly sure, else leave it out: {"pay": [["fresher role", "package for freshers in India as usually reported, e.g. \u20b94\u20135 LPA"]] (1-4 rows), "elig": [eligibility lines: degree, marks, backlogs, gap] (1-5 short lines), "cal": [when it usually hires freshers: campus months, off campus] (1-3 short lines)}. Never invent exact dates.
${ROUND_RULES}
Example of the format (not this company): ${EXAMPLE}`;
function qPrompt(CB) {
  const ex = (o, k) => o[k].slice(0, 2).map(r => JSON.stringify(r)).join("\n");
  return `Write NEW practice questions in our style. They must be your own (never copied from any website or book), clear, with exactly one right answer, and fair for Indian freshers.
Row format for multiple-choice: ["question", "right answer", "wrong 1", "wrong 2", "wrong 3", "one-line why"]. The 4 options must be different. Do not use "All of the above" or "None of these".
Reply as JSON: {"V": {group: [rows]}, "T": {group: [rows]}, "TALK": {group: ["question", ...]}}.
English groups (3 rows each): ${Object.keys(CB.V).map(k => `"${k}"`).join(", ")}. Examples:
${Object.keys(CB.V).map(k => k + ":\n" + ex(CB.V, k)).join("\n")}
Computer groups (2 rows each): ${Object.keys(CB.T).map(k => `"${k}"`).join(", ")}. Examples:
${Object.keys(CB.T).slice(0, 4).map(k => k + ":\n" + ex(CB.T, k)).join("\n")}
Interview groups (4 questions each, each one complete and answerable on its own, no references to a lesson, file or earlier question): hr, mr (manager situations), lp (behaviour: "Tell me about a time..."), design (small system design), growth (learning and feedback), proj (about the student's own project).`;
}
const checkPrompt = qs => `For each multiple-choice question, give the letter of the one right option. If more than one option could be right, or none is right, answer "X".
Reply as JSON: {"answers": ["B", "X", ...]} in the same order.
${qs.map((q, i) => `${i + 1}. ${q.q}\nA) ${q.o[0]}\nB) ${q.o[1]}\nC) ${q.o[2]}\nD) ${q.o[3]}`).join("\n\n")}`;

// a new interview question is a repeat only when nearly all its key words match one we have
const STOPW = new Set("a an the is are what how why when which do does did you your in of to and or for with on it its me about time would".split(" "));
const kws = x => new Set(String(x).toLowerCase().replace(/[^a-z0-9+#]+/g, " ").split(" ").filter(w => w && !STOPW.has(w)));
const close = (a, b) => { const A = kws(a), B = kws(b); let c = 0; A.forEach(w => B.has(w) && c++); return norm(a) === norm(b) || c / Math.max(A.size, B.size, 1) >= .85 };
// ---------- main ----------
(async () => {
  const S = loadSite(), auto = readJSON("data/companies-auto.json", []), qauto = readJSON("data/questions-auto.json", { V: {}, T: {}, TALK: {} });
  // job-feed names that failed are left alone for 90 days, then tried again (pages and the AI change)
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
    const d = await ai(MODELS, SYS, companyPrompt(c.name, f), "company " + c.name);
    if (!d) { log.push(`- ${c.name}: skipped, the AI did not answer.`); continue }
    const id = norm(f.title || c.name).slice(0, 40);
    if (have.has(id)) { log.push(`- ${c.name}: skipped, it is the same company as one we already have (${f.title}).`); continue }
    const co = { id, name: clean(String(f.title || c.name).replace(/\s*\([^)]*\)\s*$/, ""), 60), full: clean(d.full || f.title, 80), kind: clean(d.kind, 40) || "Company", hq: f.hq, since: f.since,
      about: clean(d.about, 400), work: (Array.isArray(d.work) ? d.work : []).map(x => clean(x, 120)).filter(Boolean).slice(0, 5), roles: (Array.isArray(d.roles) ? d.roles : []).map(x => clean(x, 80)).filter(Boolean).slice(0, 4),
      how: clean(d.how, 200), careers: f.site, aliases: [norm(f.title) !== norm(c.name) ? f.title : ""].filter(Boolean), added: today, src: "Wikipedia, Wikidata", confidence: d.confidence === "high" ? "high" : "low",
      rounds: (Array.isArray(d.rounds) ? d.rounds : []).filter(isObj).slice(0, 5).map(r => ({ name: clean(r.name, 70), what: clean(r.what, 200), timer: r.timer === "section" ? "section" : "round", ...(r.timer === "section" ? {} : { min: Math.max(10, Math.min(240, Math.round(+r.min) || 30)) }),
        sections: (Array.isArray(r.sections) ? r.sections : []).filter(isObj).slice(0, 6).map(x => { const o = { t: String(x.t), name: clean(x.name, 70), n: Math.max(1, Math.min(40, Math.round(+x.n) || 10)) };
          if (r.timer === "section") o.min = Math.max(5, Math.min(180, Math.round(+x.min) || 20));
          if (o.t === "coding") { o.tier = ["easy", "easy-medium", "medium", "medium-hard"].includes(x.tier) ? x.tier : "easy"; o.n = Math.min(o.n, 5) }
          if (o.t === "pseudo") o.style = x.style === "pseudo" ? "pseudo" : "c";
          if (o.t === "talk") { o.src = (Array.isArray(x.src) ? x.src : []).filter(s => ["hr", "mr", "lp", "proj", "design", "growth", "dbms", "c", "java", "python", "sql", "dsa", "tech"].includes(s)); if (!o.src.length) o.src = ["hr"] }
          if (o.t === "essay") o.n = 1;
          return o }) })) };
    if (isObj(d.rec)) { const L = (a, n, m) => (Array.isArray(a) ? a : []).map(x => clean(x, m)).filter(Boolean).slice(0, n);
      const rec = { checked: new Date().toLocaleString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }), pay: (Array.isArray(d.rec.pay) ? d.rec.pay : []).filter(p => Array.isArray(p) && p.length === 2).map(p => [clean(p[0], 70), clean(p[1], 160)]).filter(p => p[0] && p[1]).slice(0, 4), elig: L(d.rec.elig, 5, 200), cal: L(d.rec.cal, 3, 200) };
      ["pay", "elig", "cal"].forEach(k => !rec[k].length && delete rec[k]); if (S.CompanyPrep._okRec(rec)) co.rec = rec }
    Object.keys(co).forEach(k => (co[k] === undefined || co[k] === "" || (Array.isArray(co[k]) && !co[k].length)) && delete co[k]);
    if (!co.about) co.about = clean(String(f.extract || "").split(". ").slice(0, 2).join(". "), 400);
    let ok = S.CompanyPrep._ok(co);
    if (ok) try { co.rounds.forEach(r => r.sections.forEach(x => { if (S.CompanyPrep._build(x, co).length !== x.n) throw new Error(x.name) })) } catch (e) { ok = false }
    if (!ok) { log.push(`- ${c.name}: skipped, the drafted rounds did not pass our checks.`); skip[norm(c.name)] = today; continue }
    S.COMPANIES.push(co); auto.push(co); have.add(id); have.add(norm(co.name)); added.push(co);
    log.push(`- Added **${co.name}** (${c.from}; ${co.rounds.length} rounds; pattern confidence ${co.confidence}).`);
    for (const iss of [c.issue, ...reqIssues.map(r => r.issue)].filter(Boolean)) await issueReply(iss, `Added! ${co.name} is now on the Mock interview page (By company). The new page appears after the next deploy, usually within minutes.`, true);
  } catch (e) { log.push(`- ${c.name}: skipped, something went wrong (${clean(e && e.message, 120)}).`) }
  // 4. new questions, every answer checked twice
  let qa = 0, qd = 0, ta = 0;
  if (WANT_Q && !ONLY) try {
    const d = await ai(MODELS, SYS, qPrompt(S.CB), "questions");
    if (d) {
      const rows = [];
      [["V", S.CB.V], ["T", S.CB.T]].forEach(([k, bank]) => Object.entries(isObj(d[k]) ? d[k] : {}).forEach(([cat, list]) => { if (!bank[cat] || !Array.isArray(list)) return;
        list.forEach(r => { if (!(Array.isArray(r) && r.length === 6)) return; r = r.map(x => clean(x, 300)); if (r.some(x => !x) || new Set(r.slice(1, 5).map(norm)).size !== 4 || /all of the above|none of (the|these)/i.test(r.slice(1, 5).join(" "))) return;
          const nq = norm(r[0] + r[1]); if (bank[cat].some(o => norm(o[0] + o[1]) === nq) || rows.some(o => norm(o.r[0] + o.r[1]) === nq)) return;
          if (k === "V" && /Choose the correct sentence|Arrange/.test(r[0]) && bank[cat].some(o => norm(o[1]) === norm(r[1]))) return;
          const o = [r[1], r[2], r[3], r[4]].sort(() => Math.random() - .5); rows.push({ k, cat, r, q: r[0], o, a: "ABCD"[o.indexOf(r[1])] }) }) }));
      const chk = rows.length ? await ai(CHECKER, "You are a careful examiner. Reply with JSON only.", checkPrompt(rows), "check") : null;
      const ans = (chk && Array.isArray(chk.answers)) ? chk.answers : [];
      rows.forEach((x, i) => { if (String(ans[i] || "").trim().toUpperCase() === x.a) { ((qauto[x.k] = qauto[x.k] || {})[x.cat] = qauto[x.k][x.cat] || []).push(x.r); S.CB[x.k][x.cat].push(x.r); qa++ } else qd++ });
      const okTalk = q => typeof q === "string" && q.length >= 15 && q.length <= 250 && (/\?$/.test(q) || /^(Tell|Describe|Explain|Design|Walk|Give)\b/.test(q)) && !/\b(this lesson|this course|the above|this file|our site|earlier question)\b/i.test(q);
      Object.entries(isObj(d.TALK) ? d.TALK : {}).forEach(([src, list]) => { if (!["hr", "mr", "lp", "design", "growth", "proj"].includes(src) || !Array.isArray(list)) return; const b = S.CB.TALK[src] || [];
        list.map(q => clean(q, 250)).filter(okTalk).forEach(q => { if (b.concat((qauto.TALK || {})[src] || []).some(o => close(o, q))) return; ((qauto.TALK = qauto.TALK || {})[src] = qauto.TALK[src] || []).push(q); b.push(q); ta++ }) });
    }
    log.push("", `New questions: ${qa} multiple-choice kept (both checks agreed), ${qd} dropped, ${ta} interview questions added.`);
  } catch (e) { log.push("", `New questions: skipped, something went wrong (${clean(e && e.message, 120)}).`) }
  fs.writeFileSync(P("data/companies-auto.json"), JSON.stringify(auto, null, 1) + "\n");
  fs.writeFileSync(P("data/questions-auto.json"), JSON.stringify(qauto, null, 1) + "\n");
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

// ---------- offline test data (MOCK=1): made-up replies in the same shape as the real ones ----------
function mockWeb(u) {
  if (u.includes("list=search")) { const q = decodeURIComponent(u.split("srsearch=")[1].split("&")[0]).replace(/ company$/, ""); return q.startsWith("Nowhere") ? { query: { search: [] } } : { query: { search: [{ title: q }] } } }
  if (u.includes("/page/summary/")) { const t = decodeURIComponent(u.split("/page/summary/")[1]).replace(/_/g, " ").replace(/ rm -rf.*$/, ""); return { title: t, description: "Indian software company", extract: `${t} is an Indian software company that makes business software. It was started in Chennai and sells its products to small businesses around the world.`, wikibase_item: "Q1", content_urls: { desktop: { page: "https://en.wikipedia.org/wiki/" + t } } } }
  if (u.includes("Q1.json")) return { entities: { Q1: { claims: { P856: [{ mainsnak: { datavalue: { value: "https://www.example.com/" } } }], P571: [{ mainsnak: { datavalue: { value: { time: "+2010-01-01T00:00:00Z" } } } }], P159: [{ mainsnak: { datavalue: { value: { id: "Q2" } } } }] } } } };
  if (u.includes("Q2.json")) return { entities: { Q2: { labels: { en: { value: "Chennai" } } } } };
  return null;
}
function mockAI(tag, user) {
  if (tag.startsWith("company")) return JSON.parse(EXAMPLE.replace("Example Technologies Limited", tag.slice(8) + " Limited"));
  if (tag === "questions") return { V: { "Synonyms": [["Choose the word closest in meaning to SWIFT.", "Fast", "Slow", "Heavy", "Late", "Swift means fast."], ["Choose the word closest in meaning to ABUNDANT.", "Plentiful", "Scarce", "Hidden", "Costly", "dup"]], "Antonyms": [["Choose the word opposite in meaning to TRANSPARENT.", "Opaque", "Opaque", "Clear", "Thin", "same options"]] },
    T: { "Networks": [["Which port does SSH use by default?", "22", "21", "23", "25", "SSH uses port 22."], ["Which port does FTP use for commands?", "21", "22", "80", "443", "FTP uses 21."]] },
    TALK: { hr: ["Why do you want to work in a product team?", "Tell me about yourself.", "See the above lesson and explain it?"], design: ["How would you design a simple food delivery app?"] } };
  if (tag === "check") { const n = (user.match(/^\d+\./gm) || []).length; return { answers: Array.from({ length: n }, (_, i) => { const b = user.split(/^\d+\. /m)[i + 1] || ""; return /SSH/.test(b) ? "ABCD"[["A) 22", "B) 22", "C) 22", "D) 22"].findIndex(x => b.includes(x))] : /FTP/.test(b) ? "X" : "ABCD"[["A) Fast", "B) Fast", "C) Fast", "D) Fast"].findIndex(x => b.includes(x))] || "X" }) } }
  return null;
}
