// Our own lesson: height, diameter and paths (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, T = [1, 2, 3, 4, 5, null, null, 7];
  function t(cls, ecls, note, extra) { return S(H.tree(T, { cls: cls, ecls: ecls, lv: 62 }), extra || null, H.note("n", 250, note)); }
  var scenes = [
    t({}, {}, "Height = edges on the longest path from the root down"),
    t({ 3: "win", 4: "win", 7: "win" }, {}, "Post-order: ask each child for its height first", H.text("h", 30, 210, "leaf: 0 · null: -1", "an-ptr", 200)),
    t({ 0: "hit", 1: "hit", 3: "hit", 7: "hit" }, { 1: "ok", 3: "ok", 7: "ok" }, "height(node) = 1 + max(left, right) → 3"),
    t({ 7: "hit", 3: "hit", 1: "hit", 0: "hit", 2: "hit" }, { 1: "ok", 3: "ok", 7: "ok", 2: "ok" }, "Diameter: longest path between any two nodes → 4 edges"),
    t({ 1: "cur in" }, {}, "At each node: left height + right height + 2 is a path through it"),
    t({ 0: "hit", 1: "hit", 3: "hit", 7: "hit" }, { 1: "ok", 3: "ok", 7: "ok" }, "Root-to-leaf paths: carry the path down, record it at a leaf")
  ];
  scenes[1].line = [2]; scenes[2].line = [3, 4, 5]; scenes[3].line = [5]; scenes[4].line = [5];
  return {
    id: "tree-height", course: "dsa:3:0", topics: { dsa: ["Height, diameter and paths"] }, scenes: scenes,
    vintro: "Tree height, diameter and paths, in one minute.",
    code: ["height(n):", "  if not n: return -1", "  L = height(n.left); R = height(n.right)", "  best = max(best, L + R + 2)       # diameter through n", "  return 1 + max(L, R)"],
    en: { title: "Tree height, diameter and paths", crumb: "Data Structures & Algorithms › Trees › Height, diameter and paths", codeh: "Pseudocode",
      desc: "A free animated lesson on tree height, diameter and root-to-leaf paths, all solved with one post-order recursion.",
      end: "Height and diameter share one recursion. Many \"path\" questions are this pattern with a small change.",
      steps: [
        { v: "The height of a tree is the number of edges on the longest path from the root down to a leaf.", h: "What height means", t: "c", b: "<p><b>Height</b> = edges on the longest root-to-leaf path. (Some books count nodes instead; say which one you use in an interview.)</p>", say: "Longest path down." },
        { v: "Work from the bottom up. A leaf has height zero, and an empty child has height minus one.", h: "Ask the children first", t: "t", b: "<p>This is <b>post-order</b>: a node can only know its height after its children report theirs. Null returns -1 so a leaf gets 0.</p>", say: "Bottom up." },
        { v: "Each node's height is one plus the bigger of its children's heights. The root's height is three.", h: "1 + the taller child", t: "k", b: "<p><code>height = 1 + max(L, R)</code>. The path 1 → 2 → 4 → 7 has 3 edges.</p>", say: "Height = 3." },
        { v: "The diameter is the longest path between any two nodes. Here it goes from seven up to the root and down to three: four edges.", h: "Diameter", t: "k", b: "<p>The longest path may not pass through the root, but here it does: 7 – 4 – 2 – 1 – 3, <b>4 edges</b>.</p>", say: "Diameter = 4." },
        { v: "At every node, the longest path through it is left height plus right height plus two. Keep the best one while computing heights.", h: "One pass for both", t: "k", b: "<p>While computing heights, update <code>best = max(best, L + R + 2)</code>. One O(n) pass gives both answers.</p>", say: "L + R + 2." },
        { v: "For root to leaf paths, carry the path down as you go, and record it when you reach a leaf.", h: "Root-to-leaf paths", t: "t", b: "<p>Pass the path (or running sum) down in pre-order; at a leaf, record it. Used in \"path sum\" and \"all root-to-leaf paths\". Remember to undo when returning.</p>", say: "Carry it down, record at a leaf." }
      ] }
  };
})();
