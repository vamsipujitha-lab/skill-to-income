// Our own lesson: longest increasing subsequence (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, A = [10, 9, 2, 5, 3, 7, 101, 18], L = [1, 1, 1, 2, 2, 3, 4, 4];
  function g(n, o) { o = o || {}; var c = {}; for (var j = 0; j < A.length; j++) c[j] = j < n ? "" : "out"; Object.keys(o.cls || {}).forEach(function (k) { c[k] = o.cls[k]; });
    var l = L.map(function (v, j) { return j < n ? v : ""; }), lc = {}; L.forEach(function (_, j) { lc[j] = j < n ? (o.lcls && o.lcls[j]) || "" : "ghost"; });
    return S(H.row(A, { w: 50, gap: 6, cls: c, title: "Numbers" }), H.row(l, { kp: "L", w: 50, gap: 6, y: 160, cls: lc, idx: false, title: "LIS ending here" }), H.note("n", 240, o.note)); }
  var scenes = [
    g(0, { note: "Longest strictly increasing subsequence?" }),
    g(3, { note: "Every number alone has length 1" }),
    g(4, { cls: { 3: "cur in", 2: "hit" }, lcls: { 3: "hit cur" }, note: "5: look back at smaller numbers (2) → 1 + 1 = 2" }),
    g(6, { cls: { 5: "cur in", 3: "hit", 4: "hit" }, lcls: { 5: "hit cur" }, note: "7: best smaller one has 2 → 3" }),
    g(8, { cls: { 2: "hit", 3: "hit", 5: "hit", 6: "hit" }, lcls: { 6: "hit cur" }, note: "Longest: 4 (2 5 7 101). O(n²)" }),
    S(H.row([2, 3, 7, 18], { kp: "tails", title: "Faster: smallest tail for each length", cls: { 0: "hit", 1: "hit", 2: "hit", 3: "hit" } }), H.note("n", 150, "Binary search where each number goes → O(n log n)"))
  ];
  scenes[2].line = [3, 4, 5]; scenes[3].line = [4, 5]; scenes[4].line = [6];
  return {
    id: "lis", course: "dsa:5:0", topics: { dsa: ["Longest increasing subsequence"] }, scenes: scenes,
    vintro: "The longest increasing subsequence, in one minute.",
    code: ["lis(a):", "  L = [1] * n", "  for i in range(n):", "    for j in range(i):", "      if a[j] < a[i]: L[i] = max(L[i], L[j] + 1)", "  return max(L)"],
    en: { title: "Longest increasing subsequence", crumb: "Data Structures & Algorithms › Dynamic programming › Longest increasing subsequence", codeh: "Pseudocode",
      desc: "A free animated lesson on the longest increasing subsequence: the O(n²) DP and the O(n log n) binary-search trick.",
      end: "LIS shows up in stacking boxes, Russian dolls and \"longest chain\" questions. Know both versions.",
      steps: [
        { v: "Find the longest list of numbers, in their original order, where each one is bigger than the last.", h: "Increasing, in order", t: "c", b: "<p>Keep the original order, skip any numbers you like, and make the chosen ones strictly increasing.</p>", say: "Longest increasing subsequence?" },
        { v: "Each number alone is a sequence of length one.", h: "Base case", t: "t", b: "<p><code>L[i]</code> = length of the longest increasing subsequence that <b>ends</b> at index i. Start every L[i] at 1.</p>", say: "All start at 1." },
        { v: "For five, look back at all smaller numbers before it. Two has length one, so five gets two.", h: "Look back at smaller numbers", t: "k", b: "<p>For each earlier <code>a[j] &lt; a[i]</code>: L[i] = max(L[i], L[j] + 1). 5 can follow 2 → length 2.</p>", say: "5 → 2." },
        { v: "Seven can follow five or three, which both have length two. So seven gets three.", h: "Extend the best", t: "t", b: "<p>5 and 3 are both smaller than 7 and have length 2, so 7 gets L = 3.</p>", say: "7 → 3." },
        { v: "One hundred and one reaches four. The longest is four, for example two, five, seven, one hundred and one. This version is O of n squared.", h: "The answer", t: "k", b: "<p>The answer is the largest L: <b>4</b> (for example 2, 5, 7, 101). Two nested loops: <b>O(n²)</b>.</p>", say: "Answer: 4." },
        { v: "A faster method keeps the smallest possible tail for each length, and uses binary search to place each number. That is O of n log n.", h: "The O(n log n) trick", t: "k", b: "<p>Keep <code>tails</code>: the smallest ending number of an increasing subsequence of each length. For each number, binary-search the first tail ≥ it and replace it (or append). The length of <code>tails</code> is the answer.</p>", say: "O(n log n)." }
      ] }
  };
})();
