// Our own lesson: interval problems (animated bars on a number line).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, U = 24, X0 = 20;
  function bar(k, a, b, row, c) { return { k: "iv:" + k, s: "box", x: X0 + a * U, y: 40 + row * 46, w: (b - a) * U, h: 36, t: a + "–" + b, c: "sm " + (c || "") }; }
  function axis() { var n = []; for (var i = 0; i <= 18; i += 2) n.push({ k: "ax" + i, s: "label", x: X0 + i * U - 15, y: 236, w: 30, h: 16, t: i, c: "an-idx" }); return { nodes: n }; }
  function sc(bars, note) { return S({ nodes: bars }, axis(), H.note("n", 262, note)); }
  var scenes = [
    sc([bar("a", 8, 10, 0), bar("b", 1, 3, 1), bar("c", 15, 18, 2), bar("d", 2, 6, 3)], "Merge overlapping intervals"),
    sc([bar("b", 1, 3, 0), bar("d", 2, 6, 1), bar("a", 8, 10, 2), bar("c", 15, 18, 3)], "Step 1: sort by start"),
    sc([bar("b", 1, 3, 0, "in"), bar("d", 2, 6, 1, "in"), bar("a", 8, 10, 2), bar("c", 15, 18, 3)], "2 ≤ 3: overlaps the last one → merge"),
    sc([bar("b", 1, 6, 0, "hit"), bar("a", 8, 10, 2), bar("c", 15, 18, 3)], "[1,3] + [2,6] → [1,6]"),
    sc([bar("b", 1, 6, 0, "hit"), bar("a", 8, 10, 0, "hit"), bar("c", 15, 18, 0, "hit")], "8 > 6 → no overlap, start a new one. Result: [1,6] [8,10] [15,18]"),
    sc([bar("p", 1, 4, 0, "hit"), bar("q", 3, 5, 1, "bad"), bar("r", 5, 8, 0, "hit"), bar("s", 9, 12, 0, "hit")], "Most meetings in one room: sort by END, take each that fits"),
    sc([bar("p", 1, 4, 0), bar("q", 3, 5, 1), bar("r", 5, 8, 0), bar("s", 9, 12, 0)], "Sorting costs O(n log n); the sweep is O(n)")
  ];
  scenes[1].line = [2]; scenes[2].line = [4, 5]; scenes[3].line = [5]; scenes[4].line = [6];
  return {
    id: "intervals", course: "dsa:3:1", topics: { dsa: ["Interval problems"] }, scenes: scenes,
    vintro: "Interval problems, in one minute. Merge and schedule.",
    code: ["merge(intervals):", "  sort by start", "  out = [first interval]", "  for [s, e] in the rest:", "    if s <= out[-1].end: out[-1].end = max(out[-1].end, e)   # overlap", "    else: out.append([s, e])", "  return out"],
    en: { title: "Interval problems: merge and schedule", crumb: "Data Structures & Algorithms › Heaps and greedy › Interval problems", codeh: "Pseudocode",
      desc: "A free animated lesson on interval problems: sort, then merge overlapping intervals, and pick the most meetings that fit in one room.",
      end: "Almost every interval question starts by sorting, by start or by end. Decide which one first.",
      steps: [
        { v: "Each bar is a time interval, like a meeting. Some overlap. Merge the overlapping ones.", h: "Overlapping meetings", t: "c", b: "<p>Intervals: [8,10] [1,3] [15,18] [2,6]. Merge those that overlap.</p>", say: "Merge overlaps." },
        { v: "First, sort the intervals by their start time.", h: "Sort by start", t: "k", b: "<p>After sorting, any overlap can only be with the <b>last</b> interval we kept. O(n log n).</p>", say: "Sorted by start." },
        { v: "Two to six starts before one to three ends, so they overlap.", h: "Does it overlap?", t: "t", b: "<p>Overlap if the new start ≤ the end of the last kept interval: 2 ≤ 3.</p>", say: "2 ≤ 3 → overlap." },
        { v: "Merge them into one to six, by taking the larger end.", h: "Merge", t: "t", b: "<p>Keep the earlier start and the <b>larger</b> end: [1, 6].</p>", say: "[1, 6]." },
        { v: "Eight to ten starts after six, so it is a new interval. The result is one to six, eight to ten, and fifteen to eighteen.", h: "No overlap → new interval", t: "k", b: "<p>8 > 6, so start a new one. One pass after sorting: [1,6] [8,10] [15,18].</p>", say: "3 intervals." },
        { v: "A different question: fit the most meetings in one room. Sort by end time, and take every meeting that starts after the last one ended. This greedy choice is always optimal.", h: "Most meetings in one room", t: "k", b: "<p>Sort by <b>end</b> time and take each meeting that starts after the last chosen one ends. Finishing early leaves the most room for the rest: a provably correct greedy.</p>", say: "Sort by end, take what fits." },
        { v: "Sorting costs n log n, and the sweep is one pass. That is the shape of most interval solutions.", h: "The pattern", t: "k", b: "<p>Sort (by start to merge; by end to schedule) + one sweep. For \"how many rooms are needed\", use a min-heap of end times.</p>", say: "Sort + sweep." }
      ] }
  };
})();
