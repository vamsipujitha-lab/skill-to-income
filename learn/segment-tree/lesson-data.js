// Our own lesson: segment trees and Fenwick trees (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, A = [2, 1, 5, 3];
  var TV = [11, 3, 8, 2, 1, 5, 3], RG = ["0–3", "0–1", "2–3", "0", "1", "2", "3"];
  function t(vals, cls, ecls, note, acls) { var tr = H.tree(vals, { cls: cls, ecls: ecls, lv: 64, r: 44 });
    tr.nodes.forEach(function (n, i) { n.sub = RG[+n.k.split(":")[1]]; });
    return S(tr, H.row(A, { kp: "a", y: 262, cls: acls, title: "array" }), H.note("n", 330, note)); }
  var scenes = [
    t([11, 3, 8, 2, 1, 5, 3], {}, {}, "Each node stores the sum of its range", {}),
    t([11, 3, 8, 2, 1, 5, 3], { 3: "hit", 4: "hit", 5: "hit", 6: "hit" }, {}, "Leaves = the array items", {}),
    t([11, 3, 8, 2, 1, 5, 3], { 1: "in", 2: "in", 0: "in" }, {}, "Parent = left + right, built bottom-up: O(n)", {}),
    t([11, 3, 8, 2, 1, 5, 3], { 4: "hit cur", 5: "hit cur" }, {}, "sum(1..2): use only nodes inside the range → 1 + 5 = 6", { 1: "in", 2: "in" }),
    t([14, 3, 11, 2, 1, 8, 3], { 5: "bad", 2: "bad", 0: "bad" }, { 5: "ok", 2: "ok" }, "Update a[2] = 8: fix one path up → O(log n)", { 2: "cur bad" }),
    t([14, 3, 11, 2, 1, 8, 3], {}, {}, "Query and update: O(log n). Fenwick tree: same idea, smaller code", {})
  ];
  scenes[2].line = [1, 2]; scenes[3].line = [4, 5, 6]; scenes[4].line = [8, 9];
  return {
    id: "segment-tree", course: "dsa:3:0", topics: { dsa: ["Segment trees and Fenwick trees"] }, scenes: scenes,
    vintro: "Segment trees, in one minute. Fast range queries with updates.",
    code: ["build: leaf = a[i]; parent = left + right", "", "query(node, range L..R):", "  if the node's range is outside L..R: return 0", "  if it is fully inside L..R: return node.sum", "  return query(left child) + query(right child)", "", "update(i, x):", "  set the leaf, then recompute every parent up to the root"],
    en: { title: "Segment trees and Fenwick trees", crumb: "Data Structures & Algorithms › Trees › Segment trees and Fenwick trees", codeh: "Pseudocode",
      desc: "A free animated lesson on segment trees: range sums and updates in O(log n), and how Fenwick trees do the same with less code.",
      end: "Use prefix sums when the array never changes, and a segment or Fenwick tree when it does.",
      steps: [
        { v: "Prefix sums answer range sums fast, but every update costs O of n. A segment tree handles both in O of log n.", h: "Ranges that change", t: "c", b: "<p>Prefix sums are perfect until the array changes; then rebuilding costs O(n). A <b>segment tree</b> stores sums of ranges in a tree. Each node shows its range above it.</p>", say: "Sums of ranges." },
        { v: "The leaves are the array items.", h: "Leaves", t: "t", b: "<p>Each leaf holds one array item (a range of length 1).</p>", say: "2 1 5 3." },
        { v: "Each parent stores the sum of its two children. The root holds the total. Building it takes O of n.", h: "Parents add their children", t: "k", b: "<p>0–1 = 2 + 1 = 3, 2–3 = 5 + 3 = 8, root 0–3 = 11.</p>", say: "Root = 11." },
        { v: "To get the sum from one to two, only use nodes fully inside that range: one plus five, six. At most about two nodes per level are visited.", h: "Range query", t: "k", b: "<p>Skip nodes outside the range, take nodes fully inside, split the rest. About 2 nodes per level: <b>O(log n)</b>.</p>", say: "1 + 5 = 6." },
        { v: "To change item two to eight, update the leaf, then fix only the parents on its path up. O of log n.", h: "Point update", t: "k", b: "<p>Only the nodes on one leaf-to-root path change: 5 → 8, 8 → 11, 11 → 14.</p>", say: "Fix one path." },
        { v: "Both queries and updates are O of log n. A Fenwick tree, or binary indexed tree, does prefix sums with updates in much shorter code.", h: "Fenwick trees", t: "k", b: "<p>A <b>Fenwick tree</b> (BIT) stores partial sums in a plain array using the lowest set bit of the index: ~10 lines of code for O(log n) prefix sums and updates. Segment trees are more flexible (min, max, lazy range updates).</p>", say: "O(log n) both ways." }
      ] }
  };
})();
