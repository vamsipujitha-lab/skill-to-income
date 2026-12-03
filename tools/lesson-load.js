// Loads one of our lessons (learn/<name>/lesson-data.js) in Node, with the shared picture helpers it may use.
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..", "learn");
const lib = ["draw.js", "anim.js"].map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
module.exports = function load(name) {
  const w = {};
  new Function("window", lib + "\nvar ANIM = window.ANIM, DRAW = window.DRAW;\n" + fs.readFileSync(path.join(dir, name, "lesson-data.js"), "utf8"))(w);
  return w.LESSON;
};
