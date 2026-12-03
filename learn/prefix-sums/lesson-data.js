// Our own lesson: prefix sums (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, A = [3, 1, 4, 1, 5, 9], P = [0, 3, 4, 8, 9, 14, 23];
  function rows(n, o) { o = o || {}; var p = P.map(function (v, i) { return i < n ? v : ""; }), pc = {}; for (var i = 0; i < 7; i++) pc[i] = i < n ? (o.pc && o.pc[i]) || "hit" : "ghost";
    return S(H.row(A, { title: "a", y: 56, w: 46, x: H.cx(7, 46) + 23, cls: o.ac, ptr: o.ap }), H.row(p, { kp: "p", title: "prefix (p[i] = sum of the first i items)", y: 170, w: 46, x: H.cx(7, 46), cls: pc, ptr: o.pp }), o.note ? H.note("n", 262, o.note) : null); }
  var scenes = [
    S(H.row(A, { title: "Sum of a[1..4]? Add 4 numbers", cls: { 1: "in", 2: "in", 3: "in", 4: "in" }, note: "1 + 4 + 1 + 5 = 11. Ask 1,000 times → slow" })),
    rows(1, { note: "p[0] = 0: the sum of nothing" }),
    rows(2, { ac: { 0: "in" }, pc: { 1: "hit cur" }, note: "p[1] = p[0] + a[0] = 3" }),
    rows(4, { ac: { 2: "in" }, pc: { 3: "hit cur" }, note: "Each new box: previous total + next item" }),
    rows(7, { note: "Built once, in one pass: O(n)" }),
    rows(7, { ac: { 1: "in", 2: "in", 3: "in", 4: "in" }, pc: { 1: "bad", 5: "hit cur" }, pp: { R: 5, L: 1 }, note: "sum(1..4) = p[5] − p[1] = 14 − 3 = 11" }),
    rows(7, { note: "Every range question now takes O(1)" })
  ];
  scenes[1].line = [2]; scenes[2].line = [3, 4]; scenes[3].line = [3, 4]; scenes[5].line = [6, 7];
  return {
    id: "prefix-sums", course: "dsa:1:0", topics: { dsa: ["Prefix sums"] }, scenes: scenes,
    vintro: "Prefix sums, in one minute. Answer any range total in a single step.",
    code: ["build(a):", "  p = [0] * (n + 1)", "  for i from 0 to n - 1:", "    p[i + 1] = p[i] + a[i]", "", "range_sum(L, R):     # a[L] + ... + a[R]", "  return p[R + 1] - p[L]"],
    en: { title: "Prefix sums: range totals in O(1)", crumb: "Data Structures & Algorithms › Arrays and strings › Prefix sums", codeh: "Pseudocode",
      desc: "A free animated lesson on prefix sums: build running totals once, then answer any range sum with one subtraction.",
      end: "You can answer range questions instantly. Watch for \"sum of a sub-array\" in interview questions.",
      steps: [
        { v: "What is the sum of items one to four? Adding them each time is fine once. But if you are asked a thousand times, it gets slow.", h: "The slow way adds every time", t: "c", b: "<p>Question: the sum from index 1 to 4. Adding the four numbers is easy once. But if 1,000 such questions come in, each one costs up to n additions.</p>", say: "Many range questions → slow." },
        { v: "Build a second row of running totals. Box zero is zero, the sum of nothing.", h: "Start the running totals", t: "t", b: "<p>Make a new array <b>p</b>, one longer than a. <code>p[i]</code> is the sum of the first i items. <code>p[0] = 0</code>.</p>", say: "p[0] = 0." },
        { v: "Each box is the previous box plus the next item. Zero plus three is three.", h: "Add one item at a time", t: "t", b: "<p><code>p[1] = p[0] + a[0] = 0 + 3 = 3</code>. So p[1] is the total of the first 1 item.</p>", say: "p[1] = 3." },
        { v: "Keep going. Three plus one is four, four plus four is eight.", h: "Keep going", t: "t", b: "<p>Every box reuses the box before it, so each one is a single addition.</p>", say: "Previous total + next item." },
        { v: "The whole row is built in one pass. That is O of n, done only once.", h: "Built once", t: "k", b: "<p>The prefix array is ready after one pass: <b>O(n)</b> time and O(n) extra memory.</p>", say: "One pass: O(n)." },
        { v: "Now the sum from one to four is p of five minus p of one. Fourteen minus three is eleven. One subtraction.", h: "Any range = one subtraction", t: "k", b: "<p>p[5] is the sum of items 0 to 4. p[1] is the sum of item 0. Subtract, and only items 1 to 4 are left: <code>14 − 3 = 11</code>.</p>", say: "p[R+1] − p[L]." },
        { v: "Every range question now takes O of one. The same trick works for 2D grids and for counting sub-arrays with a given sum.", h: "Where it is used", t: "k", b: "<p>Range sums, \"sub-array sum equals k\" (prefix sums plus a hash map), averages over a window, and 2D prefix sums for grids.</p>", note: "Watch the off-by-one: p has n + 1 boxes, and p[0] = 0.", say: "Range questions → O(1) each." }
      ] }
  };
})();
