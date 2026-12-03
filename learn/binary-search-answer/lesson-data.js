// Our own lesson: binary search on the answer (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, K = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  // hours needed at speed k for piles 3 6 7 11
  function hours(k) { return [3, 6, 7, 11].reduce(function (a, p) { return a + Math.ceil(p / k); }, 0); }
  function R(o) { var c = {}; K.forEach(function (k, i) { c[i] = o.show && o.show.indexOf(k) >= 0 ? (hours(k) <= 8 ? "hit" : "bad") : (k < o.lo || k > o.hi ? "out" : ""); if (k === o.mid) c[i] += " cur"; });
    var p = {}; if (o.lo) p.lo = o.lo - 1; if (o.hi) p.hi = o.hi - 1; if (o.mid) p.mid = o.mid - 1;
    return S(H.row(K, { w: 36, gap: 5, cls: c, ptr: o.ptrs === false ? {} : p, title: "Speed k (bananas per hour)", idx: false }), H.text("pl", 40, 150, "Piles: 3 6 7 11   ·   limit: 8 hours", "an-title", 400), o.note ? H.note("n", 186, o.note) : null); }
  var scenes = [
    R({ lo: 1, hi: 11, ptrs: false, note: "Smallest speed that finishes in 8 hours?" }),
    R({ lo: 1, hi: 11, show: K, ptrs: false, note: "Too slow (red) … then fast enough (green): a yes/no line" }),
    R({ lo: 1, hi: 11, mid: 6, show: [6], note: "k = 6 → 1+1+2+2 = 6 hours ✓ → try slower: hi = 6" }),
    R({ lo: 1, hi: 6, mid: 3, show: [6, 3], note: "k = 3 → 1+2+3+4 = 10 hours ✗ → lo = 4" }),
    R({ lo: 4, hi: 6, mid: 5, show: [6, 3, 5], note: "k = 5 → 8 hours ✓ → hi = 5" }),
    R({ lo: 4, hi: 5, mid: 4, show: [6, 3, 5, 4], note: "k = 4 → 8 hours ✓ → hi = 4. lo = hi → answer 4" }),
    R({ lo: 4, hi: 4, show: [4], ptrs: false, note: "4 checks instead of 11. Check costs O(n) → O(n log max)" })
  ];
  scenes[2].line = [3, 4, 5]; scenes[3].line = [6]; scenes[4].line = [5]; scenes[5].line = [7];
  return {
    id: "binary-search-answer", course: "dsa:1:1", topics: { dsa: ["Binary search on answer"] }, scenes: scenes,
    vintro: "Binary search on the answer, in one minute.",
    code: ["min_speed(piles, limit):", "  lo, hi = 1, max(piles)", "  while lo < hi:", "    mid = (lo + hi) // 2", "    if hours(mid) <= limit: hi = mid      # fast enough: try slower", "    else: lo = mid + 1                    # too slow", "  return lo"],
    en: { title: "Binary search on the answer", crumb: "Data Structures & Algorithms › Sorting and searching › Binary search on answer", codeh: "Pseudocode",
      desc: "A free animated lesson on binary search on the answer: when \"smallest value that works\" becomes a fast search over possible answers.",
      end: "Spot the pattern: \"minimum or maximum value such that…\". Search the answers, not the array.",
      steps: [
        { v: "Four piles of bananas must be eaten in eight hours. What is the slowest speed that still finishes in time?", h: "A question with a hidden search", t: "c", b: "<p>Piles 3, 6, 7, 11. Each hour you eat up to <b>k</b> bananas from one pile. What is the <b>smallest k</b> that finishes in 8 hours?</p>", say: "Smallest k that works?" },
        { v: "Each speed is either too slow or fast enough. And once a speed works, every faster speed works too. That is a sorted line of no's then yes's.", h: "No, no, no… yes, yes, yes", t: "k", b: "<p>If speed k works, any faster speed works too. So the answers look like <b>✗ ✗ ✗ ✓ ✓ ✓</b>. We want the first ✓. That is a binary search over the answers 1…11.</p>", say: "Find the first green." },
        { v: "Try the middle, six. It needs six hours, which is fine. So the answer is six or smaller.", h: "Try the middle", t: "t", b: "<p>k = 6 needs 1 + 1 + 2 + 2 = 6 hours ≤ 8 ✓. The answer is 6 or less: <code>hi = 6</code>.</p>", say: "6 works → go lower." },
        { v: "Try three. It needs ten hours. Too slow. So the answer is above three.", h: "Too slow", t: "t", b: "<p>k = 3 needs 10 hours ✗. Everything slower fails too: <code>lo = 4</code>.</p>", say: "3 fails → go higher." },
        { v: "Five works, in exactly eight hours.", h: "Narrowing down", t: "t", b: "<p>k = 5 needs 1 + 2 + 2 + 3 = 8 hours ✓. Fast enough, so try slower: <code>hi = 5</code>.</p>", say: "5 works." },
        { v: "Four also works. Now low equals high, so the answer is four.", h: "The answer", t: "k", b: "<p>k = 4 needs 1 + 2 + 2 + 3 = 8 hours ✓: <code>hi = 4</code>. Now lo = hi = 4: that is the smallest speed that works.</p>", say: "Answer: 4." },
        { v: "Four checks instead of eleven. Each check costs O of n, so the total is O of n times log of the largest answer.", h: "When to use it", t: "k", b: "<p>Look for <b>\"minimum/maximum value such that …\"</b> with a yes/no check that gets easier as the value grows: ship within D days, split an array, Koko eating bananas, aggressive cows.</p>", say: "Search the answers, not the array." }
      ] }
  };
})();
