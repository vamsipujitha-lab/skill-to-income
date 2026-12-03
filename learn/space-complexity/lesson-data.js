// Our own lesson: space complexity (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var scenes = [
    S(H.row([4, 8, 1, 6, 3], { title: "Input: n numbers (not counted as extra)", kp: "in" }), H.note("n", 150, "Space complexity = extra memory your code uses")),
    S(H.row([4, 8, 1, 6, 3], { title: "Sum with one variable", kp: "in", cls: { 0: "in", 1: "in", 2: "in", 3: "in", 4: "in" } }), H.box("v:s", 200, 170, "s = 22", { w: 90, h: 44, c: "hit wide" }), H.note("n", 240, "A few variables, whatever n is → O(1)")),
    S(H.row([4, 8, 1, 6, 3], { title: "Copy into a new list", kp: "in" }), H.row([4, 8, 1, 6, 3], { kp: "cp", y: 170, idx: false, cls: { 0: "hit", 1: "hit", 2: "hit", 3: "hit", 4: "hit" } }), H.note("n", 250, "Extra list of size n → O(n)")),
    S(H.grid([[".", ".", ".", ".", "."], [".", ".", ".", ".", "."], [".", ".", ".", ".", "."], [".", ".", ".", ".", "."], [".", ".", ".", ".", "."]], { x: H.cx(5, 34, 4), y: 30, w: 34 }), H.note("n", 230, "An n × n table (2D DP) → O(n²)")),
    S(H.col(["f(1)", "f(2)", "f(3)", "f(4)", "f(5)"], { x: 160, y: 230, w: 160, title: "call stack" }), H.note("n", 12, "Recursion depth counts too: depth n → O(n)")),
    S(H.text("t1", 30, 30, "Often you trade memory for speed:", "an-title", 440), H.text("t2", 30, 64, "hash set: O(n) memory → O(1) lookups", "an-title", 440), H.text("t3", 30, 98, "DP table → keep 1 row: O(n²) → O(n)", "an-title", 440), H.text("t4", 30, 132, "Say both time and space in interviews", "an-title", 440))
  ];
  scenes[1].line = [2, 3]; scenes[2].line = [5]; scenes[4].line = [7, 8];
  return {
    id: "space-complexity", course: "dsa:0:0", topics: { dsa: ["Space complexity"] }, scenes: scenes,
    vintro: "Space complexity, in one minute.",
    code: ["total(a):", "  s = 0                      # O(1) extra", "  for x in a: s += x", "copy(a):", "  b = [x for x in a]         # O(n) extra", "  return b", "depth(n):", "  if n == 0: return 0", "  return 1 + depth(n - 1)    # n frames on the stack: O(n)"],
    en: { title: "Space complexity: how much memory", crumb: "Data Structures & Algorithms › Basics and complexity › Space complexity", codeh: "Pseudocode",
      desc: "A free animated lesson on space complexity: O(1), O(n) and O(n²) extra memory, the call stack, and trading memory for speed.",
      end: "Always state time and space together: \"O(n) time, O(1) extra space\".",
      steps: [
        { v: "Space complexity measures how much extra memory your code needs as the input grows. The input itself usually does not count.", h: "Extra memory", t: "c", b: "<p>Like time, we measure memory by how it <b>grows</b> with n. Usually only <b>extra</b> memory counts, not the input.</p>", say: "Extra memory only." },
        { v: "Summing numbers needs just one variable, however many numbers there are. That is O of one space.", h: "O(1): a few variables", t: "k", b: "<p>A fixed number of variables, whatever n is: <b>O(1)</b> extra space.</p>", say: "One variable → O(1)." },
        { v: "Copying the list into a new list needs n more boxes. That is O of n.", h: "O(n): a copy", t: "t", b: "<p>A new array, hash set or map that grows with the input: <b>O(n)</b>.</p>", say: "Copy → O(n)." },
        { v: "An n by n table, like in 2D dynamic programming, is O of n squared.", h: "O(n²): a table", t: "t", b: "<p>For n = 10,000, an n × n table has 100 million cells: often too big.</p>", say: "Table → O(n²)." },
        { v: "Recursion uses memory too. Every call waiting on the call stack takes space. Depth n means O of n.", h: "Don't forget the stack", t: "k", b: "<p>A recursion that goes n calls deep keeps n frames on the stack: <b>O(n)</b>, even with no arrays.</p>", say: "Depth n → O(n)." },
        { v: "Often you trade memory for speed. A hash set costs O of n memory but gives O of one lookups. In interviews, state both time and space.", h: "Trading memory for time", t: "k", b: "<p>Hash set: more memory, faster lookups. DP: keep only the rows you need to save memory. Say both: \"O(n) time, O(1) space\".</p>", say: "Time and space, always." }
      ] }
  };
})();
