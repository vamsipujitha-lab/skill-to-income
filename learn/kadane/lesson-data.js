// Our own lesson: Kadane's algorithm (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, A = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
  // cur = best sum ending here, best = best seen
  var cur = [-2, 1, -2, 4, 3, 5, 6, 1, 5], best = [-2, 1, 1, 4, 4, 5, 6, 6, 6];
  function at(i, o) { o = o || {}; var c = {}, start = o.from == null ? i : o.from; for (var j = 0; j < A.length; j++) c[j] = j > i ? "" : j >= start && j <= i ? "win" : "out"; if (o.best) for (j = 3; j <= 6; j++) c[j] = "hit";
    return S(H.row(A, { w: 44, gap: 6, cls: c, ptr: i >= 0 ? { i: i } : {}, title: "Biggest sum of a block of neighbours" }),
      H.text("c", 40, 160, "running sum here = " + (i >= 0 ? cur[i] : "–"), "an-title", 300), H.text("b", 40, 190, "best so far = " + (i >= 0 ? best[i] : "–"), "an-title", 300), o.note ? H.note("n", 228, o.note) : null); }
  var scenes = [at(-1, { note: "Brute force tries every block: O(n²)" }), at(1, { from: 1, note: "-2 + 1 is worse than just 1 → start again at 1" }), at(2, { from: 1, note: "1 + (-3) = -2: still keep it, it might grow" }), at(3, { from: 3, note: "-2 + 4 < 4 → drop the past, start at 4" }), at(6, { from: 3, note: "4 -1 2 1 = 6: new best" }), at(8, { from: 3, note: "Never beats 6. Answer: 6" }), at(8, { best: 1, note: "One pass, O(n) time, O(1) memory" })];
  scenes[1].line = [3, 4]; scenes[3].line = [3]; scenes[4].line = [4]; scenes[6].line = [5];
  return {
    id: "kadane", course: "dsa:1:0", topics: { dsa: ["Kadane's algorithm"] }, scenes: scenes,
    vintro: "Kadane's algorithm, in one minute. The biggest sum of neighbours in one pass.",
    code: ["max_subarray(a):", "  cur = best = a[0]", "  for x in a[1:]:", "    cur = max(x, cur + x)   # extend or restart", "    best = max(best, cur)", "  return best"],
    en: { title: "Kadane's algorithm: maximum sub-array sum", crumb: "Data Structures & Algorithms › Arrays and strings › Kadane's algorithm", codeh: "Pseudocode",
      desc: "A free animated lesson on Kadane's algorithm: find the biggest sum of a block of neighbours in one pass.",
      end: "You can find the maximum sub-array in O(n). It is one of the most asked array questions.",
      steps: [
        { v: "Find the block of neighbours with the biggest sum. Trying every block works, but it is O of n squared.", h: "The question", t: "c", b: "<p>Find the <b>sub-array</b> (a block of neighbours) with the largest sum. Trying every start and end is O(n²). Kadane does it in one pass.</p>", say: "Try every block → O(n²)." },
        { v: "Keep a running sum. At each item, ask: is it better to add this item to the running sum, or to start fresh from here? Minus two plus one is worse than one, so start again.", h: "Extend or start again?", t: "k", b: "<p>Walk left to right keeping <b>cur</b>, the best sum of a block that <b>ends here</b>. At each item: <code>cur = max(x, cur + x)</code>. If the past only drags you down, drop it.</p>", say: "Past is negative → start fresh." },
        { v: "One plus minus three is minus two. That is still better than minus three alone, so keep going.", h: "Keep the running sum", t: "t", b: "<p><code>max(-3, 1 + -3) = -2</code>. The running sum is negative now, which is a sign to restart soon.</p>", say: "cur = -2." },
        { v: "Minus two plus four is less than four. So drop everything before, and start a new block at four.", h: "Drop a negative past", t: "t", b: "<p>A negative running sum can only make the next block smaller, so start again at 4.</p>", say: "Start again at 4." },
        { v: "Four, minus one, two, one. The running sum reaches six. That is the new best.", h: "A new best", t: "t", b: "<p>The block 4, -1, 2, 1 adds up to <b>6</b>. Keep <b>best</b>, the largest cur seen so far.</p>", say: "best = 6." },
        { v: "The rest never beats six. So the answer is six.", h: "Finish the walk", t: "t", b: "<p>-5 pulls the sum down to 1, then 4 brings it to 5. Neither beats 6.</p>", say: "Answer: 6." },
        { v: "One pass, O of n time, and only two numbers of memory. If every number is negative, the answer is the largest single number.", h: "Why interviewers love it", t: "k", b: "<p><b>O(n)</b> time, <b>O(1)</b> memory. Start with <code>cur = best = a[0]</code> so an all-negative array still works.</p>", note: "To return the block itself, remember the index where cur last restarted.", say: "O(n) time, O(1) memory." }
      ] }
  };
})();
