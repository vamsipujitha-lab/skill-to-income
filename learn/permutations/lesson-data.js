// Our own lesson: permutations and combinations (animated tree).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var P = { r: [240, 30, "_ _ _"], a: [90, 110, "1 _ _"], b: [240, 110, "2 _ _"], c: [390, 110, "3 _ _"], a1: [50, 190, "1 2 3"], a2: [130, 190, "1 3 2"], b1: [200, 190, "2 1 3"], b2: [280, 190, "2 3 1"], c1: [350, 190, "3 1 2"], c2: [430, 190, "3 2 1"] };
  var E = [["r", "a"], ["r", "b"], ["r", "c"], ["a", "a1"], ["a", "a2"], ["b", "b1"], ["b", "b2"], ["c", "c1"], ["c", "c2"]];
  function T(show, cls, note, extra) { var nodes = [], edges = [];
    show.forEach(function (k) { nodes.push({ k: "p:" + k, s: "box", x: P[k][0] - 34, y: P[k][1] - 18, w: 68, h: 36, t: P[k][2], c: "wide " + ((cls && cls[k]) || "") }); });
    E.forEach(function (e) { if (show.indexOf(e[0]) >= 0 && show.indexOf(e[1]) >= 0) edges.push({ a: "p:" + e[0], b: "p:" + e[1], dir: false }); });
    return S({ nodes: nodes, edges: edges, h: 240 }, note ? H.note("n", 230, note) : null, extra); }
  var all = ["r", "a", "b", "c", "a1", "a2", "b1", "b2", "c1", "c2"];
  var scenes = [
    T(["r"], { r: "cur" }, "Arrange 1, 2, 3 in every order"),
    T(["r", "a", "b", "c"], { a: "in", b: "in", c: "in" }, "First place: 3 choices"),
    T(["r", "a", "b", "c", "a1", "a2"], { a: "in", a1: "hit", a2: "hit" }, "Second place: 2 left. Last place: 1 left"),
    T(all, { a1: "hit", a2: "hit", b1: "hit", b2: "hit", c1: "hit", c2: "hit" }, "3 × 2 × 1 = 6 permutations"),
    T(["r", "a", "b", "c"], { a: "hit", b: "hit", c: "hit" }, "Combinations: order does not matter", H.note("x", 160, "Choose 2 of 3: {1,2} {1,3} {2,3} = 3")),
    T(all, {}, "Permutations n! · combinations n!/(k!(n−k)!)")
  ];
  scenes[1].line = [3, 4]; scenes[2].line = [4, 5, 6]; scenes[3].line = [2];
  return {
    id: "permutations", course: "dsa:2:0", topics: { dsa: ["Permutations and combinations"] }, scenes: scenes,
    vintro: "Permutations and combinations, in one minute.",
    code: ["permute(cur, used):", "  if len(cur) == n: save a copy; return", "  for x in a:", "    if x not used:", "      mark x used; cur.append(x)", "      permute(cur, used)", "      cur.pop(); unmark x          # backtrack"],
    en: { title: "Permutations and combinations", crumb: "Data Structures & Algorithms › Recursion and backtracking › Permutations and combinations", codeh: "Pseudocode",
      desc: "A free animated lesson on generating permutations with recursion and backtracking, and how combinations differ.",
      end: "You can generate every arrangement and count them. Practise \"permutations\" and \"combinations\" questions.",
      steps: [
        { v: "A permutation is one ordering of the items. How many ways can we arrange one, two and three?", h: "Every order", t: "c", b: "<p>A <b>permutation</b> is one arrangement. We fill the places one at a time.</p>", say: "Fill 3 places." },
        { v: "The first place has three choices.", h: "First place", t: "t", b: "<p>Any of the 3 numbers can go first, so the tree has 3 branches.</p>", say: "3 choices." },
        { v: "After choosing one, two are left for the second place, and one for the last. Mark used numbers so they are not picked twice.", h: "Fewer choices each time", t: "t", b: "<p>Keep a <code>used</code> list. After the recursive call returns, <b>un-mark</b> the number so other branches can use it (backtracking).</p>", say: "2 left, then 1." },
        { v: "Three times two times one: six permutations. For n items, n factorial.", h: "n! of them", t: "k", b: "<p>3 × 2 × 1 = <b>6</b>. For n items there are <b>n!</b> permutations, so this is O(n · n!). 10! is already 3.6 million.</p>", say: "6 permutations." },
        { v: "A combination ignores order. Choosing two of three gives only three groups.", h: "Combinations ignore order", t: "k", b: "<p>{1,2} and {2,1} are the same <b>combination</b>. To avoid duplicates, only pick numbers <b>after</b> the last one chosen (pass a start index).</p>", say: "Choose 2 of 3 = 3." },
        { v: "Permutations count orders, n factorial. Combinations count groups, n choose k.", h: "The two formulas", t: "k", b: "<p>Permutations: <b>n!</b>. Combinations of k from n: <b>n! / (k! (n−k)!)</b>, often written C(n, k).</p>", note: "With duplicate numbers, sort first and skip a number equal to the previous one at the same level.", say: "Order matters → permutation." }
      ] }
  };
})();
