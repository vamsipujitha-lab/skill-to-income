// Sanity check: loads all data + app in Node with a fake DOM and reports counts and broken references.
// Run from the project folder:  node tools/check.js
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
// A "do-nothing" page: every property and call returns another do-nothing object, so app.js runs without a browser.
const fake = () => new Proxy(function () {}, { get: (t, p) => p === Symbol.toPrimitive ? () => "" : p === "then" ? undefined : fake(), set: () => true, apply: () => fake() });
global.document = fake();
global.localStorage = { getItem: () => null, setItem() {} }; global.location = { hash: "" };
global.addEventListener = () => {}; global.matchMedia = () => ({ matches: false });
const order = fs.readFileSync(path.join(root, "js/data/ORDER.txt"), "utf8").trim().split(/\s+/);
let src = order.map(n => fs.readFileSync(path.join(root, "js/data", n + ".js"), "utf8")).join("\n");
src += "\n" + fs.readFileSync(path.join(root, "js/tools.js"), "utf8") + "\n" + fs.readFileSync(path.join(root, "js/study.js"), "utf8") + "\n" + fs.readFileSync(path.join(root, "js/map.js"), "utf8");
src += "\n" + fs.readFileSync(path.join(root, "js/app.js"), "utf8");
const { studyActs, studyModActs, aiQuestion, modAbout, hasFull, GUIDES, SYL, MODV, VIDEOS, CAP, CERTS, PROGRAMS, PORDER, ORDER, PRACTICE, TASKLINKS, COURSE_PRACTICE, VISUAL, TRYIT, validTarget, courseText, programText, DSA300, TOPICLINKS, DSA_MODPAT, QBANK, APPLY, OPENINGS, FEED, FIELDS, JOB_SAFETY, unpackFeed, QAMAP, OFFV, fmProgModel, fmCourseModel, REPORTED } = eval("(function(){" + src + ";return {studyActs,studyModActs,aiQuestion,modAbout,hasFull,GUIDES,SYL,MODV,VIDEOS,CAP,CERTS,PROGRAMS,PORDER,ORDER,PRACTICE,TASKLINKS,COURSE_PRACTICE,VISUAL:typeof VISUAL!=='undefined'?VISUAL:{},TRYIT:typeof TRYIT!=='undefined'?TRYIT:undefined,validTarget,courseText,programText,DSA300,TOPICLINKS,DSA_MODPAT,QBANK:typeof QBANK!=='undefined'?QBANK:null,APPLY:typeof APPLY!=='undefined'?APPLY:null,OPENINGS:typeof OPENINGS!=='undefined'?OPENINGS:null,FEED:typeof FEED!=='undefined'?FEED:null,FIELDS:typeof FIELDS!=='undefined'?FIELDS:null,JOB_SAFETY:typeof JOB_SAFETY!=='undefined'?JOB_SAFETY:null,unpackFeed:typeof unpackFeed!=='undefined'?unpackFeed:null,QAMAP:typeof QAMAP!=='undefined'?QAMAP:null,OFFV:typeof OFFV!=='undefined'?OFFV:null,fmProgModel:typeof fmProgModel!=='undefined'?fmProgModel:null,fmCourseModel:typeof fmCourseModel!=='undefined'?fmCourseModel:null,REPORTED:typeof REPORTED!=='undefined'?REPORTED:null};})()");
let total = 0; const issues = []; const mods = new Set();
for (const k of ORDER) {
  const s = SYL[k]; let n = 0, en = 0, hi = 0; const names = new Set();
  s.levels.forEach(L => L.modules.forEach(m => { mods.add(k + "::" + m.name); const mv = MODV[k + "::" + m.name] || {};
    m.topics.forEach(t => { const a = t.split("|")[0]; if (!t.includes("|")) issues.push(k + " missing | in " + t); if (names.has(a)) issues.push(k + " duplicate topic " + a); names.add(a); n++;
      const v = VIDEOS[k + "::" + a] || {}; if (v.en || mv.en) en++; if (v.hi || (mv.hi && !mv.hi.chan)) hi++; }); }));
  total += n;
  console.log(k.padEnd(10), String(n).padStart(3), "topics | EN", String(en).padStart(3), "| HI", String(hi).padStart(3), "| capstones", (CAP[k] || []).length, "| certs", (CERTS[k] || []).length);
}
Object.keys(MODV).forEach(k => { if (!mods.has(k)) issues.push("video for unknown module " + k); });
Object.keys(VIDEOS).forEach(k => { const [c, t] = k.split("::"); if (!SYL[c] || !SYL[c].levels.some(L => L.modules.some(m => m.topics.some(x => x.split("|")[0] === t)))) issues.push("video for unknown topic " + k); });
PORDER.forEach(p => PROGRAMS[p].phases.forEach((ph, i) => { ph.courses.forEach(c => { if (!SYL[c]) issues.push("program " + p + " uses unknown course " + c); });
  if (new Set(ph.courses).size !== ph.courses.length) issues.push(`program ${p} phase ${i + 1}: a course is listed twice`);
  // parts:{course:[from,to]} = only levels from..to (1-based) of that course in this phase
  Object.entries(ph.parts || {}).forEach(([c, r]) => { const n = SYL[c] ? SYL[c].levels.length : 0;
    if (!ph.courses.includes(c)) return issues.push(`program ${p} phase ${i + 1}: part for ${c}, which is not in the phase`);
    const rs = Array.isArray(r) && Array.isArray(r[0]) ? r : [r]; let prev = 0;
    rs.forEach(x => { if (!Array.isArray(x) || x.length !== 2 || !Number.isInteger(x[0]) || !Number.isInteger(x[1]) || x[0] < 1 || x[1] > n || x[0] > x[1] || x[0] <= prev) issues.push(`program ${p} phase ${i + 1}: levels ${JSON.stringify(r)} of ${c} are not valid (it has ${n} levels; ranges go up in order)`); else prev = x[1]; });
    if (rs.length === 1 && Array.isArray(rs[0]) && rs[0][0] === 1 && rs[0][1] === n) issues.push(`program ${p} phase ${i + 1}: part for ${c} is the whole course; remove it`); }); }));
// The same level of a course must not be planned in two phases of one program.
PORDER.forEach(p => { const seen = {}; PROGRAMS[p].phases.forEach((ph, i) => ph.courses.forEach(c => { const n = SYL[c] ? SYL[c].levels.length : 0, r = (ph.parts || {})[c] || [1, n], rs = Array.isArray(r[0]) ? r : [r];
  rs.forEach(([a, b]) => { for (let l = a; l <= b; l++) { const k = c + ":" + l; if (seen[k]) issues.push(`program ${p}: ${c} level ${l} is in phase ${seen[k]} and phase ${i + 1}`); seen[k] = i + 1; } }); })); });

// Timelines: level days run 1..course days with no gap or overlap; program months run 1..12 and 1..24.
const range = (s) => { const m = /^Days? (\d+)(?:–(\d+))?$/.exec(s || ""); return m ? [+m[1], +(m[2] || m[1])] : null; };
const span = (s) => { const m = /Months? (\d+)(?:–(\d+))?\)?$/.exec(s || ""); return m ? [+m[1], +(m[2] || m[1])] : null; };
for (const k of ORDER) {
  const S = SYL[k]; let next = 1;
  S.levels.forEach((L, i) => {
    const r = range(L.days);
    if (!r) return issues.push(`${k} level ${i + 1}: days "${L.days}" should look like "Days 1–10" or "Day 5"`);
    if (r[0] !== next || r[1] < r[0]) issues.push(`${k} level ${i + 1}: "${L.days}" should start on day ${next}`);
    next = r[1] + 1;
  });
  if (next - 1 !== S.days) issues.push(`${k}: levels end on day ${next - 1} but the course says ${S.days} days`);
  const topics = S.levels.reduce((a, L) => a + L.modules.reduce((b, m) => b + m.topics.length, 0), 0);
  const perTopic = S.days * parseFloat(S.perDay) * (/min/.test(S.perDay) ? 1 / 60 : 1) / topics;
  if (perTopic < 0.4 || perTopic > 6.5) issues.push(`${k}: ${perTopic.toFixed(1)} hours per topic looks wrong (see README, Timeline rule)`);
}
for (const p of PORDER) for (const [plan, total] of [["two", 24], ["one", 12]]) {
  let next = 1;
  PROGRAMS[p].phases.forEach((ph, i) => {
    const r = span(ph[plan]);
    if (!r || r[0] !== next || r[1] < r[0]) issues.push(`program ${p} phase ${i + 1} (${plan === "two" ? "2-year" : "1-year"}): "${ph[plan]}" should start in month ${next}`);
    if (r) next = r[1] + 1;
  });
  if (next - 1 !== total) issues.push(`program ${p} (${plan === "two" ? "2-year" : "1-year"}): phases end in month ${next - 1}, not ${total}`);
}
// Internal links inside course notes must open a real course, level or program.
for (const k of ORDER) (String(SYL[k].note || "").match(/href="#[^"]*"/g) || []).forEach(h => { const t = h.slice(6, -1); if (!validTarget(t)) issues.push(`${k} note: internal link ${t} goes nowhere`); });
// Phase lengths must match their workload: in each plan, the busiest phase may ask at most 3 times the daily time of the lightest.
{ const lvH = (c, l) => { const S = SYL[c], L = S && S.levels[l - 1]; if (!L) return 0; const m = (L.days || "").match(/\d+/g) || []; return (m.length ? +m[m.length - 1] - +m[0] + 1 : 0) * parseFloat(S.perDay) * (/min/.test(S.perDay) ? 1 / 60 : 1); };
  const spH = sp => String(sp || "").split(";").filter(Boolean).reduce((h, x) => { const [c, q] = x.split(":"); return h + String(q || "").split(",").reduce((s, z) => { const [a, b] = z.split("-").map(Number); let t = 0; for (let l = a; l <= (b || a); l++) t += lvH(c, l); return s + t; }, 0); }, 0);
  const pDays = s => { const m = /(Months?|Weeks?) (\d+)(?:–(\d+))?/.exec(s || ""); return m ? (+(m[3] || m[2]) - +m[2] + 1) * (/Week/.test(m[1]) ? 7 : 30) : 0; };
  PORDER.forEach(p => { const ph = PROGRAMS[p].phases; if (!ph.every(x => x.guide)) return;
    ["two", "one", "pro"].forEach(pl => { if (!ph.every(x => x[pl])) return; const r = ph.map(x => x.guide.rows.filter(z => !["skip", "opt", "alt"].includes(z[2])).reduce((h, z) => h + spH(z[3]), 0) / (pDays(x[pl]) || 1));
      if (Math.max(...r) > 3 * Math.min(...r)) issues.push(`program ${p} (${pl}): phase lengths do not match their work (${r.map(x => (x * 60).toFixed(0) + " min").join(", ")} a day)`); }); }); }
// Optional 16-week plan for working people: every phase or none, weeks 1..16 with no gap.
for (const p of PORDER) { const ph = PROGRAMS[p].phases, n = ph.filter(x => x.pro).length;
  if (!n) continue; if (n !== ph.length) { issues.push(`program ${p}: 16-week plan must cover every phase`); continue; }
  let next = 1; ph.forEach((x, i) => { const m = /^Weeks? (\d+)(?:–(\d+))?$/.exec(x.pro); if (!m || +m[1] !== next) issues.push(`program ${p} phase ${i + 1} (16-week): "${x.pro}" should start in week ${next}`); if (m) next = +(m[2] || m[1]) + 1; });
  if (next - 1 !== 16) issues.push(`program ${p} (16-week): phases end in week ${next - 1}, not 16`); }
// Every outside link must be a full http(s) address (the page shows anything else as a dead "#" link).
const web = (u) => /^https?:\/\//.test(u || "");
for (const k of ORDER) SYL[k].levels.forEach(L => L.modules.forEach(m => { if (!m.course || !web(m.course[1])) issues.push(`${k} › ${m.name}: free course link is missing or not http(s)`); }));
for (const [key, v] of [...Object.entries(MODV), ...Object.entries(VIDEOS)]) ["en", "hi"].forEach(l => [].concat(v[l] || []).forEach(x => { if (!x || !web(x.u)) issues.push(`video ${key} (${l}) has no http(s) address`); }));
// Practice links (v11): every program task has at least one link; internal links point at a real
// course/level/module/tab or practice section; outside links are https; alternatives are in the phase.
const https = (u) => /^https:\/\//.test(u || "");
const checkLink = (where, [label, t]) => { if (!label) issues.push(`${where}: link without a label`);
  if (/^(lab|learn)\/[a-z0-9\/-]*$/.test(t || "")) { if (!fs.existsSync(path.join(root, t, "index.html"))) issues.push(`${where}: our page ${t} does not exist`); return; }
  if (/^#/.test(t)) { if (!validTarget(t)) issues.push(`${where}: internal link ${t} goes nowhere`); }
  else if (!https(t)) issues.push(`${where}: outside link ${t} is not https`); };
const usedTasks = new Set();
// Phase study guides: known order words, real links, and something to practise.
PORDER.forEach(p => PROGRAMS[p].phases.forEach((ph, i) => { const g = ph.guide; if (!g) return; const w = `program ${p} phase ${i + 1} guide`;
  if (!Array.isArray(g.rows) || !g.rows.length || !g.tip || !Array.isArray(g.practice) || !g.practice.length) issues.push(`${w}: needs rows, a tip and practice links`);
  (g.rows || []).forEach(r => { String(r[3] || "").split(";").filter(Boolean).forEach(x => { const [c, q] = x.split(":"); const n = SYL[c] ? SYL[c].levels.length : 0;
    if (!n || !q || q.split(",").some(z => { const [a, b] = z.split("-").map(Number); return !(a >= 1 && (b || a) >= a && (b || a) <= n); })) issues.push(`${w}: levels "${x}" are not valid`); });
    if (r.length !== 4 || !["first", "then", "side", "last", "skip", "opt", "alt"].includes(r[2])) issues.push(`${w}: bad row ${JSON.stringify(r)}`); checkLink(w, [r[0], r[1]]); });
  (g.practice || []).forEach(l => checkLink(w, l)); }));
PORDER.forEach(p => PROGRAMS[p].phases.forEach((ph, i) => {
  ph.tasks.forEach(t => { usedTasks.add(t); if (!(TASKLINKS[t] || []).length) issues.push(`program ${p} phase ${i + 1}: task "${t}" has no practice link`); });
  (ph.alt || []).forEach(g => g.forEach(c => { if (!ph.courses.includes(c)) issues.push(`program ${p} phase ${i + 1}: alternative ${c} is not in the phase`); }));
}));
Object.entries(TASKLINKS).forEach(([t, ls]) => { if (!usedTasks.has(t)) issues.push(`task link for "${t}" matches no task (text changed?)`); ls.forEach(l => checkLink(`task "${t}"`, l)); });
const secIds = new Set();
PRACTICE.sections.forEach(sct => { if (secIds.has(sct.id)) issues.push(`practice section ${sct.id} repeated`); secIds.add(sct.id);
  (sct.inside || []).forEach(l => checkLink(`practice ${sct.id}`, l)); (sct.outside || []).forEach(([n, u]) => checkLink(`practice ${sct.id}`, [n, u])); });
Object.entries(COURSE_PRACTICE).forEach(([k, ls]) => { if (!SYL[k]) issues.push(`practice sites for unknown course ${k}`); ls.forEach(([n, u]) => checkLink(`course ${k} practice`, [n, u])); });
// "See it step by step" links must point at a real topic and only at the free visual sites we credit (Algo Lab, VisuAlgo, Seeing Theory, ML Visualized, LLM Visualization, AI Atlas).
{ const real = new Set(); ORDER.forEach(k => SYL[k].levels.forEach(L => L.modules.forEach(m => m.topics.forEach(t => real.add(k + "::" + t.split("|")[0])))));
  Object.entries(VISUAL).forEach(([id, ls]) => { if (!real.has(id)) issues.push(`visual lesson link for unknown topic ${id}`);
    (ls || []).forEach(([n, u]) => {
      const own = /^learn\/([a-z0-9-]+)\/$/.exec(u);
      if (own) { // our own lesson: the page, its lesson file and the shared engine must exist
        ["index.html", "lesson-data.js"].forEach(f => { if (!fs.existsSync(path.join(root, "learn", own[1], f))) issues.push(`visual ${id}: our lesson file learn/${own[1]}/${f} is missing`); });
        return; }
      if (!/^https:\/\/(byte-sized-algorithms\.vercel\.app\/#\/[a-z0-9-]+|visualgo\.net\/en\/[a-z]+|seeing-theory\.brown\.edu\/[a-z-]+\/index\.html(#section[1-3])?|ml-visualized\.com\/chapter[1-4]\/[a-z_]+\.html|bbycroft\.net\/llm|aiatlas\.codefirsttech\.ai\/learn\/[a-z0-9-]+\/)$/.test(u)) issues.push(`visual lesson link ${id}: unexpected address ${u}`); checkLink(`visual ${id}`, [n, u]); }); }); }
// Practise-in-browser links: known topic, SQLBolt lesson or topic pages only.
if (!TRYIT) issues.push("TRYIT is missing (js/data/try-links.js)");
else Object.entries(TRYIT).forEach(([id, ls]) => { const [k, a] = id.split("::"); if (!SYL[k] || !SYL[k].levels.some(L => L.modules.some(m => m.topics.some(t => t.split("|")[0] === a)))) issues.push(`try link ${id}: no such topic`);
  ls.forEach(([n, u]) => { if (!/^https:\/\/sqlbolt\.com\/lesson\/[a-z0-9_]+$/.test(u)) issues.push(`try link ${id}: unexpected address ${u}`); checkLink(`try ${id}`, [n, u]); }); });
// Our own lessons: shared engine present; each lesson has English and Hindi steps of the same length and a back route that exists.
["lesson.js", "lesson.css"].forEach(f => { if (!fs.existsSync(path.join(root, "learn", f))) issues.push(`learn/${f} is missing`); });
if (fs.existsSync(path.join(root, "learn"))) fs.readdirSync(path.join(root, "learn"), { withFileTypes: true }).filter(d => d.isDirectory()).forEach(d => {
  const f = path.join(root, "learn", d.name, "lesson-data.js"); if (!fs.existsSync(f)) { issues.push(`learn/${d.name}: lesson-data.js missing`); return; }
  let Lx; try { Lx = require("./lesson-load.js")(d.name); } catch (e) { issues.push(`learn/${d.name}: lesson file has an error: ${e.message}`); return; }
  if (!Lx || Lx.id !== d.name) { issues.push(`learn/${d.name}: LESSON.id must be "${d.name}"`); return; }
  // English is required; Hindi is optional, but when present it must have the same steps.
  ["en", "hi"].forEach(l => { if ((l === "en" || Lx[l]) && (!Lx[l] || !Array.isArray(Lx[l].steps) || Lx[l].steps.length < 3)) issues.push(`learn/${d.name}: ${l} steps missing`); });
  if (!Lx.en || !Lx.en.title || !Lx.en.desc) issues.push(`learn/${d.name}: English title and desc are needed`);
  if (Lx.scenes && Lx.en && Lx.scenes.length !== Lx.en.steps.length) issues.push(`learn/${d.name}: ${Lx.scenes.length} scenes for ${Lx.en.steps.length} steps`);
  if (Lx.pics && Lx.en && Lx.pics.length !== Lx.en.steps.length) issues.push(`learn/${d.name}: ${Lx.pics.length} pictures for ${Lx.en.steps.length} steps`);
  if (!Lx.topics || !Object.keys(Lx.topics).length) issues.push(`learn/${d.name}: add "topics" so students can find the lesson`);
  else Object.entries(Lx.topics).forEach(([k, ts]) => ts.forEach(t => { if (!SYL[k] || !SYL[k].levels.some(L => L.modules.some(m => m.topics.some(x => x.split("|")[0] === t)))) issues.push(`learn/${d.name}: topic ${k} › ${t} does not exist`); }));
  if (!Lx.scenes && typeof Lx.mount !== "function") issues.push(`learn/${d.name}: needs scenes or its own picture code`);
  if (Lx.en && Lx.hi && Lx.en.steps.length !== Lx.hi.steps.length) issues.push(`learn/${d.name}: English and Hindi have a different number of steps`);
  const [ck, cl, cm] = String(Lx.course || "").split(":"); if (!SYL[ck] || (cl !== undefined && !(SYL[ck].levels[+cl] && SYL[ck].levels[+cl].modules[+(cm || 0)]))) issues.push(`learn/${d.name}: course route ${Lx.course} does not exist`);
  const hf = path.join(root, "learn", d.name, "index.html");
  if (!fs.existsSync(hf)) { issues.push(`learn/${d.name}/index.html is missing: run node tools/lessons.js`); return; }
  const html = fs.readFileSync(hf, "utf8");
  if (!/anim\.js/.test(html)) issues.push(`learn/${d.name}/index.html is old: run node tools/lessons.js`);
  if (!/script-src 'self'/.test(html) || /<script>/.test(html)) issues.push(`learn/${d.name}/index.html: keep the safety rule (no inline scripts)`);
  (Lx.en.steps.concat(Lx.hi ? Lx.hi.steps : [])).forEach((S, i) => { if (/<(script|iframe|img|a )|on\w+=/i.test(S.b + (S.note || ""))) issues.push(`learn/${d.name}: step ${i + 1} text may only use simple tags (p, b, code)`); });
});
// Practice and interview questions: every course has them, topics must exist, links go only to known practice sites.
const QHOSTS = /^(leetcode\.com|exercism\.org|hdlbits\.01xz\.net|learngitbranching\.js\.org|www\.saucedemo\.com|the-internet\.herokuapp\.com|overthewire\.org|portswigger\.net|datalemur\.com|restful-booker\.herokuapp\.com|jsonplaceholder\.typicode\.com|petstore\.swagger\.io)$/;
if (!QBANK || typeof QBANK !== "object") issues.push("questions: QBANK is missing (js/data/questions.js not loaded?)");
else {
  Object.keys(QBANK).forEach(k => { if (!SYL[k]) issues.push(`questions for unknown course ${k}`); });
  ORDER.forEach(k => { const c = QBANK[k]; if (!c) { issues.push(`course ${k}: no practice questions`); return; }
    const names = new Set(); SYL[k].levels.forEach(L => L.modules.forEach(m => m.topics.forEach(t => names.add(t.split("|")[0]))));
    if (!Array.isArray(c.full) || c.full.length < 15) issues.push(`course ${k}: fewer than 15 whole-course questions`);
    if (!Array.isArray(c.prog) || c.prog.length < 8) issues.push(`course ${k}: fewer than 8 interview programs`);
    if (!Array.isArray(c.tasks) || c.tasks.length < 8) issues.push(`course ${k}: fewer than 8 practical tasks`);
    { const n = q => (Array.isArray(q) ? q[0] : q).toLowerCase().replace(/[^a-z0-9]/g, ""), seenAll = new Map(); [["whole course", c.full || []], ["programs", c.prog || []], ["practical tasks", c.tasks || []]].forEach(([w, L]) => L.forEach(q => { const x = n(q); if (seenAll.has(x) && seenAll.get(x) !== w) issues.push(`course ${k}: same question in ${seenAll.get(x)} and ${w}`); seenAll.set(x, w); })); }
    const tp = c.topics || {}; Object.keys(tp).forEach(t => { if (!names.has(t)) issues.push(`course ${k}: questions for unknown topic "${t}"`); if (!Array.isArray(tp[t]) || tp[t].length < 2) issues.push(`course ${k} topic "${t}": fewer than 2 questions`); });
    names.forEach(t => { if (!tp[t]) issues.push(`course ${k}: topic "${t}" has no practice questions`); });
    const seen = new Set();
    [["whole course", c.full || []], ["programs", c.prog || []], ["practical tasks", c.tasks || []], ...Object.entries(tp)].forEach(([w, L]) => (L || []).forEach(q => {
      const [text, u] = Array.isArray(q) ? q : [q];
      if (typeof text !== "string" || text.trim().length < (Array.isArray(q) ? 3 : 8)) issues.push(`course ${k} ${w}: empty or too short question`);
      else if (/javascript:|data:text|vbscript:/i.test(text) || /<\/?(script|style|iframe|frame|object|embed|img|svg|math|a|link|meta|base|form|input|button|textarea|select|video|audio|source|body|html|head|div|span|p|br|b|i|u)(\s|>|\/)|\son[a-z]+\s*=/i.test(text)) issues.push(`course ${k} ${w}: HTML is not allowed in a question: ${text.slice(0, 60)}`);
      else { const key = w + "|" + text.toLowerCase(); if (seen.has(key)) issues.push(`course ${k} ${w}: repeated question "${text.slice(0, 50)}"`); seen.add(key); }
      if (Array.isArray(q)) { if (q.length !== 2 || !https(u)) issues.push(`course ${k} ${w}: question link ${u} is not https`);
        else { let h = ""; try { h = new URL(u).hostname } catch (e) {} if (!QHOSTS.test(h)) issues.push(`course ${k} ${w}: question link to unknown site ${h}`); } }
    }));
  });
}
// Where to apply: https links only, no HTML, each site once, every entry says who it suits.
if (!APPLY || !Array.isArray(APPLY.sections) || !APPLY.sections.length) issues.push("apply: APPLY is missing (js/data/apply.js not loaded?)");
else { const seenA = new Set();
  APPLY.sections.forEach(s => { if (!s.id || !s.title || !Array.isArray(s.items) || !s.items.length) issues.push(`apply: section ${s.id} is incomplete`);
    (s.items || []).forEach(it => { const [n, u, note, who] = it || [];
      if (!n || !note || !Array.isArray(who) || !who.length || who.some(w => !["all", "it", "core"].includes(w))) issues.push(`apply: "${n}" needs a name, a note and who it suits (all / it / core)`);
      if (!https(u)) issues.push(`apply: "${n}" link ${u} is not https`); else if (seenA.has(u)) issues.push(`apply: ${u} is listed twice`); seenA.add(u);
      [n, note].forEach(t => { if (/<|javascript:/i.test(t || "")) issues.push(`apply: HTML is not allowed in "${n}"`); }); }); });
  if (!Array.isArray(APPLY.tips) || APPLY.tips.length < 3) issues.push("apply: add at least 3 safety tips"); }
// Openings for the Get hired page (js/data/openings.js): checked, safe and well-formed.
const FIELD_KEYS = new Set((FIELDS || []).map(f => f[0]));
if (!FIELDS || FIELD_KEYS.size < 10) issues.push("fields: FIELDS is missing (js/data/fields.js not loaded?)");
const ids = new Set();
// The daily list is packed (see unpackFeed in js/data/fields.js): every row must turn back into a full opening.
if (FEED && !Array.isArray(FEED.items)) { if (!unpackFeed) issues.push("feed: unpackFeed is missing from js/data/fields.js");
  else { const rows = Array.isArray(FEED.rows) ? FEED.rows.length : -1; unpackFeed(FEED); if (rows < 0) issues.push("feed: rows are missing"); else if (FEED.items.length !== rows) issues.push(`feed: ${rows - FEED.items.length} rows could not be read`);
    if (FEED.companies !== new Set(FEED.items.map(o => o.company)).size) issues.push("feed: companies count does not match the rows"); } }
for (const [file, LIST, feed] of [["openings", OPENINGS, false], ["feed", FEED, true]]) {
if (!LIST || !Array.isArray(LIST.items)) { issues.push(`${file}: the list is missing (js/data/${file}.js not loaded?)`); continue; }
if (feed && LIST.updated && !/^\d{4}-\d{2}-\d{2} \d{2}:\d{2} UTC$/.test(LIST.updated)) issues.push("feed: updated must look like \"2026-11-30 00:31 UTC\"");
{ const day = /^\d{4}-\d{2}-\d{2}$/, okDay = s => day.test(s) && !isNaN(new Date(s + "T12:00:00"));
  const money = JOB_SAFETY.money, contact = JOB_SAFETY.contact;
  LIST.items.forEach((o, i) => { const w = `${file}: item ${i + 1}${o && o.id ? " (" + o.id + ")" : ""}`;
    if (!o || typeof o !== "object") return issues.push(w + " is not an object");
    if (!/^[a-z0-9-]{3,60}$/.test(o.id || "")) issues.push(w + ": id must be 3-60 lower-case letters, digits or -");
    if (ids.has(o.id)) issues.push(w + ": duplicate id"); ids.add(o.id);
    if (!["job", "intern", "free"].includes(o.type)) issues.push(w + ': type must be "job", "intern" or "free"');
    ["role", "company", "city", "exp"].forEach(f => { if (typeof o[f] !== "string" || !o[f].trim() || o[f].length > 120) issues.push(`${w}: ${f} is missing or too long`); });
    if (o.cities !== undefined && !(Array.isArray(o.cities) && o.cities.length <= 30 && o.cities.every(c => typeof c === "string" && /^[A-Za-z .()-]{2,30}$/.test(c)))) issues.push(w + ": cities must be a short list of city names");
    if (!(Number.isInteger(o.min) && o.min >= 0 && o.min <= 15) && !(feed && o.min === null)) issues.push(w + ": min must be the least years asked, 0 to 15");
    if (o.field !== undefined && !FIELD_KEYS.has(o.field)) issues.push(w + ": unknown field " + o.field);
    if (feed && (o.source !== "careers" || !o.field)) issues.push(w + ': daily openings need source "careers" and a field');
    if (o.posted && !okDay(o.posted)) issues.push(w + ": posted must be a date");
    if (o.pay !== undefined && typeof o.pay !== "string") issues.push(w + ": pay must be text");
    if (!Array.isArray(o.skills) || o.skills.length > 6 || o.skills.some(x => typeof x !== "string" || x.length > 30)) issues.push(w + ": skills must be a list of up to 6 short words");
    if (o.program && !PROGRAMS[o.program]) issues.push(w + ": unknown program " + o.program);
    if (!/^https:\/\/[^\s"'<>]{3,300}$/i.test(o.link || "")) issues.push(w + ": link must be an https address");
    if (!okDay(o.added)) issues.push(w + ': added must be a date like "2026-12-01"');
    if (o.closes && !okDay(o.closes)) issues.push(w + ': closes must be a date like "2026-12-31" or ""');
    if (o.closes && okDay(o.added) && o.closes < o.added) issues.push(w + ": closes before it was added");
    if (!["checked", "careers"].includes(o.source)) issues.push(w + ': source must be "checked" or "careers"');
    if (o.by !== undefined && o.by !== "" && !/^[A-Za-z0-9-]{1,39}$/.test(o.by)) issues.push(w + ": by must be a GitHub name");
    if (money.test([o.role, o.company, o.pay, (Array.isArray(o.skills) ? o.skills : [String(o.skills || "")]).join(" ")].join(" "))) issues.push(w + ": mentions a fee or deposit; never list openings that ask students for money");
    if (contact.test([o.role, o.company, o.city, o.pay].join(" "))) issues.push(w + ": looks like it has an email address or phone number"); }); } }
// 300-problem plan: every pattern in the plan has exactly that many problems, no repeats, valid slugs and difficulty.
const plan300 = (PRACTICE.sections.find(x => x.plan) || {}).plan || [], slugs = new Set();
plan300.forEach(([pat, n]) => { const L = DSA300[pat] || []; if (L.length !== n) issues.push(`300 plan: ${pat} has ${L.length} problems, plan says ${n}`);
  L.forEach(([slug, num, title, dif]) => { if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) issues.push(`300 plan: bad slug ${slug}`); if (slugs.has(slug)) issues.push(`300 plan: ${slug} repeated`); slugs.add(slug);
    if (!["Easy", "Medium", "Hard"].includes(dif) || !(num > 0) || !title) issues.push(`300 plan: ${slug} has missing details`); }); });
Object.keys(DSA300).forEach(p => { if (!plan300.some(x => x[0] === p)) issues.push(`300 plan: pattern ${p} is not in the plan table`); });
// Topic links point at real topics; DSA modules point at real problem patterns.
Object.entries(TOPICLINKS).forEach(([key, ls]) => { const [c, t] = key.split("::"); if (!SYL[c] || !SYL[c].levels.some(L => L.modules.some(m => m.topics.some(x => x.split("|")[0] === t)))) issues.push(`topic links for unknown topic ${key}`); ls.forEach(l => checkLink(`topic ${key}`, l)); });
Object.entries(DSA_MODPAT).forEach(([m, ps]) => { if (!SYL.dsa.levels.some(L => L.modules.some(x => x.name === m))) issues.push(`DSA practise links for unknown module ${m}`); ps.forEach(p => { if (!DSA300[p]) issues.push(`DSA module ${m}: unknown pattern ${p}`); }); });
const BRANCH_IDS = ["cse", "ece", "eee", "mech", "civil"];
PORDER.forEach(p => { const b = PROGRAMS[p].branch; if (!Array.isArray(b) || !b.length || b.some(x => !BRANCH_IDS.includes(x))) issues.push(`program ${p}: branch list missing or wrong`); });
// Every course belongs to known branches; every branch has a program and at least 3 courses of its own.
// Fields every course page needs (outcome and repos lists are optional: the page copes without them).
ORDER.forEach(k => { const S = SYL[k]; ["name", "short", "color", "perDay"].forEach(f => { if (typeof S[f] !== "string" || !S[f]) issues.push(`course ${k}: missing ${f}`); });
  if (!Array.isArray(S.levels) || !S.levels.length) issues.push(`course ${k}: no levels`); });
ORDER.forEach(k => { const b = SYL[k].branch; if (!Array.isArray(b) || !b.length || b.some(x => x !== "any" && !BRANCH_IDS.includes(x)) || (b.includes("any") && b.length > 1)) issues.push(`course ${k}: branch list missing or wrong`); });
BRANCH_IDS.forEach(id => { if (!PORDER.some(p => PROGRAMS[p].branch[0] === id)) issues.push(`branch ${id}: no program of its own`);
  const n = ORDER.filter(k => (SYL[k].branch || []).includes(id)).length; if (n < 3) issues.push(`branch ${id}: only ${n} courses of its own`); });
// Videos: valid https address, a title and a channel;
// no repeated module or topic names inside a course; every topic has "name|description".
const tkeys = new Set(), mkeys = new Set();
ORDER.forEach(k => { const mods = new Set(), tops = new Set(); SYL[k].levels.forEach(L => L.modules.forEach(m => {
  if (mods.has(m.name)) issues.push(`course ${k}: module "${m.name}" repeated`); mods.add(m.name); mkeys.add(k + "::" + m.name);
  m.topics.forEach(t => { const n = t.split("|")[0]; if (!t.includes("|")) issues.push(`course ${k}: topic "${n}" has no description`);
    if (tops.has(n)) issues.push(`course ${k}: topic "${n}" repeated`); tops.add(n); tkeys.add(k + "::" + n); }); })); });
const vcheck = (where, x) => { if (!x || !/^https:\/\/[^\s"<>]+$/.test(x.u || "")) issues.push(`${where}: video address missing or not https`); else if (!x.t || !x.ch) issues.push(`${where}: video needs a title and channel`); };
Object.entries(VIDEOS).forEach(([key, v]) => { ["en", "hi"].forEach(l => [].concat(v[l] || []).forEach(x => vcheck(`topic ${key} ${l}`, x))); });
Object.entries(MODV).forEach(([key, v]) => { ["en", "hi"].forEach(l => v[l] && vcheck(`module ${key} ${l}`, v[l])); });
// Safety for contributions: no HTML or script addresses anywhere in the data. Only course notes may use
// <strong>, <b>, <i>, <em>, <br> and plain https links. (The page escapes text, but this stops mistakes early.)
const NOTE_OK = /^(?:[^<]|<\/?(?:strong|b|i|em)>|<br\s*\/?>|<a href="https:\/\/[^"<>\s]+"(?: target="_blank" rel="noopener noreferrer")?>|<a href="#[a-z0-9:-]+">|<\/a>)*$/;
const walk = (v, where, key) => {
  if (typeof v === "string") {
    if (/javascript:|data:text|vbscript:/i.test(v)) issues.push(`${where}: script-like address in text`);
    else if (/<[a-zA-Z!\/?]/.test(v) && !(key === "note" && NOTE_OK.test(v.replace(/<<|<=|< /g, "")))) issues.push(`${where}: HTML is not allowed here: ${v.slice(0, 60)}`);
  } else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, `${where}.${k}`, Array.isArray(v) ? key : k);
};
Object.entries({ SYL, PROGRAMS, CAP, CERTS, PRACTICE, TASKLINKS, TOPICLINKS, COURSE_PRACTICE, VIDEOS, MODV, DSA300 }).forEach(([n, v]) => walk(v, n, n));
// The roadmap text files build for every course and program.
ORDER.forEach(k => { try { if (courseText(k).length < 200) issues.push(`course ${k}: roadmap text too short`); } catch (e) { issues.push(`course ${k}: roadmap text failed: ${e.message}`); } });
PORDER.forEach(p => { try { if (programText(p).length < 200) issues.push(`program ${p}: roadmap text too short`); } catch (e) { issues.push(`program ${p}: roadmap text failed: ${e.message}`); } });
// Study helpers (Download / Ask AI / Notes) must reach every topic and every full-course video, including videos
// added later by us or by the weekly link check. Every YouTube address must be a plain video or playlist link.
const YT_OK = /^https:\/\/(www\.youtube\.com\/(watch\?v=[\w-]{11}(&[\w=&.-]*)?|playlist\?list=[\w-]+|@[\w.-]+(\/[\w-]+)?|channel\/[\w-]+|c\/[\w-]+)|youtu\.be\/[\w-]{11})$/;
const ytCheck = (where, x) => { if (x && /youtube\.com|youtu\.be/.test(x.u || "") && !YT_OK.test(x.u)) issues.push(`${where}: YouTube address is not a plain video, playlist or channel link: ${x.u}`); };
Object.entries(VIDEOS).forEach(([id, v]) => ["en", "hi"].forEach(l => [].concat(v[l] || []).forEach(x => ytCheck(`video ${id} ${l}`, x))));
Object.entries(MODV).forEach(([id, v]) => ["en", "hi"].forEach(l => ytCheck(`module video ${id} ${l}`, v[l])));
for (const k of ORDER) SYL[k].levels.forEach(L => L.modules.forEach(m => {
  if (hasFull(k, m)) { const h = studyModActs(k, m); if ((h.match(/data-sm="/g) || []).length !== 3) issues.push(`${k} ${m.name}: full-course box is missing Download / Ask AI / Notes`);
    ["explain", "quiz", "practice", "interview", "doubt"].forEach(i => { const q = aiQuestion(k, modAbout(m), i, "Telugu", "x"); if (q.length > 1500 || !q.includes(m.name)) issues.push(`${k} ${m.name}: AI question for the module is too long or lost the module name`); }); }
  m.topics.forEach(t => { const a = t.split("|")[0], h = studyActs(k, a);
    if ((h.match(/data-st="(dl|ai|note)"/g) || []).length !== 3) issues.push(`${k} ${a}: topic is missing Download / Ask AI / Notes`);
    const q = aiQuestion(k, a, "explain", "Kannada", ""); if (q.length > 1500 || !q.includes(a)) issues.push(`${k} ${a}: AI question too long or lost the topic name`); });
}));
// Help videos: every guide needs its video and poster file, and the study script must load before app.js.
(GUIDES || []).forEach(g => ["mp4", "jpg"].forEach(e => { if (!fs.existsSync(path.join(root, "media", `guide-${g.id}.${e}`))) issues.push(`help guide ${g.id}: media/guide-${g.id}.${e} is missing`); }));
{ const L = fs.readFileSync(path.join(root, "js/SCRIPTS.txt"), "utf8").trim().split(/\s+/), a = L.indexOf("js/study.js"), b = L.indexOf("js/app.js");
  if (a < 0 || a > b) issues.push("js/SCRIPTS.txt must list js/study.js before js/app.js");
  L.forEach(f => { if (!fs.existsSync(path.join(root, f))) issues.push("js/SCRIPTS.txt lists " + f + ", which does not exist"); });
  [...new Set(order.filter(n => n !== "feed").map(n => "js/data/" + n + ".js"))].forEach(f => { if (!L.includes(f)) issues.push("js/SCRIPTS.txt is missing " + f + " (it is in ORDER.txt)"); });
  const site = path.join(root, "js/site.js"), want = "// Built by tools/bundle.js from js/SCRIPTS.txt. Do not edit: edit the files listed there.\n" + L.filter(f => fs.existsSync(path.join(root, f))).map(f => "/* ---- " + f + " ---- */\n" + fs.readFileSync(path.join(root, f), "utf8")).join("\n;\n") + "\n";
  if (!fs.existsSync(site) || fs.readFileSync(site, "utf8") !== want) issues.push("js/site.js does not match the scripts: run node tools/bundle.js");
  const ix = fs.readFileSync(path.join(root, "index.html"), "utf8"); if (!/<script src="js\/site\.js\?v=[0-9a-f]{10}"><\/script>/.test(ix)) issues.push("index.html must load js/site.js?v=… (run node tools/bundle.js)"); if (!/href="css\/styles\.css\?v=[0-9a-f]{10}"/.test(ix)) issues.push("index.html must load css/styles.css?v=… so browsers never mix new code with old styles (run node tools/bundle.js)"); }
{ const ix = fs.readFileSync(path.join(root, "index.html"), "utf8"), first = (ix.match(/<script src="([^"]+)"><\/script>/) || [])[1];
  if (first !== "js/boot.js") issues.push("index.html must load js/boot.js first (it shows a Reload message when a file fails on slow internet)");
  if (!ix.includes('id="boot"')) issues.push("index.html lost the loading message (#boot)"); }
if (!fs.existsSync(path.join(root, "sw.js"))) issues.push("sw.js (offline help) is missing");
if (!fs.existsSync(path.join(root, "watch", "index.html"))) issues.push("watch/index.html (WhatsApp share page) is missing");
// Path map: every box must open a real course level, and each language box set must be complete.
if (QAMAP) { const chk = (b, w) => { if (b.u) { if (!/^https:\/\//.test(b.u)) issues.push(`map ${w}: outside link must be https`); return; }
    const S = SYL[b.c]; if (!S) { issues.push(`map ${w}: unknown course ${b.c}`); return; } b.l.forEach(i => { if (!S.levels[i]) issues.push(`map ${w}: ${b.c} has no level ${i + 1}`); }); };
  QAMAP.trunk.forEach((b, i) => chk(b, "trunk " + i)); Object.entries(QAMAP.langs).forEach(([k, L]) => { if (L.prog && !PROGRAMS[L.prog]) issues.push(`map ${k}: unknown program ${L.prog}`); L.steps.forEach((b, i) => chk(b, k + " " + i)); });
  QAMAP.join.forEach((b, i) => { if (b.by) Object.keys(QAMAP.langs).forEach(k => b.by[k] ? chk(b.by[k], "join " + i + " " + k) : issues.push(`map join ${i}: no box for ${k}`)); else chk(b, "join " + i); }); }
// Official videos: each key must be a real module, each row complete, https only, and never a YouTube link (those go in the video slots).
if (OFFV) Object.entries(OFFV).forEach(([key, rows]) => { const [c, mn] = key.split("::");
  if (!SYL[c] || !SYL[c].levels.some(L => L.modules.some(m => m.name === mn))) issues.push(`official video for unknown module ${key}`);
  rows.forEach(r => { if (r.length !== 4 || r.some(x => !x)) issues.push(`official video row incomplete in ${key}`);
    if (!/^https:\/\//.test(r[1] || "")) issues.push(`official video must be https: ${r[1]}`);
    if (/youtube\.com|youtu\.be/.test(r[1] || "")) issues.push(`official video is a YouTube link (use the video slots): ${r[1]}`); }); });
// Program and course maps: every one must build, have stations, and link only to real pages.
if (fmProgModel && fmCourseModel) { const mapChk = (M, w) => { const st = M.sections.flatMap(x => x.boxes); if (!st.length) issues.push(`map ${w}: no stations`);
    st.forEach(b => { if (!validTarget(b.href)) issues.push(`map ${w}: station "${b.t}" links to ${b.href}`); (b.mods || []).forEach(m => { if (!validTarget(m.href)) issues.push(`map ${w}: module link ${m.href}`); }); });
    if (!validTarget(M.goal.href) || !validTarget(M.list)) issues.push(`map ${w}: goal or list link is not a real page`); };
  PORDER.forEach(p => { try { mapChk(fmProgModel(p), "program " + p); } catch (e) { issues.push(`map program ${p}: ${e.message}`); } });
  ORDER.forEach(c => { try { mapChk(fmCourseModel(c), "course " + c); } catch (e) { issues.push(`map course ${c}: ${e.message}`); } }); }
// Company practice (js/co/): data shapes, every generator many times, every coding problem, and the site's id list.
{ const vm = require("vm"), cx = { console, crypto: require("crypto").webcrypto, jget: () => ({}), jset: () => true, esc: x => String(x), QB: QBANK || {} }; vm.createContext(cx);
  try { vm.runInContext(["gen", "coding", "banks", "companies", "ui"].map(n => fs.readFileSync(path.join(__dirname, "../js/co/" + n + ".js"), "utf8")).join("\n;\n") + ";this.R={CG,CP,CB,COMPANIES,CompanyPrep};", cx); } catch (e) { issues.push("company practice: " + e.message); }
  const R = cx.R; if (R) { const { CG, CP, CB, COMPANIES, CompanyPrep } = R, TYPES = ["quant", "reason", "verbal", "tech", "pseudo", "sql", "coding", "essay", "speak", "sjt", "talk"];
    if (new Set(COMPANIES.map(c => c.id)).size !== COMPANIES.length) issues.push("company practice: two companies share an id");
    // files written by the weekly update (tools/co-update.js): every company must pass the same test the page uses
    const rd = f => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, "../data/" + f), "utf8")) } catch (e) { issues.push(`data/${f}: ${e.code === "ENOENT" ? "missing" : "not valid JSON"}`); return null } };
    const AC = rd("companies-auto.json"), AQ = rd("questions-auto.json");
    if (AC && !Array.isArray(AC)) issues.push("data/companies-auto.json must be a list");
    CompanyPrep._ladder().forEach(([r, ok]) => { if (!ok) issues.push(`salary path: ${r[0]} has no pay row ${r[1] + 1} in REC`); });
    (Array.isArray(AC) ? AC : []).map(CompanyPrep._fill).forEach((c, i) => { if (!CompanyPrep._ok(c)) issues.push(`data/companies-auto.json item ${i + 1} (${c && c.id}) does not have the right shape or repeats an id`); else COMPANIES.push(Object.assign({}, c, { auto: 1 })) });
    if (AQ) { CompanyPrep._merge(null, AQ); if (typeof AQ !== "object") issues.push("data/questions-auto.json must be an object");
      [["V", CB.V], ["T", CB.T]].forEach(([k, b]) => Object.entries(AQ[k] || {}).forEach(([cat, rows]) => { if (!b[cat]) issues.push(`data/questions-auto.json: unknown ${k} group "${cat}"`); (rows || []).forEach((r, j) => { if (!(Array.isArray(r) && r.length === 6 && new Set(r.slice(1, 5)).size === 4)) issues.push(`data/questions-auto.json ${k}/${cat} row ${j + 1}: needs question, 4 different options and why`) }) })); }
    Object.entries(CompanyPrep._gen).forEach(([k, g]) => g.rounds.forEach((r, i) => r.sections.forEach(x => { const it = CompanyPrep._build(x, { id: "gen" }); if (it.length !== x.n) issues.push(`general pattern ${k} round ${i + 1}: ${x.name} made ${it.length} of ${x.n}`) })));
    COMPANIES.forEach(c => { if (!/^[a-z0-9]+$/.test(c.id)) issues.push(`company ${c.id}: id must be small letters and digits`);
      // Companies added by the weekly update may lack a head office, full name, how-to-apply or careers link (Wikipedia
      // does not always have them); the page copes, so only our own 14 must have every field.
      if ((c.careers || !c.auto) && !/^https:\/\//.test(c.careers)) issues.push(`company ${c.id}: careers link must be https`);
      (c.auto ? ["name", "kind", "about"] : ["name", "full", "kind", "hq", "about", "how"]).forEach(k => { if (!c[k]) issues.push(`company ${c.id}: ${k} is missing`); });
      if (!c.rounds.length) issues.push(`company ${c.id}: no rounds`);
      if (!c.auto && !c.rec) issues.push(`company ${c.id}: recruiting facts (REC in js/co/companies.js) are missing`);
      if (c.rec && !CompanyPrep._okRec(c.rec)) issues.push(`company ${c.id}: recruiting facts have the wrong shape or are too long`);
      if (c.rec && !c.auto && !(c.rec.pay && c.rec.elig && c.rec.cal)) issues.push(`company ${c.id}: recruiting facts need pay, elig and cal`);
      if (!CompanyPrep._keys(c).length) issues.push(`company ${c.id}: no name to match openings with`);
      c.rounds.forEach((r, i) => { const w = `company ${c.id} round ${i + 1}`;
        if (!["section", "round"].includes(r.timer)) issues.push(`${w}: timer must be section or round`);
        if (r.timer === "round" && !(r.min > 0)) issues.push(`${w}: round timer needs min`);
        r.sections.forEach(s => { if (!TYPES.includes(s.t)) issues.push(`${w}: unknown section type ${s.t}`); if (!(s.n > 0)) issues.push(`${w}: ${s.name} needs n`);
          if (r.timer === "section" && !(s.min > 0)) issues.push(`${w}: ${s.name} needs min`);
          for (let k = 0; k < 25; k++) { let items; try { items = CompanyPrep._build(s, c); } catch (e) { issues.push(`${w}: ${s.name} failed: ${e.message}`); break; }
            if (items.length !== s.n) { issues.push(`${w}: ${s.name} made ${items.length} of ${s.n} questions`); break; } } }); }); });
    const okMcq = (x, w) => { if (!x) return issues.push(w + ": no question");
      if (x.k === "mcq" && (x.opts.length !== 4 || new Set(x.opts).size !== 4 || x.a < 0)) issues.push(`${w}: options must be 4 different ones with the right one among them: ${x.q.slice(0, 60)}`);
      if (/NaN|undefined|Infinity|\[object/.test(x.q + (x.code || "") + (x.why || "") + (x.opts || []).join() + (x.ans || ""))) issues.push(`${w}: broken text in ${x.q.slice(0, 60)}`); };
    [["quant", {}], ["quant", { hard: 1 }], ["quant", { fill: 1 }], ["reason", {}], ["pseudo", { style: "c" }], ["pseudo", { style: "pseudo" }], ["pseudo", { style: "c", fill: 1 }], ["techCalc", {}], ["sql", {}]].forEach(([g, o]) => { for (let i = 0; i < 400; i++) okMcq(CG[g](o), "generator " + g); });
    const rows = [...Object.entries(CB.V), ...Object.entries(CB.T), ["SJT", CB.SJT], ...CB.RC.map((p, i) => ["passage " + (i + 1), p[1]])];
    rows.forEach(([k, list]) => list.forEach((r, i) => { if (r.length !== 6 || r.some(x => !x) || new Set(r.slice(1, 5)).size !== 4) issues.push(`company bank ${k} row ${i + 1}: needs question, 4 different options and why`); }));
    CP.P.forEach(p => { if (!p.sampleOut) issues.push(`coding ${p.id}: sample has no output`); for (let i = 0; i < 50; i++) { const inp = p.gen(), o = p.solve(inp); if (!o || /NaN|undefined|Infinity/.test(o)) { issues.push(`coding ${p.id}: bad answer for a generated input`); break; } } }); } }
// Asked in real interviews (js/data/reported.js): every question sits in a real course and topic, has at least one
// source that is an https link, a known status, and is not a repeat of another reported question.
if (REPORTED) {
  const R = REPORTED, G = ["qa", "fresher", "core", "role"], seen = new Map(), used = new Set();
  const nz = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  Object.entries(R.src || {}).forEach(([id, x]) => { if (!Array.isArray(x) || typeof x[0] !== "string" || !/^https:\/\/[^\s"'<>]+$/.test(x[1] || "") || ![0, 1].includes(x[2])) issues.push(`reported source ${id}: needs [label, https link, 1 first-hand or 0 prep page]`); });
  (R.q || []).forEach((r, i) => { const w = `reported question ${i + 1} (${String(r.q || "").slice(0, 50)})`;
    if (typeof r.q !== "string" || r.q.length < 12 || r.q.length > 300) issues.push(`${w}: text must be 12 to 300 characters`);
    if (!SYL[r.c]) issues.push(`${w}: unknown course ${r.c}`);
    else if (r.t && !SYL[r.c].levels.some(L => L.modules.some(m => m.topics.some(t => String(t).split("|")[0] === r.t)))) issues.push(`${w}: topic "${r.t}" is not in ${r.c}`);
    if (!G.includes(r.g)) issues.push(`${w}: g must be one of ${G.join(", ")}`);
    if (!["v", "r"].includes(r.st)) issues.push(`${w}: st must be v (checked) or r (completed by us)`);
    if (!Array.isArray(r.s) || !r.s.length || r.s.some(id => !(R.src || {})[id])) issues.push(`${w}: every source id must be in REPORTED.src`);
    (r.s || []).forEach(id => used.add(id));
    if (!Array.isArray(r.yr) || r.yr.some(y => !Number.isInteger(y) || y < 2015 || y > 2030)) issues.push(`${w}: yr must be a list of years`);
    if (r.co && (!Array.isArray(r.co) || r.co.some(c => typeof c !== "string" || !c))) issues.push(`${w}: co must be a list of company names`);
    const key = r.c + "|" + nz(r.q); if (seen.has(key)) issues.push(`${w}: repeats question ${seen.get(key) + 1}`); else seen.set(key, i); });
  (R.pat || []).forEach((p, i) => { if (typeof p.co !== "string" || typeof p.t !== "string" || !Array.isArray(p.s) || p.s.some(id => !(R.src || {})[id])) issues.push(`reported pattern ${i + 1}: needs co, t and known source ids`); (p.s || []).forEach(id => used.add(id)); });
  Object.keys(R.src || {}).forEach(id => { if (!used.has(id)) issues.push(`reported source ${id} is not used by any question or pattern`); });
  console.log(`reported questions ${(R.q || []).length} | sources ${Object.keys(R.src || {}).length} | patterns ${(R.pat || []).length}`);
}
// The Practice page's company list must only name companies that have practice papers.
{ const ids = [...fs.readFileSync(path.join(__dirname, "..", "js/co/companies.js"), "utf8").matchAll(/\{id:"([a-z0-9]+)"/g)].map(m => m[1]);
  const pb = /const PB_CO=(\[[^;]*\]);/.exec(fs.readFileSync(path.join(__dirname, "..", "js/tools.js"), "utf8"));
  if (!pb) issues.push("tools.js: PB_CO list not found"); else JSON.parse(pb[1]).forEach(([id]) => { if (!ids.includes(id)) issues.push(`Practice page company ${id} has no practice papers in js/co/companies.js`); }); }
console.log("total topics", total, "| courses", ORDER.length, "| programs", PORDER.length);
// The hand-written counts in index.html (search description, no-JavaScript text) must match the real numbers.
// The app shows the two QA programs (Java and C#) as one card, so the visible program count is PORDER.length - 1.
{
  const H = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8"), wantP = PORDER.length - 1, wantC = ORDER.length;
  for (const m of H.matchAll(/(\d+) (?:free )?(?:job|career) programs/g)) if (+m[1] !== wantP) issues.push(`index.html says "${m[0]}" but there are ${wantP} job programs`);
  for (const m of H.matchAll(/(\d+) (?:A–Z )?courses/g)) if (+m[1] !== wantC) issues.push(`index.html says "${m[0]}" but there are ${wantC} courses`);
}
// Module addresses (#course:level:module) are shared in links and study plans, so an address must never start
// pointing to a different module. tools/module-order.json keeps every address ever used; new ones are added here.
{
  const F = path.join(__dirname, "module-order.json"), now = {};
  ORDER.forEach(k => SYL[k].levels.forEach((L, li) => L.modules.forEach((m, mi) => { now[`${k}:${li}:${mi}`] = m.name; })));
  let saved = {}; try { saved = JSON.parse(fs.readFileSync(F, "utf8")); } catch (e) { saved = {}; }
  const moved = Object.keys(saved).filter(a => now[a] !== saved[a]);
  moved.forEach(a => issues.push(`module address #${a} was "${saved[a]}" but is now "${now[a] || "gone"}": add new modules after the old ones (or load them later) so old links keep working`));
  const added = Object.keys(now).filter(a => !(a in saved));
  if (!moved.length && added.length) { added.forEach(a => { saved[a] = now[a]; }); fs.writeFileSync(F, JSON.stringify(saved, null, 0).replace(/","/g, '",\n"') + "\n"); console.log(`module-order.json: saved ${added.length} new module address(es)`); }
}
console.log(issues.length ? "ISSUES:\n" + issues.join("\n") : "No issues found.");
