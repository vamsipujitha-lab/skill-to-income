// Our own lesson: lowest common ancestor (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, T = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4];
  function t(cls, ecls, note) { return S(H.tree(T, { cls: cls, ecls: ecls, lv: 62 }), H.note("n", 250, note)); }
  var scenes = [
    t({ 3: "cur in", 10: "cur in" }, {}, "Lowest common ancestor of 6 and 4?"),
    t({ 3: "in", 10: "in", 1: "hit", 0: "win" }, { 1: "ok", 4: "ok", 10: "ok", 3: "ok" }, "Paths up: 6→5→3 and 4→2→5→3. First shared node: 5"),
    t({ 3: "hit", 4: "in", 10: "hit" }, {}, "Recursion: each subtree reports if it found 6 or 4"),
    t({ 1: "hit cur", 3: "hit", 4: "hit", 10: "hit" }, { 3: "ok", 4: "ok", 10: "ok" }, "Node 5: left found 6, right found 4 → 5 is the answer"),
    t({ 0: "cur in", 1: "in", 2: "out", 5: "out", 6: "out" }, { 1: "ok" }, "Answer goes up unchanged: right side found nothing"),
    t({ 1: "hit" }, {}, "In a BST: go left if both are smaller, right if both bigger")
  ];
  scenes[0].line = [1]; scenes[2].line = [3, 4]; scenes[3].line = [5]; scenes[4].line = [6];
  return {
    id: "lca", course: "dsa:3:0", topics: { dsa: ["Lowest common ancestor"] }, scenes: scenes,
    vintro: "The lowest common ancestor, in one minute.",
    code: ["lca(n, p, q):", "  if not n or n == p or n == q: return n", "  L = lca(n.left, p, q)", "  R = lca(n.right, p, q)", "  if L and R: return n          # split point", "  return L or R                 # pass up what was found"],
    en: { title: "Lowest common ancestor", crumb: "Data Structures & Algorithms › Trees › Lowest common ancestor", codeh: "Pseudocode",
      desc: "A free animated lesson on the lowest common ancestor: find where the paths of two nodes meet, with one short recursion.",
      end: "Six lines of recursion that interviewers love. Also learn the faster BST version.",
      steps: [
        { v: "The lowest common ancestor of two nodes is the deepest node that has both of them below it.", h: "The question", t: "c", b: "<p>The <b>LCA</b> of 6 and 4 is the lowest node that is an ancestor of both. (A node counts as its own ancestor.)</p>", say: "Where do the paths meet?" },
        { v: "Walk up from each node. The first node both paths share is five.", h: "Where the paths meet", t: "t", b: "<p>6 → 5 → 3 and 4 → 2 → 5 → 3. The first shared node is <b>5</b>. Storing parent pointers works, but there is a neater way.</p>", say: "LCA = 5." },
        { v: "With recursion, each subtree reports whether it found six or four.", h: "Ask each subtree", t: "k", b: "<p>If a node is p or q, return it. Otherwise ask the left and right subtrees.</p>", say: "Report what you found." },
        { v: "At node five, the left side found six and the right side found four. The split happens here, so five is the answer.", h: "Both sides found something", t: "k", b: "<p>If <b>both</b> sides return something, this node is where the paths split: it is the LCA.</p>", say: "Both sides → this node." },
        { v: "Above that, only one side has a result, so it is passed up unchanged to the top.", h: "Pass the answer up", t: "t", b: "<p>At 3, only the left returns something (5), so 3 returns 5. O(n) time, O(height) memory.</p>", say: "Return 5 upwards." },
        { v: "In a binary search tree it is even easier. If both values are smaller, go left. If both are bigger, go right. Otherwise you are at the answer.", h: "The BST shortcut", t: "k", b: "<p>In a BST, use the ordering: both smaller → go left; both bigger → go right; otherwise the current node is the LCA. O(height).</p>", say: "BST: follow the values." }
      ] }
  };
})();
