// Our own lesson: binary trees (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, T = [8, 3, 10, 1, 6, null, 14];
  function t(arr, o) { o = o || {}; return S(H.tree(arr, { cls: o.cls, ecls: o.ecls }), o.labels || null, o.note ? H.note("n", 230, o.note) : null); }
  var scenes = [
    t([8], { cls: { 0: "cur in" }, note: "The top node is the root", labels: H.text("lr", 270, 30, "← root", "an-ptr", 80) }),
    t([8, 3, 10], { cls: { 1: "in", 2: "in" }, note: "Each node has at most two children: left and right" }),
    t(T, { cls: { 3: "hit", 4: "hit", 6: "hit" }, note: "Nodes with no children are leaves" }),
    t(T, { cls: { 1: "win", 3: "win", 4: "win" }, note: "Any node with everything below it is a subtree" }),
    t(T, { note: "Levels: 1 node, then 2, then up to 4 → height ≈ log n when balanced" }),
    t([1, 2, null, 3, null, null, null, 4], { cls: { 0: "bad", 1: "bad", 3: "bad", 7: "bad" }, note: "A skewed tree is really a linked list: height n" }),
    t(T, { note: "Most tree answers: solve left, solve right, combine" })
  ];
  scenes[0].line = [1]; scenes[1].line = [1]; scenes[6].line = [3, 4, 5];
  return {
    id: "binary-trees", course: "dsa:3:0", topics: { dsa: ["Binary trees"], c: ["Binary trees"] }, scenes: scenes,
    vintro: "Binary trees, in one minute.",
    code: ["class Node: value, left, right", "", "count(node):", "  if node is null: return 0", "  return 1 + count(node.left) + count(node.right)"],
    en: { title: "Binary trees: root, children, leaves", crumb: "Data Structures & Algorithms › Trees › Binary trees", codeh: "Pseudocode",
      desc: "A free animated lesson on binary trees: root, children, leaves, subtrees, height, and the recursive way to solve tree questions.",
      end: "Almost every tree question is \"solve the left subtree, solve the right subtree, combine\". Keep that pattern in mind.",
      steps: [
        { v: "A tree starts from one node at the top, called the root.", h: "The root", t: "c", b: "<p>A <b>tree</b> is nodes joined by links with no loops. The top node is the <b>root</b>. (Computer science trees grow downwards.)</p>", say: "Root = 8." },
        { v: "In a binary tree, every node has at most two children, a left child and a right child.", h: "Two children at most", t: "c", b: "<p>Each node stores a value plus <code>left</code> and <code>right</code> pointers (null when missing).</p>", say: "Left 3, right 10." },
        { v: "Nodes with no children are called leaves.", h: "Leaves", t: "t", b: "<p>1, 6 and 14 have no children: they are <b>leaves</b>. 10 has only a right child.</p>", say: "Leaves: 1, 6, 14." },
        { v: "Any node, together with everything below it, is itself a tree, called a subtree.", h: "Subtrees", t: "k", b: "<p>3 with its children 1 and 6 is a <b>subtree</b>. This is why recursion fits trees so well: a tree is a root plus two smaller trees.</p>", say: "A tree of trees." },
        { v: "Each level can hold twice as many nodes. A balanced tree with n nodes has a height of about log n.", h: "Levels and height", t: "k", b: "<p>Level 0 has 1 node, level 1 up to 2, level 2 up to 4. A <b>balanced</b> tree of n nodes has height about <b>log n</b>, which is what makes trees fast.</p>", say: "Balanced → height log n." },
        { v: "But if every node has only one child, the tree becomes a long chain, and its height is n.", h: "Skewed trees", t: "t", b: "<p>A tree where each node has one child is really a linked list: height <b>n</b>, and every operation becomes O(n).</p>", say: "Skewed → height n." },
        { v: "Most tree questions follow one pattern. Solve the left subtree, solve the right subtree, and combine the answers.", h: "The recursive pattern", t: "k", b: "<p>Count nodes, sum values, find height, check symmetry: <b>base case for null</b>, recurse left, recurse right, combine. O(n) because each node is visited once.</p>", say: "Left, right, combine." }
      ] }
  };
})();
