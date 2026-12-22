// Loads the site's data files (in page order) outside the browser, for tools such as tools/co-update.js.
// Returns the course interview questions (QBANK) and the companies in the daily job feed with how many openings each has.
const fs = require("fs"), path = require("path"), vm = require("vm");
module.exports = dir => {
  const c = { console }; c.window = c; c.self = c; vm.createContext(c);
  const files = fs.readFileSync(path.join(dir, "js/SCRIPTS.txt"), "utf8").trim().split(/\s+/).filter(f => f.startsWith("js/data/"));
  if (!files.includes("js/data/feed.js") && fs.existsSync(path.join(dir, "js/data/feed.js"))) files.push("js/data/feed.js");
  vm.runInContext(files.map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n;\n") + "\n;this.__={QBANK:typeof QBANK!=='undefined'?QBANK:{},FEED:typeof FEED!=='undefined'?FEED:null,unpackFeed:typeof unpackFeed!=='undefined'?unpackFeed:null};", c);
  const R = c.__, n = {};
  try { if (R.FEED && R.unpackFeed && !Array.isArray(R.FEED.items)) R.unpackFeed(R.FEED); (R.FEED && R.FEED.items || []).forEach(o => { if (o.company) n[o.company] = (n[o.company] || 0) + 1 }) } catch (e) {}
  return { QBANK: R.QBANK, FEEDCOS: Object.entries(n).sort((a, b) => b[1] - a[1]) };
};
