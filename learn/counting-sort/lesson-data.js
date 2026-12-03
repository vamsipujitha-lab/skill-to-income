// Our own lesson: counting and radix sort (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, A = [3, 1, 4, 1, 0, 3, 1];
  function C(n, o) { o = o || {}; var cnt = [0, 0, 0, 0, 0]; for (var i = 0; i < n; i++) cnt[A[i]]++;
    var ac = {}; for (i = 0; i < A.length; i++) ac[i] = i < n ? "out" : ""; if (n > 0 && n <= A.length && !o.done) ac[n - 1] = "cur in";
    var parts = [H.row(A, { title: "Values from 0 to 4", y: 50, cls: o.done ? {} : ac }), H.row(cnt, { kp: "c", title: "count[v] = how many times v appears", y: 160, w: 52, cls: n > 0 && !o.done ? (function () { var c = {}; c[A[n - 1]] = "hit cur"; return c; })() : {} })];
    if (o.out) parts.push(H.row(o.out, { kp: "o", y: 260, idx: false, cls: (function () { var c = {}; o.out.forEach(function (_, i) { c[i] = "hit"; }); return c; })() }));
    if (o.note) parts.push(H.note("n", o.out ? 320 : 250, o.note));
    return S.apply(null, parts); }
  var scenes = [
    C(0, { note: "Small whole numbers? Count them instead of comparing" }),
    C(1, { note: "3 → count[3] + 1" }),
    C(4, { note: "Each value adds 1 to its box" }),
    C(7, { done: 1, note: "Counts: one 0, three 1s, no 2, two 3s, one 4" }),
    C(7, { done: 1, out: [0, 1, 1, 1, 3, 3, 4], note: "Write each value count times: sorted!" }),
    S(H.row([32, 15, 21, 13], { keys: ["a", "b", "c", "d"], title: "Radix sort: by the last digit first" }), H.note("n", 140, "Ones digits: 2, 5, 1, 3")),
    S(H.row([21, 32, 13, 15], { keys: ["c", "a", "d", "b"], title: "After sorting by ones digit" }), H.note("n", 140, "Then by the tens digit (keeping order)")),
    S(H.row([13, 15, 21, 32], { keys: ["d", "b", "c", "a"], title: "After sorting by tens digit", cls: { 0: "hit", 1: "hit", 2: "hit", 3: "hit" } }), H.note("n", 140, "Sorted, with no comparisons at all"))
  ];
  scenes[1].line = [2, 3]; scenes[2].line = [2, 3]; scenes[4].line = [4, 5];
  return {
    id: "counting-sort", course: "dsa:1:1", topics: { dsa: ["Counting and radix sort"] }, scenes: scenes,
    vintro: "Counting sort and radix sort, in one minute. Sorting without comparing.",
    code: ["counting_sort(a, k):          # values from 0 to k", "  count = [0] * (k + 1)", "  for x in a: count[x] += 1", "  out = []", "  for v from 0 to k: add v to out count[v] times", "  return out"],
    en: { title: "Counting sort and radix sort", crumb: "Data Structures & Algorithms › Sorting and searching › Counting and radix sort", codeh: "Pseudocode",
      desc: "A free animated lesson on counting sort and radix sort: sort small whole numbers in O(n + k) without comparing them.",
      end: "When values are small whole numbers, counting beats comparing. Remember it for marks, ages and digits.",
      steps: [
        { v: "When the values are small whole numbers, you do not need to compare them. You can count them.", h: "Count, don't compare", t: "c", b: "<p>Comparison sorts can never beat O(n log n). But if values are small whole numbers (marks out of 100, ages, digits), we can simply <b>count</b> them.</p>", say: "Values 0 to 4." },
        { v: "Read the first value, three. Add one to box three of the count array.", h: "Count each value", t: "t", b: "<p>Make <code>count</code> with one box per possible value. For each item, add 1 to its box.</p>", say: "count[3] = 1." },
        { v: "Keep going. Each value adds one to its own box.", h: "Keep counting", t: "t", b: "<p>Each item is read once and adds 1 to one box. One pass over the input: O(n).</p>", say: "One pass." },
        { v: "Now the counts say: one zero, three ones, no two, two threes, and one four.", h: "All counted", t: "t", b: "<p>The count array is a summary of the whole input.</p>", say: "1 3 0 2 1." },
        { v: "Write each value as many times as it was counted. The list is sorted. That is O of n plus k, where k is the range of values.", h: "Write them out", t: "k", b: "<p>Walk the count array from 0 to k and write each value <code>count[v]</code> times. Total <b>O(n + k)</b>. Great when k is small; bad when values go up to a billion.</p>", say: "O(n + k)." },
        { v: "Radix sort handles bigger numbers digit by digit. First sort by the last digit.", h: "Radix sort: digit by digit", t: "c", b: "<p>For larger numbers, sort by one digit at a time using a stable counting sort, starting from the <b>last</b> digit.</p>", say: "Ones digits first." },
        { v: "After the ones digit, sort by the tens digit, keeping the earlier order for ties.", h: "Then the tens digit", t: "t", b: "<p>The sort on each digit must be <b>stable</b>: equal digits keep their previous order. That is what makes the final result correct.</p>", say: "Now the tens digit." },
        { v: "After the last digit, the list is sorted, without a single comparison.", h: "Sorted", t: "k", b: "<p>d digits × O(n + 10) each: <b>O(d × n)</b>. Used for fixed-length keys like phone numbers, dates and IDs.</p>", say: "13 15 21 32." }
      ] }
  };
})();
