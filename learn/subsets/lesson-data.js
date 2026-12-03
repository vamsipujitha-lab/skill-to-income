// Our own lesson: recursion patterns, pick or not pick (animated decision tree).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var POS = { r: [240, 40], n: [130, 120], y: [350, 120], nn: [75, 200], ny: [185, 200], yn: [295, 200], yy: [405, 200] };
  var LAB = { r: "{ }", n: "{ }", y: "{1}", nn: "{ }", ny: "{2}", yn: "{1}", yy: "{1,2}" };
  var E = [["r", "n", "✗1"], ["r", "y", "✓1"], ["n", "nn", "✗2"], ["n", "ny", "✓2"], ["y", "yn", "✗2"], ["y", "yy", "✓2"]];
  function T(show, cls, note) { var nodes = [], edges = [];
    show.forEach(function (k) { nodes.push({ k: "s:" + k, s: "box", x: POS[k][0] - 34, y: POS[k][1] - 18, w: 68, h: 36, t: LAB[k], c: "wide " + ((cls && cls[k]) || "") }); });
    E.forEach(function (e) { if (show.indexOf(e[0]) >= 0 && show.indexOf(e[1]) >= 0) edges.push({ a: "s:" + e[0], b: "s:" + e[1], t: e[2], c: cls && cls[e[1]] && cls[e[1]].indexOf("hit") >= 0 ? "ok" : "" }); });
    return S({ nodes: nodes, edges: edges, h: 250 }, note ? H.note("n", 236, note) : null); }
  var scenes = [
    T(["r"], { r: "cur" }, "Subsets of [1, 2]: pick (✓) or skip (✗) each item"),
    T(["r", "n", "y"], { y: "cur" }, "Item 1: two choices → two branches"),
    T(["r", "n", "y", "nn", "ny", "yn", "yy"], {}, "Item 2: each branch splits again"),
    T(["r", "n", "y", "nn", "ny", "yn", "yy"], { nn: "hit", ny: "hit", yn: "hit", yy: "hit" }, "Leaves = answers: {} {2} {1} {1,2}"),
    T(["r", "y", "yy"], { r: "in", y: "in", yy: "hit cur" }, "Depth-first: pick → recurse → undo (backtrack)"),
    T(["r", "n", "y", "nn", "ny", "yn", "yy"], { nn: "hit", ny: "hit", yn: "hit", yy: "hit" }, "n items → 2ⁿ subsets → O(2ⁿ · n)")
  ];
  scenes[1].line = [4, 5, 6, 7]; scenes[3].line = [2]; scenes[4].line = [5, 6, 7];
  return {
    id: "subsets", course: "dsa:2:0", topics: { dsa: ["Recursion patterns"] }, scenes: scenes,
    vintro: "Recursion patterns: pick or not pick, in one minute.",
    code: ["subsets(i, cur):", "  if i == n: save a copy of cur; return", "  subsets(i + 1, cur)            # skip a[i]", "  cur.append(a[i])                # pick a[i]", "  subsets(i + 1, cur)", "  cur.pop()                       # undo (backtrack)", ""],
    en: { title: "Recursion patterns: pick or not pick", crumb: "Data Structures & Algorithms › Recursion and backtracking › Recursion patterns", codeh: "Pseudocode",
      desc: "A free animated lesson on the pick-or-not-pick recursion pattern: build every subset as a decision tree.",
      end: "Pick or not pick solves subsets, combination sum and many DP problems. Practise it now.",
      steps: [
        { v: "To list every subset, look at each item and make a choice: pick it, or skip it.", h: "Two choices per item", t: "c", b: "<p>For each item there are exactly two choices: put it in the subset, or leave it out. Recursion explores both.</p>", say: "Pick it or skip it." },
        { v: "For item one, the tree splits in two: skip one, or pick one.", h: "The first choice", t: "t", b: "<p>Each choice is a branch of a <b>decision tree</b>.</p>", say: "Two branches." },
        { v: "For item two, each branch splits again.", h: "The next choice", t: "t", b: "<p>With 2 items there are 2 × 2 = 4 paths from the top to the bottom.</p>", say: "Four paths." },
        { v: "Each leaf at the bottom is one subset: empty, two, one, and one two.", h: "Leaves are the answers", t: "k", b: "<p>When <code>i == n</code> (no items left), the current choices form one subset. Save a <b>copy</b> of it.</p>", say: "{} {2} {1} {1,2}." },
        { v: "Recursion walks this tree depth first. Pick an item, go deeper, then undo the pick before trying the other branch. That undo is called backtracking.", h: "Walk deep, then undo", t: "k", b: "<p>The code appends a[i], recurses, then <code>pop()</code>s it so the next branch starts clean. This <b>undo</b> step is backtracking.</p>", say: "Pick → recurse → undo." },
        { v: "With n items there are two to the power n subsets. So this pattern is O of two to the n, which is fine for small n.", h: "How big it gets", t: "k", b: "<p>n items → <b>2ⁿ</b> subsets. Fine up to about n = 20. The same pattern solves combination sum, \"target sum\" and is the starting point for 0/1 knapsack DP.</p>", say: "2ⁿ subsets." }
      ] }
  };
})();
