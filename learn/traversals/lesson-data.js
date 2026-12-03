// Our own lesson: tree traversals (animated): pre-, in-, post- and level-order.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, T = [1, 2, 3, 4, 5], IDX = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4 };
  function tr(order, n, title) { var cls = {}; order.slice(0, n).forEach(function (v, i) { cls[IDX[v]] = i === n - 1 ? "hit cur" : "hit"; });
    return S(H.tree(T, { cls: cls, lv: 60 }), H.row(order.slice(0, n), { kp: "o", keys: order.slice(0, n).map(String), y: 250, idx: false, title: title })); }
  var scenes = [
    tr([1, 2, 4, 5, 3], 0, "Visit every node once. In what order?"),
    tr([1, 2, 4, 5, 3], 3, "Pre-order: node, left, right"),
    tr([1, 2, 4, 5, 3], 5, "Pre-order: 1 2 4 5 3"),
    tr([4, 2, 5, 1, 3], 5, "In-order: left, node, right → 4 2 5 1 3"),
    tr([4, 5, 2, 3, 1], 5, "Post-order: left, right, node → 4 5 2 3 1"),
    tr([1, 2, 3, 4, 5], 5, "Level-order (BFS with a queue): 1 2 3 4 5"),
    tr([4, 2, 5, 1, 3], 5, "In-order of a BST comes out sorted")
  ];
  scenes[1].line = [3, 4, 5]; scenes[2].line = [3, 4, 5]; scenes[3].line = [8, 9, 10]; scenes[4].line = [13, 14, 15];
  return {
    id: "traversals", course: "dsa:3:0", topics: { dsa: ["Traversals"] }, scenes: scenes,
    vintro: "Tree traversals, in one minute. Pre-order, in-order, post-order and level-order.",
    code: ["pre(n):", "  if not n: return", "  visit(n)", "  pre(n.left)", "  pre(n.right)", "in_(n):", "  if not n: return", "  in_(n.left)", "  visit(n)", "  in_(n.right)", "post(n):", "  if not n: return", "  post(n.left)", "  post(n.right)", "  visit(n)"],
    en: { title: "Tree traversals: four ways to visit every node", crumb: "Data Structures & Algorithms › Trees › Traversals", codeh: "Pseudocode",
      desc: "A free animated lesson on tree traversals: pre-order, in-order, post-order and level-order, and when to use each.",
      end: "The only difference is when you visit the node: before, between or after its children. Practise writing all three.",
      steps: [
        { v: "To visit every node of a tree once, there are four standard orders.", h: "Visit every node", t: "c", b: "<p>A traversal visits each node exactly once: O(n). Three are depth-first (recursion), one is breadth-first (a queue).</p>", say: "Four orders." },
        { v: "Pre-order visits the node first, then its left subtree, then its right. One, two, four.", h: "Pre-order: node first", t: "t", b: "<p><b>Node, left, right.</b> Visit 1, go left to 2, visit it, go left to 4.</p>", say: "1 2 4…" },
        { v: "Then five and three. Pre-order is one, two, four, five, three. It is used to copy a tree.", h: "Pre-order result", t: "k", b: "<p>1 2 4 5 3. Used to <b>copy</b> or <b>serialise</b> a tree: the root comes before its children.</p>", say: "1 2 4 5 3." },
        { v: "In-order visits left, then the node, then right. Four, two, five, one, three.", h: "In-order: node in the middle", t: "k", b: "<p><b>Left, node, right.</b> For a binary search tree this gives the values in <b>sorted order</b>.</p>", say: "4 2 5 1 3." },
        { v: "Post-order visits both children before the node. Four, five, two, three, one. Use it when a node needs its children's answers first.", h: "Post-order: node last", t: "k", b: "<p><b>Left, right, node.</b> Use it when a node needs its children's answers first: height, deleting a tree, evaluating an expression tree.</p>", say: "4 5 2 3 1." },
        { v: "Level-order goes level by level, using a queue. One, two, three, four, five.", h: "Level-order: by levels", t: "t", b: "<p>BFS with a queue: take a node from the front, add its children to the back. Used for \"each level\", right side view, minimum depth.</p>", say: "1 2 3 4 5." },
        { v: "The three depth first orders differ only in when you visit the node: before, between, or after its children.", h: "One idea, three timings", t: "k", b: "<p>Same recursion; move the <code>visit</code> line. Each is O(n) time and O(height) stack memory.</p>", say: "Before, between, after." }
      ] }
  };
})();
