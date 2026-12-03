// Our own lesson: binary search trees (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, T = [8, 3, 10, 1, 6, null, 14], T2 = [8, 3, 10, 1, 6, null, 14, null, null, null, 7];
  function t(arr, cls, ecls, note) { return S(H.tree(arr, { cls: cls, ecls: ecls, lv: 62 }), H.note("n", 250, note)); }
  var scenes = [
    t(T, { 1: "in", 3: "in", 4: "in", 2: "win", 6: "win" }, {}, "Left subtree < node < right subtree, at every node"),
    t(T, { 0: "cur in" }, {}, "Search 6: start at 8. 6 < 8 → go left"),
    t(T, { 0: "out", 1: "cur in", 2: "out", 6: "out" }, { 1: "ok" }, "6 > 3 → go right"),
    t(T, { 0: "out", 1: "out", 2: "out", 6: "out", 3: "out", 4: "hit cur" }, { 1: "ok", 4: "ok" }, "Found 6 in 3 steps: half the tree skipped each time"),
    t(T2, { 10: "hit cur" }, { 1: "ok", 4: "ok", 10: "ok" }, "Insert 7: search for it, add it where the search ends"),
    t(T2, {}, {}, "In-order walk: 1 3 6 7 8 10 14 (sorted)"),
    t([1, 3, null, 6, null, null, null, 8], { 0: "bad", 1: "bad", 3: "bad", 7: "bad" }, {}, "Insert in sorted order → a chain: O(n). Balanced trees fix this")
  ];
  scenes[1].line = [2, 3]; scenes[2].line = [4, 5]; scenes[3].line = [3]; scenes[4].line = [7, 8, 9, 10];
  return {
    id: "bst", course: "dsa:3:0", topics: { dsa: ["Binary search trees"] }, scenes: scenes,
    vintro: "Binary search trees, in one minute.",
    code: ["search(n, x):", "  if not n: return null", "  if x == n.value: return n", "  if x < n.value: return search(n.left, x)", "  return search(n.right, x)", "", "insert(n, x):", "  if not n: return Node(x)", "  if x < n.value: n.left = insert(n.left, x)", "  else: n.right = insert(n.right, x)", "  return n"],
    en: { title: "Binary search trees", crumb: "Data Structures & Algorithms › Trees › Binary search trees", codeh: "Pseudocode",
      desc: "A free animated lesson on binary search trees: the ordering rule, searching and inserting in O(log n), and why balance matters.",
      end: "A BST is binary search in tree form. Check the rule with ranges (low, high), not just parent and child.",
      steps: [
        { v: "In a binary search tree, everything in the left subtree is smaller than the node, and everything on the right is bigger. At every node.", h: "The ordering rule", t: "c", b: "<p>For <b>every</b> node: all values on the left are smaller, all values on the right are bigger.</p>", say: "Left < node < right." },
        { v: "To search for six, start at the root, eight. Six is smaller, so go left.", h: "Search: compare and go", t: "t", b: "<p>Compare with the current node. Smaller → left. Bigger → right.</p>", say: "6 < 8 → left." },
        { v: "Six is bigger than three, so go right.", h: "Keep going down", t: "t", b: "<p>Each step throws away a whole subtree, just like binary search throws away half the array.</p>", say: "6 > 3 → right." },
        { v: "Found six, in three steps. In a balanced tree, search is O of log n.", h: "Found", t: "k", b: "<p>The number of steps is the height: <b>O(log n)</b> when balanced.</p>", say: "Found in 3 steps." },
        { v: "To insert seven, search for it. Where the search falls off the tree, add the new node.", h: "Insert", t: "k", b: "<p>8 → 3 → 6 → right is empty, so 7 goes there. The rule still holds everywhere.</p>", say: "7 goes right of 6." },
        { v: "An in-order walk of a binary search tree gives the values in sorted order.", h: "Sorted for free", t: "k", b: "<p>In-order (left, node, right): 1 3 6 7 8 10 14. Great for \"k-th smallest\" and validating a BST.</p>", say: "In-order = sorted." },
        { v: "If you insert values in sorted order, the tree becomes a chain, and everything is O of n. Self balancing trees, like red black trees, prevent this.", h: "Keep it balanced", t: "k", b: "<p>Inserting 1, 3, 6, 8 in order makes a chain: <b>O(n)</b>. Red-black and AVL trees rebalance automatically; Java's <code>TreeMap</code> and C++ <code>std::map</code> use them.</p>", say: "Sorted inserts → chain." }
      ] }
  };
})();
