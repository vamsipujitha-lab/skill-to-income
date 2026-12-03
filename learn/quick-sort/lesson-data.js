// Our own lesson: quick sort (animated). Items glide to their side of the pivot.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, V = { a: 7, b: 2, c: 9, d: 4, e: 3, f: 8, g: 5 };
  function R(order, cls, note, ptr) { return S(H.row(order.map(function (k) { return V[k]; }), { keys: order, cls: cls, ptr: ptr, title: "Quick sort", note: note })); }
  var scenes = [
    R(["a", "b", "c", "d", "e", "f", "g"], { 6: "cur win" }, "Pick a pivot: the last item, 5", { pivot: 6 }),
    R(["b", "d", "e", "g", "a", "c", "f"], { 0: "in", 1: "in", 2: "in", 3: "hit cur", 4: "bad", 5: "bad", 6: "bad" }, "Partition: smaller left, bigger right"),
    R(["b", "d", "e", "g", "a", "c", "f"], { 0: "in", 1: "in", 2: "in", 3: "hit", 4: "out", 5: "out", 6: "out" }, "5 is in its final place. Now sort the left part", { pivot: 2 }),
    R(["b", "e", "d", "g", "a", "c", "f"], { 0: "hit", 1: "hit", 2: "hit", 3: "hit", 4: "in", 5: "in", 6: "cur win" }, "Left done: 2 3 4. Right part: pivot 8", { pivot: 6 }),
    R(["b", "e", "d", "g", "a", "f", "c"], { 0: "hit", 1: "hit", 2: "hit", 3: "hit", 4: "hit", 5: "hit", 6: "hit" }, "Sorted: 2 3 4 5 7 8 9"),
    R(["b", "e", "d", "g", "a", "f", "c"], { 6: "cur bad" }, "Already sorted + last-item pivot → one side empty → O(n²)", { pivot: 6 }),
    S(H.text("t1", 40, 30, "Average: O(n log n), and very fast in practice", "an-title", 420), H.text("t2", 40, 64, "Sorts in place: O(log n) extra memory", "an-title", 420), H.text("t3", 40, 98, "Worst case O(n²): pick a random pivot", "an-title", 420), H.text("t4", 40, 132, "Not stable; partition idea → Quickselect", "an-title", 420))
  ];
  scenes[0].line = [3]; scenes[1].line = [4, 5]; scenes[2].line = [6]; scenes[3].line = [6]; scenes[5].line = [3];
  return {
    id: "quick-sort", course: "dsa:1:1", topics: { dsa: ["Quick sort"] }, scenes: scenes,
    vintro: "Quick sort, in one minute. Pick a pivot, split around it, repeat.",
    code: ["quick_sort(a, lo, hi):", "  if lo >= hi: return", "  pivot = a[hi]", "  p = partition(a, lo, hi)   # smaller left, bigger right", "  # now a[p] == pivot is in its final place", "  quick_sort(a, lo, p - 1); quick_sort(a, p + 1, hi)"],
    en: { title: "Quick sort: split around a pivot", crumb: "Data Structures & Algorithms › Sorting and searching › Quick sort", codeh: "Pseudocode",
      desc: "A free animated lesson on quick sort: pick a pivot, move smaller items left and bigger ones right, and see why pivot choice matters.",
      end: "You know how quick sort works and how to avoid its worst case. Partition is also the key to Quickselect (k-th largest).",
      steps: [
        { v: "Quick sort picks one item as the pivot. Here we pick the last item, five.", h: "Pick a pivot", t: "c", b: "<p>Choose one item as the <b>pivot</b>. The simplest choice is the last item: 5.</p>", say: "Pivot = 5." },
        { v: "Partition: every item smaller than five moves to the left, every bigger item to the right. Five lands in between.", h: "Partition", t: "k", b: "<p>Walk through the list once. Items smaller than 5 go left (blue), bigger go right (red), and 5 lands between them. One pass: O(n).</p>", say: "Smaller | 5 | bigger." },
        { v: "Five is now exactly where it belongs in the sorted list. It never moves again. Now sort the left part the same way.", h: "The pivot is done", t: "k", b: "<p>Everything left of 5 is smaller and everything right is bigger, so 5 is in its <b>final place</b>. Repeat on each side (recursion).</p>", say: "5 never moves again." },
        { v: "The left part, two four three, sorts to two three four. Now the right part, with pivot eight.", h: "Recurse on both sides", t: "t", b: "<p>The left part becomes 2 3 4. The right part 7 9 8 uses pivot 8.</p>", say: "Left done. Right next." },
        { v: "Seven goes left of eight, nine goes right. Everything is sorted.", h: "Sorted", t: "t", b: "<p>7 | 8 | 9. All parts are done: 2 3 4 5 7 8 9.</p>", say: "2 3 4 5 7 8 9." },
        { v: "The danger: if the list is already sorted and we always pick the last item, one side is always empty. That makes quick sort O of n squared.", h: "The worst case", t: "t", b: "<p>On a sorted list, the last item is the biggest, so every partition puts everything on one side. n levels instead of log n: <b>O(n²)</b>. Fix: pick a <b>random</b> pivot (or the middle of three).</p>", say: "Bad pivot → O(n²)." },
        { v: "On average quick sort is O of n log n and very fast, and it sorts in place. It is not stable.", h: "Quick sort vs merge sort", t: "k", b: "<p>Average <b>O(n log n)</b>, sorts <b>in place</b>, and is usually faster than merge sort in practice. It is <b>not stable</b>. Many library sorts mix quick sort with insertion sort and heap sort.</p>", say: "Fast on average, in place." }
      ] }
  };
})();
