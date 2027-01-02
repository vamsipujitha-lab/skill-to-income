// Company tab of the Mock interview page: search companies, read about one, then take a practice paper in the same
// pattern as its rounds, with a timer that closes the section (or test) at 0, and a score at the end.
// Nothing is saved except which fixed questions were shown recently (so the next paper uses others). No scores are kept.
const CompanyPrep = (() => {
const SEENK = "sti-co-seen-v1", ri = CG.ri, shuf = CG.shuf, ch = CG.ch;
const $ = id => document.getElementById(id);
const fmt = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0") };
const mins = m => m >= 60 ? (m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h`) : `${m} min`;
const canSpeak = typeof speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined";
const say = t => { if (!canSpeak) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), vs = speechSynthesis.getVoices(); u.voice = vs.find(x => /en-IN/i.test(x.lang)) || vs.find(x => /^en/i.test(x.lang)) || null; u.rate = .95; speechSynthesis.speak(u) } catch (e) {} };
const hush = () => { try { canSpeak && speechSynthesis.cancel() } catch (e) {} };
const AUTO = { quant: 1, reason: 1, verbal: 1, tech: 1, pseudo: 1, sql: 1, coding: 1, sjt: 1 };

// ---------- recently shown fixed questions (kept back next time) ----------
const seen = () => jget(SEENK, {});
function takeFixed(key, rows, n) {
  const s = seen(), used = new Set(s[key] || []); let idx = rows.map((_, i) => i).filter(i => !used.has(i));
  if (idx.length < n) { idx = rows.map((_, i) => i); s[key] = []; jset(SEENK, s) }
  return shuf(idx).slice(0, n);
}
function markSeen(list) { const s = seen(); list.forEach(([k, i]) => { (s[k] = s[k] || []).push(i); if (s[k].length > 400) s[k] = s[k].slice(-400) }); jset(SEENK, s) }
const mcq = (row, topic, id) => { const o = shuf([row[1], row[2], row[3], row[4]]); return { k: "mcq", topic, q: row[0], opts: o, a: o.indexOf(row[1]), why: row[5], fid: id } };

// ---------- building a paper ----------
function verbalItems(n) {
  const out = [], cats = Object.keys(CB.V);
  if (n >= 12) { const [pi] = takeFixed("RC", CB.RC, 1), [p, qs] = CB.RC[pi]; qs.forEach((r, j) => { const it = mcq(r, "Reading comprehension", ["RC", pi]); it.passage = p; it.pid = pi; it.pj = j; out.push(it) }) }
  const per = {}; let k = 0; while (out.length + Object.values(per).reduce((a, b) => a + b, 0) < n) { const c = cats[k++ % cats.length]; per[c] = (per[c] || 0) + 1 }
  Object.entries(per).forEach(([c, m]) => takeFixed("V:" + c, CB.V[c], Math.min(m, CB.V[c].length)).forEach(i => out.push(mcq(CB.V[c][i], c, ["V:" + c, i]))));
  const rc = out.filter(x => x.passage), rest = shuf(out.filter(x => !x.passage)).slice(0, n - rc.length);
  return rc.concat(rest);
}
function techItems(n, co, mix) {
  const cats = CB.ALL_TECH.filter(c => c !== "Office tools" || co.id === "accenture" || co.id === "hcltech"), out = [];
  const nMix = mix === "pseudo" ? Math.round(n * .25) : 0, nCalc = Math.round((n - nMix) * .3), nFix = n - nMix - nCalc;
  for (let i = 0; i < nMix; i++) out.push(CG.pseudo({ style: "pseudo" }));
  for (let i = 0; i < nCalc; i++) out.push(CG.techCalc({}));
  const per = {}; for (let i = 0; i < nFix; i++) { const c = cats[i % cats.length]; per[c] = (per[c] || 0) + 1 }
  Object.entries(per).forEach(([c, m]) => takeFixed("T:" + c, CB.T[c], Math.min(m, CB.T[c].length)).forEach(i => out.push(mcq(CB.T[c][i], c, ["T:" + c, i]))));
  return shuf(out.filter(Boolean));
}
const PROBQ = {};
// course questions that only make sense next to their lesson: reworded so they stand alone, or left out
const REWORD = {
  "How would you find which service made a request slow?": "In a microservices app, how would you find which service made a request slow?",
  "What happens when a registered service goes down?": "In microservices with a service registry (for example Eureka), what happens when a registered service goes down?",
  "What is a fallback response?": "With a circuit breaker in microservices, what is a fallback response?",
  "What should a consumer do with a message it cannot process?": "In a message queue such as Kafka or RabbitMQ, what should a consumer do with a message it cannot process?",
  "How does a service pick the right settings for production?": "In Spring Boot, how does an app pick the right settings for production (profiles)?",
  "When is eager loading a bad idea?": "In JPA, when is eager loading a bad idea?",
  "What are migrations?": "What are database migrations, and why use them instead of changing tables by hand?",
  "How do you update one field without replacing the whole document?": "In MongoDB, how do you update one field without replacing the whole document?",
  "When would you put an address inside the user document?": "In MongoDB, when would you put an address inside the user document instead of a separate collection?",
  "What is the SQL version of $match and $group?": "In a MongoDB aggregation, $match and $group are used. What are the SQL versions of these?",
  "What should your query return if there is no second highest salary?": "You write a query for the second highest salary. What should it return if there is no second highest salary?",
  "Why does this LEFT JOIN return only matching rows: ... LEFT JOIN orders o ON ... WHERE o.status = 'paid'?": "A query does customers LEFT JOIN orders, then WHERE orders.status = 'paid'. Why does it return only customers who have orders?",
  "Rewrite a nested subquery as a CTE. Why is it easier to read?": "What is a CTE (WITH clause)? Why is it easier to read than a nested subquery?",
  "What do *args and **kwargs collect inside a function?": "In Python, what do *args and **kwargs collect inside a function?"
};
const SKIPQ = new Set(["How does the gateway route /orders to the order service?", "What would you put in the gateway instead of each service?", "How do you send an event when an order is placed?",
  "Which framework is most used in research today?", "Which library would you use for a t-test with a full statistics summary?", "How do you deploy a Flask/FastAPI app for free?",
  "Which would you choose for a bank ledger, and why?", "Which would you choose for a product catalogue with many different fields?", "How do you fix totals after a join that multiplies rows?"]);
function talkPool(src) {
  const q = typeof QB !== "undefined" ? QB : {}, out = [];
  // from the site's course lists keep only real questions a student can answer as written (skip short names such as "Leap year")
  const full = x => typeof x === "string" && !/300-problem|plan a week|revise the night before|interview|online assessment|contest|prepar|memoris|company-tagged|leetcode|hackerrank|resume|this course|our site/i.test(x) && (/\?$/.test(x.trim()) && x.trim().length >= 20 || x.trim().length >= 40 && /^(Explain|Describe|Compare|Tell|Give|Design|Walk|Show)\b/.test(x.trim()));
  const fromQB = k => { const c = q[k]; if (!c) return; const add = x => { x = Array.isArray(x) ? x[0] : x; if (typeof x !== "string" || SKIPQ.has(x)) return; x = REWORD[x] || x; if (full(x)) out.push(x) }; (c.full || []).forEach(add); if (k !== "dsa") Object.values(c.topics || {}).forEach(a => (a || []).forEach(add)) };
  if (CB.TALK[src]) CB.TALK[src].forEach(x => out.push(x));
  if (src === "tech") { ["c", "java", "python", "dsa", "sql"].forEach(fromQB); CB.TALK.dbms.forEach(x => out.push(x)) }
  else if (["c", "java", "python", "dsa", "sql"].includes(src)) fromQB(src);
  // coding problems are asked with their full statement (from our own problems), never by name alone
  if (src === "dsa") CP.P.filter(p => p.tier !== "easy").forEach(p => { const t = `Explain out loud how you would solve this problem, step by step, and say how fast it is (time and memory). ${p.title}: ${p.text}`; PROBQ[t] = p; out.push(t) });
  return [...new Set(out.filter(x => typeof x === "string" && x.length > 8))];
}
// two questions are "the same" when most of their key words match (for example the two "How does HashMap work..." questions)
const STOP = new Set("a an the is are what how why when which do does did you your in of to and or for with on it its between difference explain tell me about time where used one sentence that not go was were had has have can would should".split(" "));
const kw = x => new Set(x.toLowerCase().replace(/[^a-z0-9+#]+/g, " ").split(" ").filter(w => w && !STOP.has(w)));
const same = (a, b) => { if (a === b) return true; const A = kw(a), B = kw(b); let c = 0; A.forEach(w => { if (B.has(w)) c++ }); return c / Math.max(1, Math.min(A.size, B.size)) >= .66 && Math.min(A.size, B.size) >= 2 };
function talkItems(srcs, n, sec) {
  const pools = srcs.map(s => [s, talkPool(s)]).filter(p => p[1].length), out = [];
  for (let i = 0; out.length < n && i < n * 4; i++) { const [s, pool] = pools[i % pools.length], [j] = takeFixed("K:" + s, pool, 1).filter(j => !out.some(o => same(o.q, pool[j]))); if (j == null) continue; out.push({ k: "talk", topic: sec.name, q: pool[j], fid: ["K:" + s, j] }) }
  return out;
}
function buildSection(sec, co) {
  const n = sec.n, items = [], key = x => [x.q || x.title, x.code || "", (x.opts || []).slice().sort().join("|"), x.passage || ""].join("#"), cap = Math.max(2, Math.ceil(n / 10)), tcount = {}, ttop = {},
   add = x => { if (!x || items.some(y => key(y) === key(x))) return; if (x.tid && (tcount[x.tid] || 0) >= cap) return; if (x.tid && (sec.t === "quant" || sec.t === "reason") && (ttop[x.topic] || 0) >= cap + 1) return; if (x.tid) { tcount[x.tid] = (tcount[x.tid] || 0) + 1; ttop[x.topic] = (ttop[x.topic] || 0) + 1 } items.push(x) }, rep = (f, m) => { for (let t = 0; items.length < m && t < m * 20; t++) add(f()) };
  switch (sec.t) {
    case "quant": { const r = sec.mix === "reason" ? Math.floor(n / 3) : 0; rep(() => CG.quant({ hard: sec.hard, fill: sec.fill }), n - r); rep(() => CG.reason({ hard: 1 }), n); break }
    case "reason": rep(() => CG.reason({ hard: sec.hard }), n); break;
    case "verbal": verbalItems(n).forEach(add); break;
    case "tech": techItems(n, co, sec.mix).forEach(add); break;
    case "pseudo": { const t = sec.mix === "tech" ? Math.round(n * .4) : 0; rep(() => CG.pseudo({ style: sec.style || "c", fill: sec.fill }), n - t); if (t) techItems(t, co).forEach(add); break }
    case "sql": rep(() => CG.sql({}), n); break;
    case "coding": { const s = seen(), used = new Set(s.CODE || []); CP.pickProblems(sec.tier || "easy", n, used).forEach(add); break }
    case "essay": { const list = sec.story ? CB.STORY : CB.ESSAY, key = sec.story ? "STORY" : "ESSAY", [i] = takeFixed(key, list, 1); add({ k: "essay", topic: sec.story ? "Story writing" : "Essay", q: sec.story ? `Write a short story (150–250 words): ${list[i]}.` : `Write an essay (200–300 words): ${list[i]}.`, fid: [key, i] }); break }
    case "speak": { const a = Math.ceil(n / 2); takeFixed("SPEAK", CB.SPEAK, a).forEach(i => add({ k: "speak", topic: "Read aloud", q: CB.SPEAK[i], read: 1, fid: ["SPEAK", i] })); takeFixed("SPEAKQ", CB.SPEAK_Q, n - a).forEach(i => add({ k: "speak", topic: "Answer in 30 seconds", q: CB.SPEAK_Q[i], fid: ["SPEAKQ", i] })); break }
    case "sjt": takeFixed("SJT", CB.SJT, Math.min(n, CB.SJT.length)).forEach(i => add(mcq(CB.SJT[i], "Work style", ["SJT", i]))); break;
    case "talk": talkItems(sec.src || ["hr"], n, sec).forEach(add); break;
  }
  // top up if a duplicate was dropped, so every section has exactly the number of questions the real test has
  const more = { quant: () => CG.quant({ hard: sec.hard, fill: sec.fill }), reason: () => CG.reason({}), tech: () => CG.techCalc({}), pseudo: () => CG.pseudo({ style: sec.style || "c", fill: sec.fill }), sql: () => CG.sql({}),
    verbal: () => { const c = ch(Object.keys(CB.V)), i = ri(0, CB.V[c].length - 1); return mcq(CB.V[c][i], c, ["V:" + c, i]) } }[sec.t];
  if (more) rep(more, n);
  return items.slice(0, n).map((x, i) => Object.assign(x, { no: i + 1 }));
}

// ---------- companies and questions added by the weekly update (data/*.json, see tools/co-update.js) ----------
// Read only when this tab opens. Anything that does not match the expected shape is skipped, so a bad file can never
// break the page.
const SECT = ["quant", "reason", "verbal", "tech", "pseudo", "sql", "coding", "essay", "speak", "sjt", "talk"], TALKSRC = ["hr", "mr", "lp", "proj", "design", "growth", "dbms", "c", "java", "python", "sql", "dsa", "tech"];
const str = (x, n) => typeof x === "string" && x.trim().length > 0 && x.length <= n;
function okCompany(c) {
  if (!c || !/^[a-z0-9]{2,40}$/.test(c.id) || COMPANIES.some(o => o.id === c.id) || !str(c.name, 60) || !str(c.kind, 60) || !str(c.about, 700)) return false;
  if (c.careers && !/^https:\/\/[^\s"<>]+$/.test(c.careers)) return false;
  if (!Array.isArray(c.rounds) || !c.rounds.length || c.rounds.length > 8) return false;
  return c.rounds.every(r => str(r.name, 80) && str(r.what, 300) && ["section", "round"].includes(r.timer) && (r.timer === "section" || (r.min > 0 && r.min <= 300)) && Array.isArray(r.sections) && r.sections.length && r.sections.length <= 6 &&
    r.sections.every(x => SECT.includes(x.t) && str(x.name, 80) && Number.isInteger(x.n) && x.n > 0 && x.n <= 40 && (r.timer === "round" || (x.min > 0 && x.min <= 200)) && (x.t !== "talk" || (Array.isArray(x.src) && x.src.length && x.src.every(y => TALKSRC.includes(y))))));
}
// Recruiting facts (pay, eligibility, hiring calendar). Optional: a bad one is dropped, the company stays.
const okRec = r => !!r && typeof r === "object" && (!r.pay || (Array.isArray(r.pay) && r.pay.length <= 6 && r.pay.every(p => Array.isArray(p) && p.length === 2 && str(p[0], 80) && str(p[1], 200)))) &&
  ["elig", "cal"].every(k => !r[k] || (Array.isArray(r[k]) && r[k].length <= 8 && r[k].every(x => str(x, 240)))) && (!r.note || str(r.note, 300)) && !!((r.pay && r.pay.length) || (r.elig && r.elig.length) || (r.cal && r.cal.length));
const okRow = r => Array.isArray(r) && r.length === 6 && r.every(x => str(x, 400)) && new Set(r.slice(1, 5)).size === 4;
// A company added by the weekly update with our general pattern stores only its kind ("kindKey"), not a copy of the
// rounds; the rounds are filled in here from GEN, so each saved company is about 60% smaller.
const fill = c => c && typeof c === "object" && c.pattern === "general" && !c.rounds && GEN[c.kindKey] ? Object.assign({}, c, { rounds: GEN[c.kindKey].rounds }) : c;
function mergeAuto(co, qs) {
  if (Array.isArray(co)) co.map(fill).forEach(c => { if (okCompany(c)) { const o = Object.assign({}, c, { auto: 1 }); if (o.rec && !okRec(o.rec)) delete o.rec; COMPANIES.push(o) } });
  if (qs && typeof qs === "object") {
    [["V", CB.V], ["T", CB.T]].forEach(([k, bank]) => Object.entries(qs[k] || {}).forEach(([cat, rows]) => { if (!bank[cat] || !Array.isArray(rows)) return; rows.forEach(r => { if (okRow(r) && !bank[cat].some(o => o[0] === r[0])) bank[cat].push(r) }) }));
    Object.entries(qs.TALK || {}).forEach(([src, list]) => { if (!TALKSRC.includes(src) || !Array.isArray(list)) return; const b = CB.TALK[src] = CB.TALK[src] || []; list.forEach(q => { if (str(q, 300) && !b.includes(q)) b.push(q) }) });
  }
}
let autoP = null;
function loadAuto(cb) {
  if (!autoP) { const v = (/[?&]v=([0-9a-f]+)/.exec(((document.querySelector('script[src*="site.js"]') || {}).src) || "") || [])[1] || Date.now();
    const get = u => fetch(u + "?v=" + v, { cache: "no-cache" }).then(r => r.ok ? r.json() : null).catch(() => null);
    autoP = Promise.all([get("data/companies-auto.json"), get("data/questions-auto.json")]).then(([c, q]) => { try { mergeAuto(c, q) } catch (e) {} }) }
  autoP.then(cb, cb);
}
// ---------- screens ----------
let root = null, T = null, tick = 0;
const stop = () => { clearInterval(tick); tick = 0; hush(); window.onbeforeunload = null; document.body.classList.remove("co-testing") };
const hay = c => [c.name, c.full, c.kind, c.hq, ...(c.aliases || [])].join(" ").toLowerCase();
const REPO = "https://github.com/vamsipujitha-lab/skill-to-income";
const cleanName = q => String(q || "").replace(/[^A-Za-z0-9 &.()\-]/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
// The list shows PAGE cards at first and PAGE more each time "More" is tapped, so it stays short however many
// companies we add. Search always looks through every company. Our own companies come first, then the newest added.
const PAGE = 12; let shownN = PAGE, shownQ = "";
const ordered = () => { const own = COMPANIES.filter(c => !c.auto), added = COMPANIES.filter(c => c.auto).slice().sort((a, b) => String(b.added || "").localeCompare(String(a.added || ""))); return own.concat(added) };
function list(q, more) {
  const box = $("colist"); if (!box) return; const w = String(q || "").trim().toLowerCase(), nm = cleanName(q);
  if (w !== shownQ) { shownQ = w; shownN = PAGE } const before = more ? box.querySelectorAll("li").length : 0; if (more) shownN += PAGE;
  const All = ordered().filter(c => !w || hay(c).includes(w)), L = All.slice(0, shownN);
  box.innerHTML = L.length ? L.map(c => `<li><a class="cocard" href="#interview:${esc(c.id)}"><b>${esc(c.name)}</b><span>${esc(c.kind)}${c.hq ? " · " + esc(c.hq) : ""}</span><small>${c.rounds.length} rounds to practise${c.auto ? " · added recently" : ""}</small></a></li>`).join("")
    : nm.length >= 2 ? `<li class="conew"><p><b>We don't have ${esc(nm)} yet.</b> You can practise now with the usual pattern for this kind of company. We also add new companies every week.</p><div id="cowiki"></div>
      <p class="cotag" id="cogenl">What kind of company is ${esc(nm)}?</p>
      <div class="segb" role="group" aria-labelledby="cogenl">${Object.entries(GEN).map(([k, g]) => `<button type="button" data-gen="${k}">${esc(g.label)}</button>`).join("")}</div>
      <p class="hint">Not sure? IT services companies (like TCS or Infosys) hire many freshers through aptitude tests. Product companies (like Amazon or Zoho) focus on coding. Startups are small, new companies.</p>
      <p><a class="xlink" href="${REPO}/issues/new?title=${encodeURIComponent("Company request: " + nm)}&body=${encodeURIComponent("Please add " + nm + " to company practice.\n\n(Sent from the Mock interview page. The weekly update reads requests that start with \"Company request:\".)")}" target="_blank" rel="noopener noreferrer">Request ${esc(nm)} on GitHub <span aria-hidden="true">↗</span></a> <span class="hint">(needs a free GitHub account)</span></p></li>`
    : `<li class="conone">Type a company name to search.</li>`;
  box.querySelectorAll("[data-gen]").forEach(b => b.onclick = () => { company(root, genCompany(nm, b.dataset.gen)); scrollTo(0, 0) });
  clearTimeout(wikiTimer);
  if (!L.length && nm.length >= 3) { const lk = $("cowiki"); if (lk) lk.innerHTML = `<p class="hint" aria-live="polite">Looking up ${esc(nm)} on Wikipedia…</p>`;
    wikiTimer = setTimeout(async () => { const w = await wikiLookup(nm); const el = $("cowiki"); if (w === undefined || !el || cleanName(($("coq") || {}).value) !== nm) return;
      if (!w) { el.innerHTML = `<p class="hint">We could not find ${esc(nm)} on Wikipedia. Pick the kind of company below to practise.</p>`; return }
      const k = guessKind(w);
      el.innerHTML = `<div class="cowk2"><p><b>Found on Wikipedia: ${esc(w.title)}</b>${w.desc ? ` · ${esc(w.desc)}` : ""}</p><p>${esc(sentences(w.extract, 2))}</p>
        <p><button type="button" id="cowgo">Practise for ${esc(w.title)} now</button></p><p class="hint">This uses the usual rounds for ${esc(GEN[k].a)}. Not right? Pick another kind below.</p></div>`;
      const lb = $("cogenl"), rq = box.querySelector(".conew a.xlink"); if (lb) lb.textContent = `What kind of company is ${w.title}?`;
      if (rq) { rq.href = `${REPO}/issues/new?title=${encodeURIComponent("Company request: " + w.title)}&body=${encodeURIComponent("Please add " + w.title + " to company practice.\n\n(Sent from the Mock interview page.)")}`; rq.firstChild.textContent = `Request ${w.title} on GitHub ` }
      $("cowgo").onclick = () => { company(root, wikiCompany(w, k)); scrollTo(0, 0) };
      box.querySelectorAll("[data-gen]").forEach(b => b.onclick = () => { company(root, wikiCompany(w, b.dataset.gen)); scrollTo(0, 0) }) }, 600) }
  const st = $("costat"); if (st) st.textContent = !All.length ? "No match" : w ? `${All.length} of ${COMPANIES.length} companies match` : `${COMPANIES.length} companies`;
  const mb = $("comore"), ms = $("comores"), left = All.length - L.length;
  if (mb) { mb.hidden = left <= 0; mb.textContent = "More"; mb.setAttribute("aria-label", `More companies (${left} not shown yet)`) }
  if (ms) ms.textContent = All.length > L.length ? `Showing ${L.length} of ${All.length}` : "";
  if (more) { const a = box.querySelectorAll("li")[before]; const f = a && a.querySelector("a"); if (f) f.focus() } // keyboard users land on the first new card
}
// ---------- instant lookup on Wikipedia for a company we do not have (free, no key; only the typed company name is sent) ----------
const WIKI = {}, COWORDS = /\b(company|corporation|conglomerate|multinational|firm|provider|startup|enterprise|bank|manufacturer|developer|subsidiary|business|platform|consultancy|marketplace)\b/i;
const nrm = x => String(x || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
let wikiAbort = null;
async function wikiLookup(name) {
  const key = nrm(name); if (key in WIKI) return WIKI[key];
  if (wikiAbort) wikiAbort.abort(); const ac = wikiAbort = new AbortController(), J = u => fetch(u, { signal: ac.signal }).then(r => r.ok ? r.json() : null);
  try {
    const s = await J(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(name + " company")}&srlimit=5&format=json&origin=*`);
    for (const h of ((s || {}).query || {}).search || []) {
      if (!nrm(h.title).includes(key.slice(0, Math.max(3, Math.min(key.length, 6))))) continue;
      const m = await J(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(h.title.replace(/ /g, "_"))}`);
      if (!m || !m.extract || m.type === "disambiguation" || !COWORDS.test((m.description || "") + " " + m.extract)) continue;
      const out = { title: String(m.title).replace(/\s*\([^)]*\)\s*$/, ""), desc: String(m.description || ""), extract: String(m.extract), page: ((m.content_urls || {}).desktop || {}).page || "" };
      if (m.wikibase_item && /^Q\d+$/.test(m.wikibase_item)) {
        const wd = await J(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${m.wikibase_item}&props=claims&format=json&origin=*`), cl = (((wd || {}).entities || {})[m.wikibase_item] || {}).claims || {};
        const val = p => (((cl[p] || [])[0] || {}).mainsnak || {}).datavalue;
        const site = (val("P856") || {}).value; if (typeof site === "string" && /^https:\/\/[^\s"<>]+$/.test(site)) out.site = site;
        const inc = ((val("P571") || {}).value || {}).time; if (inc) out.since = +String(inc).slice(1, 5) || undefined;
        const hq = ((val("P159") || {}).value || {}).id; if (hq && /^Q\d+$/.test(hq)) { const w2 = await J(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${hq}&props=labels&languages=en&format=json&origin=*`); const l = ((((w2 || {}).entities || {})[hq] || {}).labels || {}).en; if (l) out.hq = String(l.value).slice(0, 40) }
      }
      return (WIKI[key] = out);
    }
    return (WIKI[key] = null);
  } catch (e) { return e && e.name === "AbortError" ? undefined : (WIKI[key] = null) }
}
// guess the kind of company from Wikipedia's words, so the student does not have to choose
function guessKind(w) {
  const t = (w.desc + " " + w.extract).toLowerCase();
  if (/(information technology services|it services|consult|outsourc|business process|technology services and consulting|bank|insurance|manufactur|automotive|engineering|conglomerate|telecommunications|advertising|public relations|market(ing)? research|credit reporting)/.test(t)) return "services";
  if (w.since && w.since >= 2015) return "startup";
  return "product";
}
const sentences = (t, n) => (String(t).match(/[^.!?]+[.!?]+(\s|$)/g) || [t]).slice(0, n).join("").trim().slice(0, 420);
const wikiCompany = (w, k) => { const g = GEN[k] || GEN.services; return { id: "", generic: 1, wiki: 1, name: w.title, full: "", kind: g.kind, hq: w.hq, since: w.since, careers: w.site, rounds: g.rounds, about: sentences(w.extract, 2), wikiPage: w.page } };
let wikiTimer = 0;
// The usual hiring pattern for each kind of company, used when we do not have the company yet.
const GEN = {
  services: { label: "IT services", kind: "IT services company", a: "an IT services company", rounds: [
    { name: "Online aptitude test", timer: "section", what: "Maths, reasoning, English and computer basics: the usual first round in IT services hiring.", sections: [{ t: "quant", name: "Quantitative aptitude", n: 15, min: 20 }, { t: "reason", name: "Logical reasoning", n: 15, min: 20 }, { t: "verbal", name: "English", n: 15, min: 15 }, { t: "tech", name: "Computer basics", n: 10, min: 15, mix: "pseudo" }] },
    { name: "Coding round", timer: "round", min: 45, what: "Two easy coding problems.", sections: [{ t: "coding", name: "Coding", n: 2, tier: "easy" }] },
    { name: "Technical interview", timer: "round", min: 30, what: "Your project, one language, DBMS and basics.", sections: [{ t: "talk", name: "Technical questions", n: 8, src: ["proj", "c", "java", "python", "dbms"] }] },
    { name: "HR interview", timer: "round", min: 15, what: "About you, relocation and joining.", sections: [{ t: "talk", name: "HR questions", n: 6, src: ["hr"] }] }] },
  product: { label: "Product / tech company", kind: "Product company", a: "a product company", rounds: [
    { name: "Online coding test", timer: "round", min: 75, what: "Two coding problems on arrays, strings, trees or graphs.", sections: [{ t: "coding", name: "Coding", n: 2, tier: "medium" }] },
    { name: "Technical interview 1: problem solving", timer: "round", min: 60, what: "Data structure problems, explained out loud.", sections: [{ t: "talk", name: "Problem solving", n: 4, src: ["dsa"] }] },
    { name: "Technical interview 2: design and project", timer: "round", min: 60, what: "A small design question, your project and computer basics.", sections: [{ t: "talk", name: "Design and project", n: 5, src: ["design", "proj", "dbms"] }] },
    { name: "Hiring manager / HR", timer: "round", min: 30, what: "Team work, learning and why this company.", sections: [{ t: "talk", name: "Behaviour questions", n: 6, src: ["growth", "hr"] }] }] },
  startup: { label: "Startup", kind: "Startup", a: "a startup", rounds: [
    { name: "Coding assignment", timer: "round", min: 60, what: "Two practical coding problems.", sections: [{ t: "coding", name: "Coding", n: 2, tier: "easy-medium" }] },
    { name: "Technical interview", timer: "round", min: 45, what: "Your project in depth, how you build things, and a small design question.", sections: [{ t: "talk", name: "Project and design", n: 6, src: ["proj", "design", "tech"] }] },
    { name: "Founder or culture round", timer: "round", min: 30, what: "Why a startup, owning work, learning fast.", sections: [{ t: "talk", name: "Culture questions", n: 6, src: ["growth", "lp", "hr"] }] }] }
};
const genCompany = (name, k) => { const g = GEN[k] || GEN.services; return { id: "", generic: 1, name, full: "", kind: g.kind, rounds: g.rounds,
  about: `We don't have details for ${name} yet. This page uses the usual hiring pattern for ${g.a}, so you can practise now. Check the careers page of ${name} for its real rounds.` } };
// ---------- path to a better salary ----------
// Each step lists [company id, row in that company's REC pay table], so the numbers always come from the checked pay facts.
const LADDER = [
  { t: "Step 1: the first offer at a big service company", rows: [["tcs", 0], ["infosys", 0], ["wipro", 0], ["cognizant", 0], ["accenture", 0], ["techm", 0], ["ltimindtree", 0]],
    how: "Clear the aptitude test, one or two easy coding problems and a short interview.", go: [["Aptitude practice", "#placement:0"], ["Company test practice", "#placement:3"]] },
  { t: "Step 2: the higher track at the same companies", rows: [["tcs", 1], ["tcs", 2], ["infosys", 1], ["infosys", 2], ["wipro", 1], ["accenture", 1], ["cognizant", 2], ["capgemini", 2]],
    how: "Same company, harder test: medium coding problems in the advanced round and a deeper technical interview. Know one language well and solve DSA problems every day.", go: [["300 DSA problems by pattern", "#dsa:problems"], ["CS core subjects", "#placement:1"]] },
  { t: "Step 3: product companies", rows: [["zoho", 0], ["amazon", 0], ["microsoft", 0]],
    how: "Two or three coding rounds (medium to hard), CS basics (OS, DBMS, networks, OOP) and projects you can explain well.", go: [["DSA course", "#dsa"], ["Mock interview", "#interview:subject"]] },
  { t: "Step 4: after you join, move up", rows: [],
    how: "Work 1.5 to 3 years and build real things. Keep DSA fresh, learn low-level design, then system design, and apply for SDE-2 roles at product companies. How big this jump is depends on your skills, so we don't give a number.", go: [["Low-level design", "#sysdesign:5"], ["System design course", "#sysdesign"]] }];
const ladderRow = ([id, i]) => { const c = COMPANIES.find(x => x.id === id), p = c && c.rec && c.rec.pay && c.rec.pay[i]; return p ? { c, p } : null };
function ladder() {
  const steps = LADDER.map(s => `<li><h4>${esc(s.t)}</h4>${s.rows.length ? `<ul class="coldr">${s.rows.map(ladderRow).filter(Boolean).map(({ c, p }) => `<li><a href="#interview:${esc(c.id)}"><b>${esc(c.name)}</b> ${esc(p[0])}</a><span>${esc(p[1])}</span></li>`).join("")}</ul>` : ""}
    <p><b>What gets you there:</b> ${esc(s.how)}</p><p class="coldgo">${s.go.map(([n, h]) => `<a class="linkbtn" href="${esc(h)}">${esc(n)}</a>`).join("")}</p></li>`).join("");
  return `<details class="coladder"><summary>Path to a better salary, in 4 steps</summary><div>
   <p>Packages that companies offered freshers in recent campus drives (checked ${esc(REC_CHECKED)}). Many are reported by students, not published by the company, so the offer letter is final. Tap a company to practise its test.</p>
   <ol class="coldst">${steps}</ol>
   <p class="hint">Pay is one part of a job. What you learn in your first years matters more for the next step.</p></div></details>`;
}
function home(el) {
  el.innerHTML = `<div class="cohome">
   <label class="rf cosearch"><span>Search a company</span><input type="search" id="coq" placeholder="For example TCS, Infosys or Zoho" autocomplete="off"></label>
   <p class="hint" id="costat" aria-live="polite"></p>
   <ul class="cogrid" id="colist"></ul>
   <div class="comorebar"><button type="button" id="comore" hidden>More</button><span class="hint" id="comores" aria-live="polite"></span></div>
   ${ladder()}
   <p class="note">The rounds shown are the patterns students and colleges have reported for recent drives. Companies change them often, so the email you get from the company is always final. The questions are our own practice questions in the same style, not real company papers. We are not linked to these companies. If you search for a company we don't have, only its name is sent to Wikipedia to look it up.</p></div>`;
  const inp = $("coq"); inp.addEventListener("input", () => list(inp.value)); $("comore").onclick = () => list(inp.value, true);
  if (shownQ) inp.value = shownQ; list(inp.value); // coming back from a company keeps the search and how many were shown
}
// ---------- recruiting: pay, eligibility, hiring calendar and today's openings ----------
const reEsc = x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function coKeys(co) { const n = String(co.name || ""), inner = (/\(([^)]+)\)/.exec(n) || [])[1];
  return [n.replace(/\s*\([^)]*\)\s*/g, " "), inner, co.full, ...(co.aliases || [])].filter(Boolean).map(k => String(k).replace(/\b(limited|ltd|pvt|private|inc|corporation|corp|technologies|services)\b\.?/gi, "").replace(/\s+/g, " ").trim()).filter(k => k.length >= 3) }
function coOpenings(co) {
  if (typeof openings !== "function") return [];
  const res = coKeys(co).map(k => new RegExp("(^|[^a-z0-9])" + reEsc(k.toLowerCase()) + "($|[^a-z0-9])"));
  let all = []; try { all = openings() } catch (e) { return [] }
  return all.filter(o => o && typeof o.company === "string" && res.some(r => r.test(o.company.toLowerCase())));
}
function recBlock(co) {
  const r = co.rec, ul = a => `<ul>${a.map(w => `<li>${esc(w)}</li>`).join("")}</ul>`, nm = esc(co.name);
  const site = co.careers ? `<a class="xlink" href="${esc(co.careers)}" target="_blank" rel="noopener noreferrer">${nm} careers page <span aria-hidden="true">↗</span></a>` : "its careers page";
  const pay = r && r.pay && r.pay.length ? `<div class="tablewrap"><table class="cotbl corpay"><thead><tr><th>Role</th><th>Package (as reported)</th></tr></thead><tbody>${r.pay.map(p => `<tr><td>${esc(p[0])}</td><td>${esc(p[1])}</td></tr>`).join("")}</tbody></table></div>` : `<p>Not known yet for ${nm}. The package is written in the job post and the offer letter.</p>`;
  const elig = r && r.elig && r.elig.length ? ul(r.elig) : `<p>Not known yet for ${nm}. Most Indian companies ask for about 60% in 10th, 12th and degree and no active backlog, but check the job post.</p>`;
  const cal = r && r.cal && r.cal.length ? ul(r.cal) : ul(["Campus drives in India mostly run from about August to December of the final year.", `Off campus roles appear on ${co.name}'s careers page through the year.`]);
  return `<h3 class="sec" id="corech">Recruiting</h3>
  <div class="corec">
   <section class="block"><h4>Salary / package</h4>${pay}${r && r.note ? `<p class="hint">${esc(r.note)}</p>` : ""}</section>
   <section class="block"><h4>Eligibility</h4>${elig}</section>
   <section class="block"><h4>Hiring calendar</h4>${cal}</section>
   <section class="block coopen"><h4>Current openings</h4><div id="coopen" aria-live="polite"><p class="hint">Looking at today's openings …</p></div><p class="hint">Always apply on ${site}.</p></section>
  </div>
  <p class="note">${r ? `Checked in ${esc(r.checked || "")} from ${co.auto ? "public information added by our weekly update (it may be wrong)" : `${nm}'s own pages where they say it, and from public job posts and student reports`}. ` : ""}Numbers change every year. The company's own job post and offer letter are final. Never pay anyone to get a job.</p>`;
}
function fillOpenings(co) {
  const el = $("coopen"); if (!el) return;
  const show = () => { if (!el.isConnected) return; const L = coOpenings(co), n = L.length, top = L.slice(0, 5);
    el.innerHTML = n ? `<p>${n} opening${n > 1 ? "s" : ""} at ${esc(co.name)} in our daily list today:</p><ul class="coopl">${top.map(o => `<li><a href="${esc(o.link)}" target="_blank" rel="noopener noreferrer">${esc(o.role)} <span aria-hidden="true">↗</span></a><small>${esc([o.city, o.exp, o.pay].filter(Boolean).join(" · "))}</small></li>`).join("")}</ul>${n > 5 ? `<p><a href="#get-hired">See all ${n} on Get hired</a></p>` : ""}`
      : `<p>No ${esc(co.name)} openings in our daily list today. Our list reads the careers pages of other companies, so look at ${esc(co.name)}'s own careers page, or see <a href="#get-hired">all openings on Get hired</a>.</p>` };
  if (typeof loadFeed === "function") { try { loadFeed(show) } catch (e) { show() } } else show();
}
// total minutes of a round, and a short "54 questions" or "3 coding problems" line for it
const rtot = r => r.timer === "round" ? r.min : r.sections.reduce((s, x) => s + (x.min || 0), 0);
// counted by kind, so a mixed round reads "20 questions + 2 coding problems", not "22 questions"
const qsum = r => { const c = {}; r.sections.forEach(x => { const k = ["coding", "talk", "speak", "essay"].includes(x.t) ? x.t : "q"; c[k] = (c[k] || 0) + x.n });
  const say = { q: n => `${n} question${n > 1 ? "s" : ""}`, coding: n => `${n} coding problem${n > 1 ? "s" : ""}`, talk: n => `${n} interview question${n > 1 ? "s" : ""}`, speak: n => `${n} speaking task${n > 1 ? "s" : ""}`, essay: n => n > 1 ? `${n} writing tasks` : "1 writing task" };
  return ["q", "coding", "speak", "essay", "talk"].filter(k => c[k]).map(k => say[k](c[k])).join(" + ") };
function company(el, co) {
  const meta = [co.kind, co.hq ? "Head office: " + co.hq : "", co.since ? "Since " + co.since : ""].filter(Boolean).join(" · "), ul = a => `<ul>${(a || []).map(w => `<li>${esc(w)}</li>`).join("")}</ul>`;
  el.innerHTML = `<p><a class="linkbtn" href="#interview:company">← All companies</a></p>
  <article class="coabout block"><h3 class="coname">${esc(co.name)}${co.full ? ` <small>${esc(co.full)}</small>` : ""}</h3>
   <p class="cometa">${esc(meta)}</p>
   <p>${esc(co.about)}</p>
   ${co.work || co.roles || co.careers ? `<div class="cocols">${co.work ? `<section><h4>What they work on</h4>${ul(co.work)}</section>` : ""}
   <section>${co.roles ? `<h4>Fresher roles</h4>${ul(co.roles)}` : ""}${co.how ? `<p class="hint">${esc(co.how)}</p>` : ""}
   ${co.careers ? `<p><a class="xlink" href="${esc(co.careers)}" target="_blank" rel="noopener noreferrer">${esc(co.name)} official site <span aria-hidden="true">↗</span></a></p>` : ""}</section></div>` : ""}
   ${co.auto ? `<p class="note">Added by our weekly update on ${esc(co.added || "")}, from public information${co.src ? " (" + esc(co.src) + ")" : ""}. ${co.pattern === "general" ? `The rounds are the usual hiring pattern for ${esc((GEN[co.kindKey] || {}).a || "this kind of company")}, not ${esc(co.name)}'s own reported rounds` : "The rounds are the usual pattern reported for this company and may change"}: the company's email is final.</p>` : ""}
   ${co.wiki ? `<p class="hint">About ${esc(co.name)}: from <a href="${esc(co.wikiPage || "https://en.wikipedia.org/")}" target="_blank" rel="noopener noreferrer">Wikipedia</a> and Wikidata, looked up just now.</p>` : ""}
   ${co.generic ? `<p class="note">General pattern: these are not the real rounds of ${esc(co.name)}. To get its own rounds here, use "Request ${esc(co.name)}" on the company search.</p>` : ""}</article>
  <section class="coflow" aria-labelledby="coflowh"><h3 class="sec" id="coflowh">How ${esc(co.name)} hires</h3>
   <ol class="cof${Math.min(co.rounds.length, 4)}">${co.rounds.map((r, i) => `<li><button type="button" class="coflowb" data-jump="${i}"><span class="corn">Round ${i + 1}</span><span class="cofn">${esc(r.name)}</span><small>${esc(qsum(r))} · ${mins(rtot(r))}</small></button></li>`).join("")}</ol>
   <p><button type="button" class="linkbtn" data-jump="rec">Pay, eligibility, hiring months and openings ↓</button></p>${(() => { const sg = x => String(x || "").toLowerCase().replace(/[^a-z0-9]/g, ""), sl = sg(co.name), keys = new Set([sl, sg(co.id)].filter(Boolean)), R = typeof REPORTED !== "undefined" && REPORTED && Array.isArray(REPORTED.q) ? REPORTED.q.filter(r => (r.co || []).some(c => keys.has(sg(c)))) : [];
    return R.length ? `<p><a class="ilink" href="#asked:${esc(R[0] && (R[0].co || []).map(sg).find(x => keys.has(x)) || sl)}">💬 ${R.length} question${R.length > 1 ? "s" : ""} people reported from real ${esc(co.name)} interviews →</a></p>` : "" })()}</section>
  <h3 class="sec" id="corounds">Interview rounds</h3>
  <p class="hint">Tap a round to take a practice paper in the same pattern. You get new questions every time.</p>
  <ol class="corounds">${co.rounds.map((r, i) => { const tot = rtot(r), sec = r.timer === "section";
   return `<li class="coround" id="coround${i}" tabindex="-1"><div class="corh"><span class="corn">Round ${i + 1}</span><h4>${esc(r.name)}</h4></div><p>${esc(r.what)}</p>
    <div class="tablewrap"><table class="cotbl${sec ? "" : " co2c"}"><thead><tr><th>Section</th><th>Questions</th>${sec ? "<th>Time</th>" : ""}</tr></thead><tbody>${r.sections.map(s => `<tr><td>${esc(s.name)}</td><td>${s.n}</td>${sec ? `<td>${mins(s.min)}</td>` : ""}</tr>`).join("")}</tbody></table></div>
    <p class="cotot">Total time: <b>${mins(tot)}</b>${r.timer === "section" ? ". Each section has its own clock and closes at 0; you cannot go back to a closed section." : ". One clock for the whole round; it closes at 0."}${r.sections.some(s => !AUTO[s.t]) ? " Interview, speaking and writing parts are rated by you." : ""}</p>
    <button type="button" data-start="${i}">Start Round ${i + 1}</button></li>` }).join("")}</ol>
  ${recBlock(co)}`;
  el.querySelectorAll("[data-start]").forEach(b => b.onclick = () => start(co, +b.dataset.start));
  // the steps at the top jump to their round card (or to the recruiting facts) without changing the page address
  el.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => { const t = $(b.dataset.jump === "rec" ? "corech" : "coround" + b.dataset.jump); if (!t) return;
    t.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); if (t.tabIndex < 0 || t.id === "corech") { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }) } });
  fillOpenings(co);
}
function start(co, ri0) {
  const r = co.rounds[ri0], secs = r.sections.map(s => ({ def: s, items: buildSection(s, co), ans: {}, used: 0 }));
  T = { co, r, ri: ri0, secs, cur: 0, qi: 0, total: r.timer === "round" ? r.min * 60 : 0, warned: {} };
  secs.forEach(s => s.limit = r.timer === "section" ? s.def.min * 60 : 0);
  T.deadline = Date.now() + (r.timer === "round" ? T.total : secs[0].limit) * 1000; T.secStart = Date.now(); T.began = Date.now();
  document.body.classList.add("co-testing"); if (root.parentNode) root.parentNode.classList.add("co-run");
  window.onbeforeunload = () => "Your test is still running.";
  const top = document.querySelector(".topbar"); document.documentElement.style.setProperty("--cotop", (top ? top.offsetHeight : 0) + "px");
  draw(); clearInterval(tick); tick = setInterval(clock, 500); scrollTo(0, 0);
}
function clock() {
  if (!T) return; const left = (T.deadline - Date.now()) / 1000, el = $("cotime"); if (el) { el.textContent = fmt(left); el.classList.toggle("low", left <= 60) }
  const w = $("cowarn"), sk = T.r.timer === "round" ? "r" : "s" + T.cur;
  if (left <= 300 && !T.warned[sk + "5"] && (T.r.timer === "round" ? T.total : T.secs[T.cur].limit) > 400) { T.warned[sk + "5"] = 1; if (w) w.textContent = "5 minutes left." }
  if (left <= 60 && !T.warned[sk + "1"]) { T.warned[sk + "1"] = 1; if (w) w.textContent = "1 minute left." }
  if (left <= 0) timeUp();
}
function timeUp() {
  if (T.r.timer === "section" && T.cur < T.secs.length - 1) { const name = T.secs[T.cur].def.name; nextSection(); const w = $("cowarn"); if (w) w.textContent = `Time is up for ${name}. It is closed and the next section has started.` }
  else finish(true);
}
function nextSection() {
  const s = T.secs[T.cur]; s.used = Math.round((Date.now() - T.secStart) / 1000); T.cur++; T.qi = 0; T.secStart = Date.now();
  if (T.r.timer === "section") { T.deadline = Date.now() + T.secs[T.cur].limit * 1000 }
  draw(); scrollTo(0, 0);
}
const answered = (it, a) => a != null && a !== "" && !(typeof a === "string" && !a.trim());
function itemHtml(it, a) {
  const pre = x => `<pre class="cocode" tabindex="0"><code>${esc(x)}</code></pre>`;
  let h = `<p class="cotopic">${esc(it.topic)}</p>`;
  if (it.passage) h += `<div class="copass"><p class="cotag">Read the passage</p><p>${esc(it.passage)}</p></div>`;
  if (it.k === "code") {
    h += `<h4 class="coqt">${esc(it.title)}</h4><p>${esc(it.text)}</p><p class="hint"><b>Input:</b> ${esc(it.fmt)}</p>
    <div class="cosample"><div><p class="cotag">Example input</p>${pre(it.sample)}</div><div><p class="cotag">Example output</p>${pre(it.sampleOut)}</div></div>
    <div class="coin"><p class="cotag">Your test input (new every time)</p>${pre(it.input)}<button type="button" class="ghost" id="cocopy">Copy input</button></div>
    <label class="rf"><span>What your program printed for this input</span><textarea id="coans" rows="3" spellcheck="false" autocomplete="off">${esc(a || "")}</textarea></label>
    <p class="hint">Write the program in any language (C, C++, Java, Python...). Run it on your laptop or a free online compiler with the input above, then paste what it prints.</p>`;
  } else if (it.k === "fill") {
    h += `<p class="coqt">${esc(it.q).replace(/\n/g, "<br>")}</p>${it.code ? pre(it.code) : ""}<label class="rf"><span>Your answer</span><input type="text" id="coans" value="${esc(a || "")}" autocomplete="off" spellcheck="false"></label><p class="hint">No options here: write the exact answer, as in the real test.</p>`;
  } else if (it.k === "mcq") {
    h += `<fieldset class="coopts"><legend class="coqt">${esc(it.q).replace(/\n/g, "<br>")}</legend>${it.code ? pre(it.code) : ""}${it.opts.map((o, i) => `<label class="coopt"><input type="radio" name="coopt" value="${i}"${a === i ? " checked" : ""}><span>${esc(o)}</span></label>`).join("")}</fieldset>
    <button type="button" class="linkbtn" id="coclear"${a == null ? " hidden" : ""}>Clear my answer</button>`;
  } else if (it.k === "essay") {
    h += `<p class="coqt">${esc(it.q)}</p><label class="rf"><span>Your answer</span><textarea id="coans" rows="12">${esc(a || "")}</textarea></label><p class="hint" id="cowc" aria-live="polite"></p>`;
  } else {
    const pb = it.k === "talk" && PROBQ[it.q];
    h += pb ? `<p class="coqt">Explain out loud how you would solve this problem, step by step. Then say how fast it is (time and memory). You do not need to write code.</p>
     <h4 class="coqt">${esc(pb.title)}</h4><p>${esc(pb.text)}</p><p class="hint"><b>Input:</b> ${esc(pb.fmt)}</p>
     <div class="cosample"><div><p class="cotag">Example input</p><pre class="cocode" tabindex="0"><code>${esc(pb.sample)}</code></pre></div><div><p class="cotag">Example output</p><pre class="cocode" tabindex="0"><code>${esc(pb.sampleOut)}</code></pre></div></div>`
     : `<p class="coqt" id="cotext">${it.k === "speak" && it.read ? "Read this sentence aloud, clearly and at a normal speed:" : ""}</p><p class="cobig">${esc(it.q).replace(/\n/g, "<br>")}</p>`;
    h += `
    ${canSpeak ? `<p><button type="button" class="ghost" id="cosay">🔊 ${it.k === "speak" && it.read ? "Hear how it sounds" : "Read the question aloud"}</button></p>` : ""}
    <p class="hint">${it.k === "talk" ? "Answer out loud as if the interviewer is listening (about 1–2 minutes). Then rate yourself honestly:" : "Speak out loud now. Then rate yourself honestly:"}</p>
    <div class="ivrate" role="group" aria-label="Rate your answer">${[["good", "✅ Answered well"], ["part", "🤔 Partly"], ["bad", "❌ Need to revise"]].map(([v, t]) => `<button type="button" class="${a === v ? "" : "ghost"}" data-rate="${v}" aria-pressed="${a === v}">${t}</button>`).join("")}</div>`;
  }
  return h;
}
function draw() {
  const S = T.secs[T.cur], it = S.items[T.qi], a = S.ans[T.qi], last = T.cur === T.secs.length - 1, many = T.secs.length > 1, rnd = T.r.timer === "round";
  root.innerHTML = `<div class="cot">
  <div class="cobar"><div class="cobt"><b>${esc(T.co.name)} · Round ${T.ri + 1}</b><small>${many ? `Section ${T.cur + 1} of ${T.secs.length}: ` : ""}${esc(S.def.name)}</small></div>
   <div class="cotime" id="cotime" role="timer" aria-label="Time left">${fmt((T.deadline - Date.now()) / 1000)}</div>
   <button type="button" id="coend">${rnd || last ? "Finish test" : "Submit section"}</button></div>
  <p class="cowarn" id="cowarn" aria-live="polite"></p>
  <div class="coconfirm" id="coconf" hidden></div>
  ${rnd && many ? `<div class="segb cosecs" role="group" aria-label="Sections">${T.secs.map((s, i) => `<button type="button" data-sec="${i}" aria-pressed="${i === T.cur}">${esc(s.def.name)} (${s.items.filter((x, j) => answered(x, s.ans[j])).length}/${s.items.length})</button>`).join("")}</div>` : ""}
  <nav class="copal" aria-label="Questions in this section">${S.items.map((x, i) => `<button type="button" data-q="${i}" class="${answered(x, S.ans[i]) ? "done" : ""}${i === T.qi ? " cur" : ""}" aria-label="Question ${i + 1}${answered(x, S.ans[i]) ? ", answered" : ""}"${i === T.qi ? ' aria-current="true"' : ""}>${i + 1}</button>`).join("")}</nav>
  <div class="coq block"><p class="cono">Question ${T.qi + 1} of ${S.items.length}</p>${S.items.length ? itemHtml(it, a) : "<p>No questions.</p>"}</div>
  <div class="conav"><button type="button" class="ghost" id="coprev"${T.qi === 0 ? " disabled" : ""}>← Previous</button><button type="button" id="conext"${T.qi >= S.items.length - 1 ? " disabled" : ""}>Next →</button></div>
  <p class="hint">Leaving this page ends the test. Answers are not saved anywhere.</p></div>`;
  wire(it);
}
const save = v => { T.secs[T.cur].ans[T.qi] = v };
function wire(it) {
  const go = i => { T.qi = i; draw(); const q = root.querySelector(".coq"); if (q) q.scrollIntoView({ block: "nearest" }) };
  root.querySelectorAll("[data-q]").forEach(b => b.onclick = () => go(+b.dataset.q));
  root.querySelectorAll("[data-sec]").forEach(b => b.onclick = () => { T.cur = +b.dataset.sec; T.qi = 0; draw() });
  const p = $("coprev"), n = $("conext"); if (p) p.onclick = () => go(T.qi - 1); if (n) n.onclick = () => go(T.qi + 1);
  root.querySelectorAll('input[name="coopt"]').forEach(r => r.onchange = () => { save(+r.value); const pal = root.querySelector(`[data-q="${T.qi}"]`); if (pal) { pal.classList.add("done"); pal.setAttribute("aria-label", `Question ${T.qi + 1}, answered`) } const c = $("coclear"); if (c) c.hidden = false });
  const cl = $("coclear"); if (cl) cl.onclick = () => { delete T.secs[T.cur].ans[T.qi]; draw() };
  const inp = $("coans"); if (inp) { const wc = $("cowc"), cnt = () => { if (wc) { const w = inp.value.trim() ? inp.value.trim().split(/\s+/).length : 0; wc.textContent = `${w} words` } };
    inp.addEventListener("input", () => { save(inp.value); cnt(); const pal = root.querySelector(`[data-q="${T.qi}"]`); if (pal) pal.classList.toggle("done", !!inp.value.trim()) }); cnt() }
  const cp = $("cocopy"); if (cp) cp.onclick = () => { const done = () => { cp.textContent = "Copied"; setTimeout(() => { if (cp.isConnected) cp.textContent = "Copy input" }, 1500) };
    try { navigator.clipboard.writeText(it.input).then(done, () => { cp.textContent = "Select the input and copy it" }) } catch (e) { cp.textContent = "Select the input and copy it" } };
  root.querySelectorAll("[data-rate]").forEach(b => b.onclick = () => { save(b.dataset.rate); hush(); if (T.qi < T.secs[T.cur].items.length - 1) go(T.qi + 1); else draw() });
  const sy = $("cosay"); if (sy) sy.onclick = () => say(it.q);
  if (it && it.k === "talk" && canSpeak && !it.spoken) { it.spoken = 1; say(it.q) }
  $("coend").onclick = () => confirmEnd();
}
function confirmEnd() {
  const c = $("coconf"), rnd = T.r.timer === "round", last = T.cur === T.secs.length - 1, S = T.secs[T.cur];
  const left = rnd ? T.secs.reduce((s, x) => s + x.items.filter((it, j) => !answered(it, x.ans[j])).length, 0) : S.items.filter((it, j) => !answered(it, S.ans[j])).length;
  c.hidden = false;
  c.innerHTML = `<p>${rnd || last ? "Finish the test now?" : `Submit "${esc(S.def.name)}"? You cannot come back to it.`} ${left ? `${left} question${left > 1 ? "s are" : " is"} not answered.` : "All questions are answered."}</p>
   <div class="ivbtns"><button type="button" id="coyes">${rnd || last ? "Yes, finish" : "Yes, submit"}</button><button type="button" class="ghost" id="cono">Keep working</button></div>`;
  $("coyes").onclick = () => { if (rnd || last) finish(false); else nextSection() };
  $("cono").onclick = () => { c.hidden = true; c.innerHTML = ""; $("coend").focus() };
  $("coyes").focus();
}
function correct(it, a) {
  if (it.k === "mcq") return a === it.a;
  if (it.k === "fill") { if (!answered(it, a)) return false; const tk = x => (String(x).replace(/,/g, "").match(/-?\d+(\.\d+)?(\/\d+)?/g) || []).join(" "), t = tk(it.ans);
    return t ? tk(a) === t : String(a).trim().replace(/\s+/g, " ").toLowerCase() === String(it.ans).trim().toLowerCase() }
  if (it.k === "code") return answered(it, a) && CP.norm(a) === CP.norm(it.ans);
  return false;
}
function finish(auto) {
  const S = T.secs[T.cur]; S.used = Math.round((Date.now() - T.secStart) / 1000); const used = Math.round((Date.now() - T.began) / 1000), R = T; stop(); T = null;
  // remember which fixed questions and problems were shown, so the next paper uses others
  const shown = []; R.secs.forEach(s => s.items.forEach(it => { if (it.fid) shown.push(it.fid); if (it.k === "code") shown.push(["CODE", it.id]) })); markSeen(shown);
  if (typeof logAct === "function") { try { logAct("i") } catch (e) {} }
  let got = 0, out = 0; const rows = [], topics = {}, rate = { good: 0, part: 0, bad: 0, none: 0 }, essays = [];
  R.secs.forEach(s => { if (AUTO[s.def.t]) { const c = s.items.filter((it, j) => correct(it, s.ans[j])).length; got += c; out += s.items.length; rows.push([s.def.name, c, s.items.length]);
    s.items.forEach((it, j) => { if (!correct(it, s.ans[j])) topics[it.topic] = (topics[it.topic] || 0) + 1 }) }
    else s.items.forEach((it, j) => { const a = s.ans[j]; if (it.k === "essay") essays.push([it, a || ""]); else rate[a in rate ? a : "none"]++ }) });
  const pct = out ? Math.round(got * 100 / out) : 0, weak = Object.entries(topics).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const ansTxt = (it, a) => it.k === "mcq" ? (a != null ? it.opts[a] : "Not answered") : (answered(it, a) ? String(a) : "Not answered");
  const rightTxt = it => it.k === "mcq" ? it.opts[it.a] : it.ans;
  const review = R.secs.filter(s => AUTO[s.def.t]).map(s => `<details class="corev"><summary><b>${esc(s.def.name)}</b> · ${s.items.filter((it, j) => correct(it, s.ans[j])).length} of ${s.items.length} right</summary><ol>${s.items.map((it, j) => { const ok = correct(it, s.ans[j]);
   return `<li class="${ok ? "ok" : "bad"}"><p class="corq"><span class="${ok ? "cok" : "cbad"}">${ok ? "✓ Right" : answered(it, s.ans[j]) ? "✗ Wrong" : "– Not answered"}</span> ${it.k === "code" ? esc(it.title) : esc(it.q).replace(/\n/g, "<br>")}</p>${it.code ? `<pre class="cocode" tabindex="0"><code>${esc(it.code)}</code></pre>` : ""}${it.k === "code" ? `<details><summary>Test input</summary><pre class="cocode" tabindex="0"><code>${esc(it.input)}</code></pre></details>` : ""}
    <p>Your answer: <b>${esc(ansTxt(it, s.ans[j]))}</b>${ok ? "" : `<br>Right answer: <b>${esc(rightTxt(it))}</b>`}</p>${it.why ? `<p class="hint">${esc(it.why)}</p>` : ""}</li>` }).join("")}</ol></details>`).join("");
  const sr = rate.good + rate.part + rate.bad + rate.none;
  root.innerHTML = `<p class="eyebrow">${esc(R.co.name)} · Round ${R.ri + 1}: ${esc(R.r.name)}</p>
  <h2 class="ttl">${auto ? "Time is up. " : ""}Here is your result</h2>
  ${out ? `<div class="coscore"><div class="cobigs"><b>${got} / ${out}</b><span>${pct}% right</span></div><div class="cobarp" role="img" aria-label="${pct} percent right"><i style="width:${pct}%"></i></div>
   <p class="hint">Time used: ${fmt(used)}${R.r.timer === "round" ? ` of ${mins(R.r.min)}` : ""}. ${pct >= 75 ? "Strong result. Try the next round." : pct >= 55 ? "Close. Revise the topics below and try again: you will get new questions." : "Keep practising. Revise the topics below, then take the round again with new questions."}</p></div>
   <div class="tablewrap"><table class="cotbl"><thead><tr><th>Section</th><th>Right</th><th>Score</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r[0])}</td><td>${r[1]} of ${r[2]}</td><td>${r[2] ? Math.round(r[1] * 100 / r[2]) : 0}%</td></tr>`).join("")}</tbody></table></div>` : ""}
  ${sr ? `<section class="block"><h3 class="sec">Your own ratings</h3><div class="ivsum"><span class="ok">✅ ${rate.good} well</span><span>🤔 ${rate.part} partly</span><span class="bad">❌ ${rate.bad} to revise</span>${rate.none ? `<span>⏭ ${rate.none} skipped</span>` : ""}</div></section>` : ""}
  ${essays.map(([it, a]) => { const w = a.trim() ? a.trim().split(/\s+/).length : 0; return `<section class="block"><h3 class="sec">Check your writing</h3><p>${esc(it.q)}</p><p class="hint">You wrote ${w} words.</p><ul class="cochk">${CB.ESSAY_CHECK.map((c, i) => `<li><label><input type="checkbox"> ${esc(c)}</label></li>`).join("")}</ul></section>` }).join("")}
  ${weak.length ? `<section class="block"><h3 class="sec">Practise these topics</h3><ul class="qlist">${weak.map(([t, n]) => `<li>${esc(t)} <span class="cowk">· ${n} wrong or skipped</span></li>`).join("")}</ul><p><a class="ilink" href="#placement">Placement Preparation course →</a></p></section>` : ""}
  ${review ? `<section class="block"><h3 class="sec">Check every answer</h3>${review}</section>` : ""}
  <p class="rs-btns"><button type="button" id="coagain">Take Round ${R.ri + 1} again (new questions)</button>${R.ri < R.co.rounds.length - 1 ? `<button type="button" class="ghost" id="conext2">Go to Round ${R.ri + 2}</button>` : ""}${R.co.generic ? `<button type="button" class="ghost" id="coback">Back to ${esc(R.co.name)}</button>` : `<a class="ilink" href="#interview:${esc(R.co.id)}">Back to ${esc(R.co.name)} →</a>`}</p>
  <p class="hint">Your score is shown only here and is not saved.</p>`;
  $("coagain").onclick = () => start(R.co, R.ri); const bk = $("coback"); if (bk) bk.onclick = () => { root.parentNode && root.parentNode.classList.remove("co-run"); company(root, R.co); scrollTo(0, 0) }; const n2 = $("conext2"); if (n2) n2.onclick = () => start(R.co, R.ri + 1);
  scrollTo(0, 0); const h = root.querySelector("h2"); if (h) { h.tabIndex = -1; h.focus() }
}
// Shown inside the Mock interview page. sub: "company" (list) or a company id.
function view(el, sub) {
  stop(); root = el; T = null; if (el.parentNode) el.parentNode.classList.remove("co-run");
  // a link to the page we are already on (for example "Back to TCS" after a test) changes no address, so redraw here
  if (!el._coClick) { el._coClick = 1; el.addEventListener("click", e => { const a = e.target.closest && e.target.closest('a[href^="#interview:"]'); if (!a || a.getAttribute("href") !== location.hash) return;
    e.preventDefault(); view(el, a.getAttribute("href").split(":")[1]); scrollTo(0, 0) }) }
  let alive = true; el.innerHTML = `<p class="hint" aria-live="polite">Loading companies…</p>`;
  loadAuto(() => { if (!alive || !el.isConnected || root !== el) return; const co = COMPANIES.find(c => c.id === sub);
    if (co) company(el, co); else { home(el); if (sub && sub !== "company") { const st = $("costat"); if (st) st.textContent = "That company page is not available. Search for it below." } } });
  return () => { alive = false; stop() };
}
return { view, _build: buildSection, _correct: correct, _same: same, _ok: okCompany, _okRec: okRec, _merge: mergeAuto, _gen: GEN, _keys: coKeys, _kind: guessKind, _about: sentences, _fill: fill, _page: PAGE, _ladder: () => LADDER.flatMap(s => s.rows.map(r => [r, !!ladderRow(r)])) };
})();
