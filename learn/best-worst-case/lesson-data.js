// Our own lesson: best, average and worst case (animated linear search).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, A = [7, 3, 9, 4, 8, 1];
  function g(k, found, note, title) { var c = {}; for (var i = 0; i < A.length; i++) c[i] = i < k ? "out" : ""; if (k < A.length) c[k] = found ? "hit cur" : "cur in";
    return S(H.row(A, { title: title, cls: c, ptr: k < A.length ? { look: k } : {} }), H.note("n", 160, note)); }
  var scenes = [
    g(-1, false, "Search for a number, one box at a time", "Linear search"),
    g(0, true, "Find 7: first box → 1 check. Best case O(1)", "Best case"),
    g(5, true, "Find 1: last box → 6 checks. Worst case O(n)", "Worst case"),
    g(6, false, "Find 5: not there → check all 6. Also worst case", "Worst case"),
    g(2, true, "On average about n/2 checks → still O(n)", "Average case"),
    S(H.text("t1", 30, 30, "Quick sort: average O(n log n), worst O(n²)", "an-title", 440), H.text("t2", 30, 64, "Hash map: average O(1), worst O(n)", "an-title", 440), H.text("t3", 30, 98, "Interviews: give the worst case unless asked", "an-title", 440), H.text("t4", 30, 132, "Big-O = upper bound · Ω = lower · Θ = tight", "an-title", 440))
  ];
  scenes[1].line = [3]; scenes[2].line = [2, 3]; scenes[3].line = [4];
  return {
    id: "best-worst-case", course: "dsa:0:0", topics: { dsa: ["Best, average, worst case"] }, scenes: scenes,
    vintro: "Best, average and worst case, in one minute.",
    code: ["find(a, x):", "  for i in range(len(a)):", "    if a[i] == x: return i", "  return -1"],
    en: { title: "Best, average and worst case", crumb: "Data Structures & Algorithms › Basics and complexity › Best, average, worst case", codeh: "Pseudocode",
      desc: "A free animated lesson on best, average and worst case running time, shown with linear search.",
      end: "When someone asks \"what is the complexity?\", they usually mean the worst case. Say which case you mean.",
      steps: [
        { v: "The same code can be fast or slow depending on the input. Take a simple search that checks one box at a time.", h: "Same code, different inputs", t: "c", b: "<p>Linear search checks boxes from left to right until it finds the number.</p>", say: "Check box by box." },
        { v: "If the number is in the first box, it takes one check. That is the best case.", h: "Best case", t: "t", b: "<p>The luckiest input: 1 check, <b>O(1)</b>. Rarely useful on its own.</p>", say: "Best: 1 check." },
        { v: "If it is in the last box, it takes n checks. That is the worst case.", h: "Worst case", t: "k", b: "<p>The unluckiest input: n checks, <b>O(n)</b>. This is the guarantee: it will never be slower.</p>", say: "Worst: n checks." },
        { v: "If the number is missing, it also checks every box.", h: "Not found", t: "t", b: "<p>A missing value also costs n checks: another worst case.</p>", say: "Missing → n checks." },
        { v: "On average, about half the boxes are checked. Half of n is still O of n.", h: "Average case", t: "t", b: "<p>About n/2 checks on average. Constants are dropped, so the average is also <b>O(n)</b>.</p>", say: "Average: O(n)." },
        { v: "Quick sort is n log n on average, but n squared in the worst case. Hash maps are O of one on average. In interviews, give the worst case unless asked.", h: "Why it matters", t: "k", b: "<p>Quick sort and hash maps are famous for a good average and a bad worst case. Say which one you mean. (Formally: O is an upper bound, Ω a lower bound, Θ both.)</p>", say: "Say which case." }
      ] }
  };
})();
