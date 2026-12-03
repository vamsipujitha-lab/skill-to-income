// Our own lesson: tries (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var P = { R: [240, 25], c: [140, 85], a: [140, 145], t: [90, 205], r: [190, 205], d: [340, 85], o: [340, 145], g: [340, 205] };
  var LAB = { R: "•", c: "c", a: "a", t: "t ✓", r: "r ✓", d: "d", o: "o", g: "g ✓" };
  var E = [["R", "c"], ["c", "a"], ["a", "t"], ["a", "r"], ["R", "d"], ["d", "o"], ["o", "g"]];
  function T(show, cls, ecls, note) { var nodes = [], edges = [];
    show.forEach(function (k) { nodes.push({ k: "t:" + k, s: "circle", x: P[k][0] - 21, y: P[k][1] - 21, w: 42, h: 42, t: LAB[k].replace(" ✓", ""), c: ((cls && cls[k]) || "") + (LAB[k].indexOf("✓") > 0 ? " win" : "") }); });
    E.forEach(function (e) { if (show.indexOf(e[0]) >= 0 && show.indexOf(e[1]) >= 0) edges.push({ a: "t:" + e[0], b: "t:" + e[1], dir: false, c: ecls && ecls[e[1]] ? "ok" : "" }); });
    return S({ nodes: nodes, edges: edges, h: 230 }, H.note("n", 245, note)); }
  var scenes = [
    T(["R"], { R: "cur" }, {}, "A trie stores words letter by letter"),
    T(["R", "c", "a", "t"], { c: "hit", a: "hit", t: "hit" }, { c: 1, a: 1, t: 1 }, "Insert \"cat\": one node per letter. Orange = end of a word"),
    T(["R", "c", "a", "t", "r"], { r: "hit" }, { r: 1 }, "Insert \"car\": shares c → a, adds only r"),
    T(["R", "c", "a", "t", "r", "d", "o", "g"], {}, {}, "Insert \"dog\": a new branch"),
    T(["R", "c", "a", "t", "r", "d", "o", "g"], { c: "cur in", a: "cur in" }, { c: 1, a: 1 }, "Prefix \"ca\"? Follow c → a: found. Words: cat, car"),
    T(["R", "c", "a", "t", "r", "d", "o", "g"], { d: "in", o: "in" }, { d: 1, o: 1 }, "Search \"do\": path exists, but o is not a word end → no"),
    T(["R", "c", "a", "t", "r", "d", "o", "g"], {}, {}, "Insert and search: O(length of the word)")
  ];
  scenes[1].line = [3, 4, 5, 6]; scenes[2].line = [4, 5]; scenes[4].line = [8, 9, 10]; scenes[5].line = [10];
  return {
    id: "tries", course: "dsa:3:0", topics: { dsa: ["Tries"] }, scenes: scenes,
    vintro: "Tries, in one minute. Trees for words and prefixes.",
    code: ["class Node: children = {}, end = false", "insert(word):", "  node = root", "  for ch in word:", "    node = node.children.setdefault(ch, Node())", "  node.end = true", "", "starts_with(prefix):", "  node = root", "  for ch in prefix: if ch not in node.children: return false; node = node.children[ch]", "  return true                    # search(word) also checks node.end"],
    en: { title: "Tries: trees for words and prefixes", crumb: "Data Structures & Algorithms › Trees › Tries", codeh: "Pseudocode",
      desc: "A free animated lesson on tries (prefix trees): insert words letter by letter and answer prefix searches in O(length).",
      end: "Tries power autocomplete, spell check and word games. Build one with insert, search and starts_with.",
      steps: [
        { v: "A trie, or prefix tree, stores words one letter per node. The root is empty.", h: "One letter per node", t: "c", b: "<p>Each node has a map of children (letter → node) and a flag that says whether a word <b>ends</b> here.</p>", say: "An empty root." },
        { v: "Insert cat. Follow or create a node for each letter, and mark the last one as the end of a word.", h: "Insert \"cat\"", t: "t", b: "<p>c → a → t, creating nodes as needed. Mark t as a word end (orange).</p>", say: "c → a → t." },
        { v: "Insert car. It shares c and a with cat, so only r is new.", h: "Shared prefixes", t: "k", b: "<p>Words with the same beginning share nodes. That is how a trie saves space and makes prefix questions easy.</p>", say: "Only r is new." },
        { v: "Insert dog. It starts with a different letter, so it makes a new branch.", h: "A new branch", t: "t", b: "<p>No word starts with d yet, so d → o → g is a new branch, with g marked as a word end.</p>", say: "d → o → g." },
        { v: "Does any word start with c a? Follow c, then a. The path exists, so yes. Everything below is a match: cat and car.", h: "Prefix search", t: "k", b: "<p>Walk the prefix letter by letter. If the path exists, every word below is a match: this is <b>autocomplete</b>.</p>", say: "\"ca\" → cat, car." },
        { v: "Searching for the word do finds the path, but o is not marked as a word end. So do is not a stored word.", h: "Whole-word search", t: "t", b: "<p>A full-word search must also check the <code>end</code> flag. \"do\" is only a prefix of \"dog\".</p>", say: "\"do\" is only a prefix." },
        { v: "Insert and search both take O of the word length, no matter how many words are stored.", h: "Why tries are fast", t: "k", b: "<p>O(L) per operation, where L is the word length, independent of the number of words. The cost is memory: many small nodes.</p>", say: "O(length of the word)." }
      ] }
  };
})();
