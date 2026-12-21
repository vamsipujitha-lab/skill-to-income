// Builds learn/<name>/index.html for each of our own lessons from its lesson-data.js (title and description),
// so every lesson page has the same safety rules, fonts and layout. Run: node tools/lessons.js
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), dir = path.join(root, "learn"), SITE = "https://vamsipujitha-lab.github.io/skill-to-income/";
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const list = [];
// Course names and groups for the lesson library page (learn/index.html), loaded the same way as tools/pages.js.
const CG = (() => { const fake = () => new Proxy(function () {}, { get: (t, p) => p === Symbol.toPrimitive ? () => "" : p === "then" ? undefined : fake(), set: () => true, apply: () => fake() });
  const g = { document: fake(), localStorage: { getItem: () => null, setItem() {} }, location: { hash: "" }, addEventListener() {}, matchMedia: () => ({ matches: false }) };
  const order = fs.readFileSync(path.join(root, "js/data/ORDER.txt"), "utf8").trim().split(/\s+/);
  const src = order.map(n => fs.readFileSync(path.join(root, "js/data", n + ".js"), "utf8")).join("\n");
  const app = fs.readFileSync(path.join(root, "js/app.js"), "utf8"), gm = app.match(/const GROUPS=(\[[^\]]*\]);/);
  return { SYL: new Function(...Object.keys(g), src + ";return SYL")(...Object.values(g)), GROUPS: JSON.parse(gm[1]) }; })();
// Goals, takeaways and level for each lesson (written by us): tools/lesson-meta.js
const META = require("./lesson-meta.js");
const plain = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const missingMeta = [];
fs.readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory()).forEach(d => {
  const L = require("./lesson-load.js")(d.name), T = L.en, url = SITE + "learn/" + d.name + "/";
  const M = META[d.name]; if (!M) missingMeta.push(d.name);
  const words = T.steps.reduce((a, st) => a + plain(st.h + " " + st.b + " " + (st.note || "")).split(" ").length, 0);
  const mins = Math.max(3, Math.round(words / 130 + T.steps.length * 0.4));
  const lvl = M ? M.lv : "beginner";
  const intro = M ? `<section class="panel intro" aria-label="About this lesson"><p class="meta">${esc(lvl)} · about ${mins} min · ${T.steps.length} animated steps · ▶ Listen reads it aloud</p><h2>In this lesson you will</h2><ul>${M.goals.map(g => "<li>" + esc(g) + "</li>").join("")}</ul></section>` : "";
  // The whole lesson as text (for reading, search engines and screen readers). Step text is written by us and may hold <b>, <code>, <p>.
  const read = `<section class="panel readall"><details><summary>Read the whole lesson as text</summary><ol>${T.steps.map(st => "<li><h3>" + esc(st.h) + "</h3>" + (st.v ? "<p>" + esc(st.v) + "</p>" : "") + st.b + (st.note ? '<p class="note">' + st.note + "</p>" : "") + "</li>").join("")}</ol></details>${M ? '<h2>Key takeaways</h2><ul id="takeaways">' + M.take.map(t => "<li>" + esc(t) + "</li>").join("") + "</ul>" : ""}${M && M.see ? '<p class="see">Also free: <a href="' + esc(M.see[1]) + '" rel="noopener" target="_blank">' + esc(M.see[0]) + "</a></p>" : ""}</section>`;
  list.push({ mins, lvl, ck: String(L.course || "").split(":")[0], id: d.name, topics: L.topics, title: T.title, hi: L.hi ? L.hi.title : "", desc: T.desc, steps: T.steps.length });
  fs.writeFileSync(path.join(dir, d.name, "index.html"), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(T.title)} | Skill to Income Academy</title>
<meta name="description" content="${esc(T.desc)}">
<meta name="robots" content="index, follow">
<meta name="author" content="Vamsi Pujitha">
<meta name="theme-color" content="#0F1F3D">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Skill to Income Academy">
<meta property="og:title" content="${esc(T.title)}: a free visual lesson${L.hi ? " (English and Hindi)" : ""}">
<meta property="og:description" content="${esc(T.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}og-image.png">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="icon" href="../../icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../../css/fonts.css">
<link rel="stylesheet" href="../lesson.css">
</head>
<body>
<header class="top"><div class="topin">
 <a class="home" id="homel" href="../../"><svg viewBox="0 0 32 32" aria-hidden="true" width="26" height="26"><circle cx="16" cy="16" r="11.5" fill="none" stroke="#F2B21B" stroke-width="5"/><rect x="1" y="12.5" width="30" height="7" rx="1.5" fill="#fff"/></svg><span id="homet">Skill to Income Academy</span></a>
 <div class="crumb" id="crumb">${esc(T.crumb)}</div>
 <h1 id="ttl">${esc(T.title)}</h1>
 <div class="lang" role="group" aria-label="Lesson language"><button type="button" id="len" aria-pressed="true">English</button><button type="button" id="lhi" aria-pressed="false" lang="hi">हिन्दी</button></div>
</div></header>
<main class="wrap">
 ${intro}
 <section class="panel" id="fig" aria-label="Picture"></section>
 <div class="side">
  <section class="panel card" aria-live="polite"><span class="stepno" id="sno"></span> <span class="tag" id="tag"></span><button type="button" id="spd" class="spd" hidden>Voice speed 1×</button><button type="button" id="tsz" class="spd" hidden aria-label="Text size">A</button><h2 id="sh"></h2><div id="sb"></div><div class="dots" id="dots" role="group" aria-label="Steps"></div></section>
  <section class="panel"><p class="codeh" id="codeh">${esc(T.codeh)}</p><pre id="code" tabindex="0" aria-labelledby="codeh"></pre></section>
 </div>
 ${read}
 <noscript><p>Please turn on JavaScript to see the animation. The whole lesson is above as text.</p></noscript>
</main>
<nav class="bar" aria-label="Lesson steps"><div class="barin"><button type="button" id="back">← Back</button><button type="button" id="say" class="say-btn" aria-pressed="false">▶ Listen</button><button type="button" class="next" id="next">Next</button></div></nav>
<script src="../draw.js"></script>
<script src="../anim.js"></script>
<script src="lesson-data.js"></script>
<script src="../lesson.js"></script>
</body>
</html>
`);
});
// The lesson library: every lesson on one page, grouped like the courses, with search (learn/library.js).
{
  const { SYL, GROUPS } = CG, grp = l => (SYL[l.ck] && SYL[l.ck].group) || "More";
  const groups = [...GROUPS, "More"].map(g => [g, list.filter(l => grp(l) === g)]).filter(x => x[1].length);
  const card = l => `<a class="lcard" href="${l.id}/" data-id="${l.id}"><b>${esc(l.title)}</b><small>${esc(l.lvl)} · ${l.mins} min · ${l.steps} steps${l.hi ? " · English + हिन्दी" : ""}${SYL[l.ck] ? " · " + esc(SYL[l.ck].short || SYL[l.ck].name) : ""}</small><span class="lst" aria-hidden="true"></span></a>`;
  const url = SITE + "learn/";
  fs.writeFileSync(path.join(dir, "index.html"), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Animated lessons with voice | Skill to Income Academy</title>
<meta name="description" content="${list.length} free animated lessons with a Listen button: DSA, C, system design, testing, AI testing, Git, DevOps and data. Each one step by step, with goals and key takeaways.">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#0F1F3D">
<link rel="canonical" href="${url}">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'">
<link rel="icon" href="../icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../css/fonts.css">
<link rel="stylesheet" href="lesson.css">
</head>
<body class="lib">
<header class="top"><div class="topin">
 <a class="home" href="../"><svg viewBox="0 0 32 32" aria-hidden="true" width="26" height="26"><circle cx="16" cy="16" r="11.5" fill="none" stroke="#F2B21B" stroke-width="5"/><rect x="1" y="12.5" width="30" height="7" rx="1.5" fill="#fff"/></svg><span>Skill to Income Academy</span></a>
 <h1>Animated lessons with voice</h1>
 <p class="libsub">${list.length} short lessons. Press ▶ Listen in any lesson and it reads each step aloud while the picture moves. Free, no login.</p>
</div></header>
<main class="libwrap">
 <div id="cont" hidden></div>
 <label class="libfind"><span class="vh">Find a lesson</span><input type="search" id="lq" placeholder="Find a lesson, for example caching or pointers" autocomplete="off" maxlength="60"></label>
 <p id="lnone" hidden>No lesson matches. Try a shorter word.</p>
 ${groups.map(([g, ls]) => `<section class="lgroup"><h2>${esc(g)} <span>${ls.length}</span></h2><div class="lgrid">${ls.map(card).join("")}</div></section>`).join("\n ")}
</main>
<script src="library.js"></script>
</body>
</html>
`);
}
// Keep the lesson count on the home page right.
{ const ap = path.join(root, "js", "app.js"), a = fs.readFileSync(ap, "utf8"), b = a.replace(/const LESSONS_N=\d+/, "const LESSONS_N=" + list.length); if (a !== b) fs.writeFileSync(ap, b); }
// Link each lesson from its topics: rewrite the generated block in js/data/visual-links.js
const vl = path.join(root, "js", "data", "visual-links.js"), src = fs.readFileSync(vl, "utf8");
const A = "// BEGIN lessons (written by tools/lessons.js from each lesson's \"topics\"; do not edit by hand)\n", B = "// END lessons";
const i = src.indexOf(A), j = src.indexOf(B);
if (i < 0 || j < i) throw new Error("visual-links.js: generated block markers are missing");
const block = list.filter(l => l.topics).map(l => `own(${JSON.stringify(l.id)},${JSON.stringify(l.topics)});`).join("\n");
fs.writeFileSync(vl, src.slice(0, i + A.length) + block + "\n" + src.slice(j));
if (missingMeta.length) console.warn("lessons without goals/takeaways in tools/lesson-meta.js:", missingMeta.join(", "));
console.log("lesson pages:", list.length, "| linked topics:", list.reduce((a, l) => a + Object.values(l.topics || {}).flat().length, 0));
