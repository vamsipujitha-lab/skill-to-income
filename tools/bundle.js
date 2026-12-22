// Joins every site script (listed in order in js/SCRIPTS.txt) into one file, js/site.js, so a phone downloads
// 1 file instead of ~40 (much faster on slow internet). index.html loads js/boot.js, then js/site.js?v=<hash>;
// the hash changes whenever any script changes, so browsers never mix an old file with a new one.
// Also keeps the "Updated <date>" line in the footer right. Run after editing any file in js/ (node tools/bundle.js).
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const root = path.join(__dirname, ".."), list = fs.readFileSync(path.join(root, "js/SCRIPTS.txt"), "utf8").trim().split(/\s+/);
const body = list.map(f => "/* ---- " + f + " ---- */\n" + fs.readFileSync(path.join(root, f), "utf8")).join("\n;\n");
const out = "// Built by tools/bundle.js from js/SCRIPTS.txt. Do not edit: edit the files listed there.\n" + body + "\n";
fs.writeFileSync(path.join(root, "js/site.js"), out);
// Company practice is a separate file, loaded only when a student opens Mock interview > By company.
const CO = ["gen", "coding", "banks", "companies", "ui"].map(n => "js/co/" + n + ".js");
// Wrapped in its own scope so its names never clash with the main site; only CompanyPrep is made global.
const coOut = "// Built by tools/bundle.js from js/co/*.js. Do not edit: edit those files.\n(function(){\n" + CO.map(f => "/* ---- " + f + " ---- */\n" + fs.readFileSync(path.join(root, f), "utf8")).join("\n;\n") + "\nwindow.CompanyPrep=CompanyPrep;CompanyPrep.CP=CP;\n})();\n";
fs.writeFileSync(path.join(root, "js/company.js"), coOut);
// The version covers the scripts AND the style sheets, so a change to either one is a new version:
// browsers then fetch both fresh (never new code with old styles), and the "new version" bar appears.
const css = ["css/styles.css", "css/fonts.css"].map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n");
const v = crypto.createHash("sha1").update(out).update(coOut).update(css).digest("hex").slice(0, 10);
const ixf = path.join(root, "index.html"); let ix = fs.readFileSync(ixf, "utf8");
const tag = /<script src="js\/(?!boot\.js)[^"]+"><\/script>\s*/g, first = ix.search(tag);
if (first < 0) throw new Error("index.html: no site scripts found");
ix = ix.replace(tag, "");
ix = ix.slice(0, first) + `<script src="js/site.js?v=${v}"></script>\n` + ix.slice(first);
ix = ix.replace(/href="css\/(styles|fonts)\.css(\?v=[0-9a-f]+)?"/g, (m, n) => `href="css/${n}.css?v=${v}"`);
const d = new Date(Date.now() + 5.5 * 3600e3), M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const today = d.getUTCDate() + " " + M[d.getUTCMonth()] + " " + d.getUTCFullYear();
ix = ix.replace(/(Version \d+, \d+ \w+ \d{4}\.|Updated \d+ \w+ \d{4}( · version [0-9a-f]+)?\.)/, "Updated " + today + " · version " + v + ".");
fs.writeFileSync(ixf, ix);
console.log("js/site.js:", list.length, "files,", Math.round(out.length / 1024) + " KB, v=" + v, "| js/company.js:", Math.round(coOut.length / 1024) + " KB");
