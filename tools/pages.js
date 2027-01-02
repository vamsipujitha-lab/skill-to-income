// Makes one plain HTML page for every course and job program, so search engines can find them.
// The app (index.html) uses "#" addresses, which Google treats as one page; these pages give each
// course and program its own address, title and description, built from the same data files.
//   node tools/pages.js          write courses/, programs/ and sitemap.xml
//   node tools/pages.js --check  only check that the written pages match the data (used on GitHub)
// After changing any data file, run  node tools/pages.js  and commit the changed pages.
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
const SITE = "https://vamsipujitha-lab.github.io/skill-to-income/";

// Load the data and the app exactly like tools/check.js does (a do-nothing page stands in for the browser).
const fake = () => new Proxy(function () {}, { get: (t, p) => p === Symbol.toPrimitive ? () => "" : p === "then" ? undefined : fake(), set: () => true, apply: () => fake() });
global.document = fake(); global.localStorage = { getItem: () => null, setItem() {} }; global.location = { hash: "" };
global.addEventListener = () => {}; global.matchMedia = () => ({ matches: false });
const order = fs.readFileSync(path.join(root, "js/data/ORDER.txt"), "utf8").trim().split(/\s+/);
let src = order.map(n => fs.readFileSync(path.join(root, "js/data", n + ".js"), "utf8")).join("\n");
src += "\n" + fs.readFileSync(path.join(root, "js/tools.js"), "utf8") + "\n" + fs.readFileSync(path.join(root, "js/study.js"), "utf8") + "\n" + fs.readFileSync(path.join(root, "js/app.js"), "utf8");
const D = eval("(function(){" + src + ";return {SYL,MODV,VIDEOS,CAP,CERTS,PROGRAMS,PORDER,ORDER,GROUPS,QBANK}})()");
const { SYL, MODV, VIDEOS, CAP, CERTS, PROGRAMS, PORDER, ORDER, GROUPS, QBANK } = D;

// ---------- helpers ----------
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const https = u => /^https:\/\/[^\s"'<>]+$/.test(u || "");
const ext = (u, t) => https(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}</a>` : t;
const slugify = s => String(s).toLowerCase().replace(/\+\+/g, " plus plus ").replace(/#/g, " sharp ").replace(/\(.*?\)/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const clip = (s, n) => { s = String(s).replace(/\s+/g, " ").trim(); return s.length <= n ? s : s.slice(0, n - 1).replace(/[\s,;:.-]+\S*$/, "") + "…"; };
// Use the first wording that fits; never cut a title or description in the middle.
const fit = (n, ...c) => c.find(x => x.length <= n) || clip(c[c.length - 1], n);
const plain = s => String(s || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&");
const list = a => (a || []).filter(Boolean);
const vids = (v, l) => [].concat((v || {})[l] || []).filter(x => x && https(x.u));

// Fixed addresses: a page keeps its address even if a name is edited later (add the key here first).
const SLUG = { cad: "mechanical-cad-and-gdt", "job-sdet": "qa-automation-sdet" };
const cSlug = k => SLUG[k] || slugify(SYL[k].name);
const pSlug = p => SLUG["job-" + p] || slugify(PROGRAMS[p].name);
const seen = new Map();
for (const [k, s] of [...ORDER.map(k => [k, "courses/" + cSlug(k)]), ...PORDER.map(p => ["job-" + p, "programs/" + pSlug(p)])]) {
  if (!/^(courses|programs)\/[a-z0-9-]{3,80}$/.test(s)) throw new Error(`bad page address for ${k}: ${s}`);
  if (seen.has(s)) throw new Error(`two pages want the same address ${s}: ${seen.get(s)} and ${k}`);
  seen.set(s, k);
}
// Which programs use each course.
const usedBy = {};
PORDER.forEach(p => PROGRAMS[p].phases.forEach(ph => ph.courses.forEach(c => { (usedBy[c] = usedBy[c] || new Set()).add(p); })));
const topicCount = k => SYL[k].levels.reduce((a, L) => a + L.modules.reduce((b, m) => b + m.topics.length, 0), 0);

// ---------- page frame ----------
const ICON = `<svg class="roundel" viewBox="0 0 32 32" aria-hidden="true" width="30" height="30"><circle cx="16" cy="16" r="11.5" fill="none" stroke="#F2B21B" stroke-width="5"/><rect x="1" y="12.5" width="30" height="7" rx="1.5" fill="#fff"/></svg>`;
function page({ rel, url, title, desc, h1, sub, crumbs, body, ld, cta }) {
  const up = rel; // "../../" for a course or program page, "../" for a list page
  const crumbLd = { "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + u })) };
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": [...ld, crumbLd] }).replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow">
<meta name="author" content="Vamsi Pujitha">
<link rel="canonical" href="${esc(SITE + url)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Skill to Income Academy">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(SITE + url)}">
<meta property="og:image" content="${SITE}og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Skill to Income Academy: Pick a job. Follow the line.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}og-image.png">
<meta name="theme-color" content="#0F1F3D">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="icon" href="${up}icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
<link rel="stylesheet" href="${up}css/fonts.css">
<link rel="stylesheet" href="${up}css/pages.css">
<script type="application/ld+json">${json}</script>
<script src="${up}js/protect.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="bar"><div class="in">
 <a class="logo" href="${up}">${ICON}<span><b>Skill to Income Academy</b><small>by Vamsi Pujitha</small></span></a>
 <nav aria-label="Main"><a href="${up}programs/">Job programs</a><a href="${up}courses/">Courses</a><a class="app" href="${up}${esc(cta[0])}">Open the app</a></nav>
</div></header>
<main id="main" class="in">
<nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs.map(([n, u], i) => i === crumbs.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${up}${u}">${esc(n)}</a></li>`).join("")}</ol></nav>
<h1>${esc(h1)}</h1>
${sub ? `<p class="sub">${sub}</p>` : ""}
<p class="go"><a class="btn" href="${up}${esc(cta[0])}">${esc(cta[1])}</a><span>Free, no login. Tick topics as you finish them; your progress stays on your device.</span></p>
${body}
</main>
<footer class="in"><p><b>Skill to Income Academy</b> by Vamsi Pujitha. Free roadmaps for every engineering branch.
<a href="${up}">Open the app</a> · <a href="${up}programs/">All job programs</a> · <a href="${up}courses/">All courses</a></p>
<p>Every video and course we link is free and belongs to its creator; we are not linked to any channel or institute. Roadmap text: CC BY 4.0. Website code: MIT licence.</p></footer>
</body>
</html>
`;
}
const ORG = { "@type": "Organization", name: "Skill to Income Academy", url: SITE };

// ---------- one course ----------
function coursePage(k) {
  const S = SYL[k], url = `courses/${cSlug(k)}/`, n = topicCount(k), qb = QBANK[k] || {};
  const progs = PORDER.filter(p => usedBy[k] && usedBy[k].has(p));
  const vline = (v, lang) => vids(v, lang).map(x => `<li><span class="lang">${lang === "en" ? "English" : "Hindi"}</span> ${ext(x.u, esc(x.t))}${x.ch ? ` <span class="ch">${esc(x.ch)}${x.len ? `, ${esc(x.len)}` : ""}</span>` : ""}</li>`).join("");
  const levels = S.levels.map((L, li) => `<section class="level"><h2><span class="no">Level ${li + 1}</span> ${esc(L.name)}</h2>
<p class="meta">${esc(L.days || "")}${L.goal ? `. ${esc(L.goal)}` : ""}</p>
${L.modules.map(m => { const mv = MODV[k + "::" + m.name] || {};
  return `<div class="mod"><h3>${esc(m.name)}</h3>${m.course && https(m.course[1]) ? `<p class="free">Free course: ${ext(m.course[1], esc(m.course[0]))}</p>` : ""}
${(mv.en || mv.hi) ? `<ul class="vids">${vline(mv, "en")}${vline(mv, "hi")}</ul>` : ""}
<ol class="topics">${m.topics.map(t => { const [nm, ds] = t.split("|"); const v = VIDEOS[k + "::" + nm];
   return `<li><b>${esc(nm)}</b>${ds ? `: ${esc(ds)}` : ""}${v && (vids(v, "en").length || vids(v, "hi").length) ? `<ul class="vids">${vline(v, "en")}${vline(v, "hi")}</ul>` : ""}</li>`; }).join("")}</ol></div>`; }).join("")}
</section>`).join("\n");
  const caps = list(CAP[k]).map(c => `<li><b>${esc(c.t)}</b> <span class="tag">${esc(c.lv)}</span><br>${esc(c.b)}${c.r && https(c.r[1]) ? `<br>Start from: ${ext(c.r[1], esc(c.r[0]))}` : ""}</li>`).join("");
  const certs = list(CERTS[k]).map(c => `<li>${ext(c.link, `<b>${esc(c.name)}</b>`)}, ${esc(c.by)}. ${esc(c.f)}.</li>`).join("");
  const qs = list(qb.full).slice(0, 25).map(q => `<li>${esc(Array.isArray(q) ? q[0] : q)}</li>`).join("");
  const desc = fit(160, `Free ${S.name} roadmap: ${S.days} days, ${n} topics, with English and Hindi videos, projects, certificates and interview questions.`,
    `Free ${S.name} roadmap: ${S.days} days, ${n} topics, English and Hindi videos, projects and interview questions.`, `Free ${S.name} roadmap with English and Hindi videos and projects.`);
  const body = `<ul class="facts"><li><b>${S.days}</b> days</li><li><b>${esc(S.perDay)}</b> a day</li><li><b>${S.levels.length}</b> levels</li><li><b>${n}</b> topics</li></ul>
${S.forWho ? `<p><b>Who it is for:</b> ${esc(plain(S.forWho))}</p>` : ""}
${list(S.outcome).length ? `<h2>What you will be able to do</h2><ul>${list(S.outcome).map(o => `<li>${esc(o)}</li>`).join("")}</ul>` : ""}
${progs.length ? `<p><b>Part of these job programs:</b> ${progs.map(p => `<a href="../../programs/${pSlug(p)}/">${esc(PROGRAMS[p].name)}</a>`).join(", ")}</p>` : ""}
<h2>The roadmap</h2>
${levels}
${caps ? `<h2>Projects to build</h2><ul class="cards">${caps}</ul>` : ""}
${certs ? `<h2>Certificates</h2><ul>${certs}</ul>` : ""}
${qs ? `<h2>Interview questions to practise</h2><ol class="qs">${qs}</ol><p>More questions for every topic are in the app.</p>` : ""}
${list(S.next).length ? `<h2>After this course</h2><ul>${list(S.next).map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}`;
  const ld = [{ "@type": "Course", name: S.name, description: desc, url: SITE + url, provider: ORG, isAccessibleForFree: true, inLanguage: ["en", "hi"],
    timeRequired: `P${S.days}D`, educationalLevel: "Beginner to advanced", teaches: list(S.outcome),
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: `${plain(S.perDay)} a day for ${S.days} days` },
    offers: { "@type": "Offer", price: 0, priceCurrency: "INR", category: "Free" } }];
  return { url, html: page({ rel: "../../", url, title: fit(65, `${S.name}: free roadmap with English and Hindi videos`, `${S.name}: free roadmap with Hindi videos`, `${S.name}: free roadmap`), desc, h1: `${S.name}: free roadmap`,
    sub: `${esc(S.days)} days at ${esc(S.perDay)} a day, from basics to job-ready, with free English and Hindi videos.`,
    crumbs: [["Home", ""], ["Courses", "courses/"], [S.name, url]], body, ld, cta: ["#" + k, "Start this roadmap in the app"] }) };
}

// ---------- one job program ----------
function programPage(p) {
  const P = PROGRAMS[p], url = `programs/${pSlug(p)}/`;
  const range = (c, r) => { if (!r) return ""; const rs = Array.isArray(r[0]) ? r : [r]; return " (" + rs.map(([a, b]) => a === b ? `level ${a}` : `levels ${a}–${b}`).join(", ") + ")"; };
  const phases = P.phases.map((ph, i) => `<section class="level"><h2><span class="no">Stage ${i + 1}</span> ${esc(ph.name)}</h2>
<p class="meta">2-year plan: ${esc(ph.two)}. 1-year fast track: ${esc(ph.one)}.</p>
<p><b>Courses:</b> ${ph.courses.filter(c => SYL[c]).map(c => `<a href="../../courses/${cSlug(c)}/">${esc(SYL[c].name)}</a>${esc(range(c, (ph.parts || {})[c]))}`).join(", ")}</p>
${list(ph.tasks).length ? `<p><b>Practise:</b></p><ul>${list(ph.tasks).map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
${ph.milestone ? `<p class="mile"><b>By the end:</b> ${esc(ph.milestone)}</p>` : ""}</section>`).join("\n");
  const desc = fit(160, `Free ${P.name} roadmap for engineering students: a 1 or 2 year plan in ${P.phases.length} stages, from first course to interviews, with English and Hindi videos.`,
    `Free ${P.name} roadmap: a 1 or 2 year plan in ${P.phases.length} stages, with English and Hindi videos.`, `Free ${P.name} roadmap with English and Hindi videos.`);
  const body = `<p><b>The job:</b> ${esc(P.role)}</p>
${P.forWho ? `<p><b>Who it is for:</b> ${esc(P.forWho)}</p>` : ""}
${P.hires ? `<p><b>Who hires:</b> ${esc(P.hires)}</p>` : ""}
<h2>The plan, stage by stage</h2>
${phases}
${list(P.interview).length ? `<h2>Interview rounds</h2><ol>${list(P.interview).map(x => `<li>${esc(x)}</li>`).join("")}</ol>` : ""}`;
  const ld = [{ "@type": "EducationalOccupationalProgram", name: P.name, description: desc, url: SITE + url, provider: ORG, timeToComplete: "P2Y", educationalProgramMode: "online",
    occupationalCategory: P.name, offers: { "@type": "Offer", price: 0, priceCurrency: "INR", category: "Free" } }];
  return { url, html: page({ rel: "../../", url, title: fit(65, `${P.name} roadmap: free 1–2 year plan with Hindi videos`, `${P.name}: free job roadmap`, `${P.name} roadmap`), desc, h1: `${P.name}: free job roadmap`,
    sub: `A step-by-step plan from your first course to interviews, as a 2-year plan from 1st or 2nd year, or a 1-year fast track.`,
    crumbs: [["Home", ""], ["Job programs", "programs/"], [P.name, url]], body, ld, cta: ["#job-" + p, "Open this plan in the app"] }) };
}

// ---------- list pages ----------
function programsIndex() {
  const url = "programs/";
  const body = `<ul class="rows">${PORDER.map(p => { const P = PROGRAMS[p]; return `<li><a href="${pSlug(p)}/"><b>${esc(P.name)}</b><span>${esc(P.role)}</span></a></li>`; }).join("")}</ul>`;
  return { url, html: page({ rel: "../", url, title: "Free job roadmaps for engineering students | Skill to Income Academy", desc: clip(`${PORDER.length - 1} free job programs (QA Automation in Java or C#) for CSE, ECE, EEE, Mechanical and Civil students: 1–2 year plans from first course to interviews, with English and Hindi videos.`, 158),
    h1: "Job programs", sub: "Each program is a 1 or 2 year plan that joins the right courses in the right order, ending at the job.", crumbs: [["Home", ""], ["Job programs", url]], body,
    ld: [{ "@type": "ItemList", itemListElement: PORDER.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: SITE + "programs/" + pSlug(p) + "/", name: PROGRAMS[p].name })) }], cta: ["#programs", "Open job programs in the app"] }) };
}
function coursesIndex() {
  const url = "courses/";
  const groups = [...GROUPS, "More"].map(g => [g, ORDER.filter(k => (g === "More" ? !GROUPS.includes(SYL[k].group) : SYL[k].group === g))]).filter(([, ks]) => ks.length);
  const body = groups.map(([g, ks]) => `<h2>${esc(g)}</h2><ul class="rows">${ks.map(k => `<li><a href="${cSlug(k)}/"><b>${esc(SYL[k].name)}</b><span>${SYL[k].days} days, ${esc(SYL[k].perDay)} a day, ${topicCount(k)} topics</span></a></li>`).join("")}</ul>`).join("");
  return { url, html: page({ rel: "../", url, title: "Free courses with English and Hindi videos | Skill to Income Academy", desc: `${ORDER.length} free A to Z courses for engineering students: programming, data, AI, testing, cloud and core branches, with English and Hindi videos.`,
    h1: "Courses", sub: `${ORDER.length} free A to Z courses. Each has a roadmap with free videos, projects and practice questions.`, crumbs: [["Home", ""], ["Courses", url]], body,
    ld: [{ "@type": "ItemList", itemListElement: ORDER.map((k, i) => ({ "@type": "ListItem", position: i + 1, url: SITE + "courses/" + cSlug(k) + "/", name: SYL[k].name })) }], cta: ["#courses", "Open courses in the app"] }) };
}

// ---------- write or check ----------
const pages = [programsIndex(), coursesIndex(), ...PORDER.map(programPage), ...ORDER.map(coursePage)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["", "learn/", "watch/", "lab/", "lab/widgets/", "lab/shop/", "lab/challenges/", ...(fs.existsSync(path.join(root, "learn")) ? fs.readdirSync(path.join(root, "learn"), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => "learn/" + d.name + "/") : []), ...pages.map(p => p.url)].map(u => `<url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`;
const files = new Map([...pages.map(p => [p.url + "index.html", p.html]), ["sitemap.xml", sitemap]]);
const check = process.argv.includes("--check");
const stale = [];
for (const [rel, html] of files) {
  const f = path.join(root, rel);
  const cur = fs.existsSync(f) ? fs.readFileSync(f, "utf8") : null;
  if (cur === html) continue;
  if (check) stale.push(rel); else { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); }
}
// Pages left over from a renamed or removed course/program.
for (const dir of ["courses", "programs"]) {
  const d = path.join(root, dir); if (!fs.existsSync(d)) continue;
  for (const s of fs.readdirSync(d)) {
    const rel = `${dir}/${s}/index.html`;
    if (fs.statSync(path.join(d, s)).isDirectory() && !files.has(rel)) {
      if (check) stale.push(rel + " (no longer used)"); else fs.rmSync(path.join(d, s), { recursive: true });
    }
  }
}
if (check) {
  if (stale.length) { console.log(`Pages are out of date (${stale.length}). Run:  node tools/pages.js  and commit the result.\n` + stale.slice(0, 20).join("\n")); process.exit(1); }
  console.log(`Pages are up to date (${pages.length} pages + sitemap).`);
} else console.log(`Wrote ${pages.length} pages + sitemap.xml (${files.size} files).`);
