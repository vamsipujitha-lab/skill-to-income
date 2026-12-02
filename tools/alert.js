// Weekly link check alert: turns status/link-report.json into a short GitHub issue text.
//   node tools/alert.js [site folder]   -> prints the issue text and exits 0 when something needs attention,
//                                          prints "nothing" and exits 3 when every link works.
// The workflow opens (or updates) one issue labelled "link-check", and closes it when all links work again.
// GitHub emails the repository owner about new issues and comments.
const fs = require("fs"), path = require("path");
const site = path.resolve(process.argv[2] || path.join(__dirname, ".."));
let r;
try { r = JSON.parse(fs.readFileSync(path.join(site, "status", "link-report.json"), "utf8")); }
catch (e) { console.log("No link report found."); process.exit(3); }
const clean = (s) => String(s == null ? "" : s).replace(/[\r\n|<>`]/g, " ").replace(/\s+/g, " ").trim().slice(0, 160);
const where = (w) => (Array.isArray(w) ? w : []).slice(0, 2).map(clean).join("; ") + ((w || []).length > 2 ? ` (+${w.length - 2} more)` : "");
const broken = Object.entries(r.broken || {});
const replaced = Array.isArray(r.replacedNow) ? r.replacedNow : [];
const noRepl = Array.isArray(r.noReplacement) ? r.noReplacement : [];
if (!broken.length && !replaced.length && !r.suspicious) { console.log("nothing"); process.exit(3); }

const o = [];
o.push(`**Weekly link check, ${clean(r.checkedIST)}:** ${r.total} links checked, **${broken.length} not working**` +
  `${replaced.length ? `, ${replaced.length} removed video${replaced.length > 1 ? "s" : ""} replaced automatically` : ""}.`, "");
if (r.suspicious) o.push("⚠️ This run looked wrong (too many links failed at once, often a network problem), so the site kept last week's list. Run the check again from the Actions tab.", "");
if (broken.length) {
  o.push("### Not working", "", "| Link | Problem | Where on the site | Since |", "|---|---|---|---|");
  broken.slice(0, 60).forEach(([u, b]) => o.push(`| [${clean(b.label) || "link"}](${encodeURI(u).replace(/[()]/g, (c) => "%" + c.charCodeAt(0).toString(16))}) | ${clean(b.detail)} | ${where(b.where)} | ${clean(b.since)} |`));
  if (broken.length > 60) o.push(`| … and ${broken.length - 60} more | | see status/link-report.json | |`);
  o.push("");
}
if (replaced.length) {
  o.push("### Replaced automatically (please check they look right)", "");
  replaced.slice(0, 30).forEach((x) => o.push(`- ${clean(x.label)} → [${clean(x.title) || "new video"}](${encodeURI(String(x.by || ""))})`));
  o.push("");
}
if (noRepl.length) o.push(`${noRepl.length} removed video${noRepl.length > 1 ? "s have" : " has"} no replacement yet (${clean(noRepl[0].why)}). Students see a "Search YouTube" button meanwhile.`, "");
o.push("**What to do:** fix the address in the course data (js/data/…), or ask Claude to find a replacement. Removed videos already show a Search YouTube button, so students are never stuck.",
  "", "_This issue is updated by the weekly link check and closes itself when every link works again._");
console.log(o.join("\n"));
