// Picks small real tasks for new contributors and prints them as JSON: [{title, body}].
// Used by the "Good first issues" workflow (Actions tab → Run workflow), which opens them as GitHub issues
// labelled "good first issue" so beginners find them on GitHub. Titles that already exist are skipped there.
//   node tools/issues.js [how many, default 15]
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
const fake = () => new Proxy(function () {}, { get: (t, p) => p === Symbol.toPrimitive ? () => "" : p === "then" ? undefined : fake(), set: () => true, apply: () => fake() });
global.document = fake(); global.localStorage = { getItem: () => null, setItem() {} }; global.location = { hash: "" };
global.addEventListener = () => {}; global.matchMedia = () => ({ matches: false });
const order = fs.readFileSync(path.join(root, "js/data/ORDER.txt"), "utf8").trim().split(/\s+/);
let src = order.map(n => fs.readFileSync(path.join(root, "js/data", n + ".js"), "utf8")).join("\n");
src += "\n" + fs.readFileSync(path.join(root, "js/tools.js"), "utf8") + "\n" + fs.readFileSync(path.join(root, "js/study.js"), "utf8");
src += "\n" + fs.readFileSync(path.join(root, "js/app.js"), "utf8");
const { SYL, ownVids } = eval("(function(){" + src + ";return {SYL,ownVids};})()");
const want = Math.max(1, Math.min(100, +process.argv[2] || 15));
const SITE = "https://vamsipujitha-lab.github.io/skill-to-income/", REPO = "https://github.com/vamsipujitha-lab/skill-to-income";
// Most used courses first, so the first issues help the most students.
const FIRST = ["python", "sql", "dsa", "java", "web", "data", "testing", "c", "cpp", "github", "placement", "ai"];
const tasks = { en: [], hi: [] };
for (const k of [...FIRST.filter(k => SYL[k]), ...Object.keys(SYL).filter(k => !FIRST.includes(k))]) {
  SYL[k].levels.forEach((L, i) => L.modules.forEach((m, j) => m.topics.forEach(t => {
    const a = t.split("|")[0], v = ownVids(k, a, m.name);
    ["en", "hi"].forEach(l => { if (!v[l]) tasks[l].push({ k, a, l, page: `#${k}:${i}:${j}`, mod: m.name }); });
  })));
}
// Mix English and Hindi, one topic per course in turn, so issues cover many courses.
const out = [], used = new Set();
for (let round = 0; out.length < want && round < 50; round++) for (const l of ["hi", "en"]) {
  const seen = new Set();
  for (const x of tasks[l]) { if (out.length >= want) break; const id = x.k + x.a + x.l; if (used.has(id) || seen.has(x.k)) continue; seen.add(x.k); used.add(id);
    const lang = x.l === "en" ? "English" : "Hindi";
    out.push({ title: `Add a ${lang} video: ${SYL[x.k].name} › ${x.a}`.slice(0, 200),
      body: [`**Task:** find one good free YouTube video **spoken in ${lang}** for this topic and add it.`, "",
        `- Course: **${SYL[x.k].name}**, module *${x.mod}*`, `- Topic: **${x.a}**`, `- Page: ${SITE}${x.page}`, "",
        "**How (5 minutes, in your browser):** follow [FIRST-PR.md](" + REPO + "/blob/main/FIRST-PR.md) and add this one line to `js/data/community-videos.js`:", "",
        "```js", `  "${x.k}::${x.a}": {${x.l}:["VIDEO_ID","Video title","Channel","mm:ss"]},`, "```", "",
        "Rules: free, plays in India, teaches exactly this topic, no paid course or institute promotion.",
        "Comment *\"I'm working on this\"* so others pick a different one. Thank you for helping students! 🙏"].join("\n") });
  }
}
process.stdout.write(JSON.stringify(out, null, 1));
