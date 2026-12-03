// Our own lesson: merge sort (animated). Every number is one box that travels down as the list splits and back up as it merges.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, V = { a: 6, b: 3, c: 8, d: 1, e: 5, f: 2 };
  // groups: [[keys...], ...] drawn on one level at height y
  function lv(groups, y, cls, kp) { var w = 44, g = 6, gg = 22, total = 0; groups.forEach(function (G) { total += G.length * (w + g) - g; }); total += gg * (groups.length - 1);
    var x = Math.round((480 - total) / 2), nodes = []; groups.forEach(function (G) { G.forEach(function (k) { nodes.push({ k: "v:" + k, s: "box", x: x, y: y, w: w, h: w, t: V[k], c: (cls && cls[k]) || "" }); x += w + g; }); x += gg - g; }); return { nodes: nodes }; }
  function all(c) { var o = {}; "abcdef".split("").forEach(function (k) { o[k] = c; }); return o; }
  var scenes = [
    S(lv([["a", "b", "c", "d", "e", "f"]], 40), H.note("n", 110, "Unsorted: 6 3 8 1 5 2")),
    S(lv([["a", "b", "c"], ["d", "e", "f"]], 110), H.note("n", 180, "Split into two halves")),
    S(lv([["a"], ["b"], ["c"], ["d"], ["e"], ["f"]], 180), H.note("n", 250, "Keep splitting: one item is already sorted")),
    S(lv([["b", "a", "c"]], 110, all("hit")), lv([["d"], ["e"], ["f"]], 180), H.note("n", 250, "Merge back: left half → 3 6 8")),
    S(lv([["b", "a", "c"], ["d", "f", "e"]], 110, all("hit")), H.note("n", 180, "Right half → 1 2 5")),
    S(lv([["d", "f", "b", "e", "a", "c"]], 40, all("hit")), H.note("n", 110, "Merge: take the smaller front item each time → 1 2 3 5 6 8")),
    S(lv([["d", "f", "b", "e", "a", "c"]], 40, all("hit")), H.text("t1", 40, 120, "log n levels of splitting", "an-title", 400), H.text("t2", 40, 150, "each level merges n items", "an-title", 400), H.text("t3", 40, 180, "→ O(n log n), always. Extra memory O(n)", "an-title", 400))
  ];
  scenes[1].line = [3, 4]; scenes[2].line = [2]; scenes[3].line = [5]; scenes[5].line = [7, 8, 9, 10]; 
  return {
    id: "merge-sort", course: "dsa:1:1", topics: { dsa: ["Merge sort", "Divide and conquer"] }, scenes: scenes,
    vintro: "Merge sort, in one minute. Split, sort the halves, merge.",
    code: ["merge_sort(a):", "  if len(a) <= 1: return a", "  mid = len(a) // 2", "  left, right = merge_sort(a[:mid]), merge_sort(a[mid:])", "  return merge(left, right)", "", "merge(L, R):", "  out = []", "  while L and R: take the smaller of L[0] and R[0]", "  add whatever is left in L or R; return out"],
    en: { title: "Merge sort: split, then merge", crumb: "Data Structures & Algorithms › Sorting and searching › Merge sort", codeh: "Pseudocode",
      desc: "A free animated lesson on merge sort: watch the list split into single items and merge back in order, and see why it is O(n log n).",
      end: "You know the classic divide-and-conquer sort. The merge step alone is a common interview question.",
      steps: [
        { v: "Merge sort uses divide and conquer. Here are six unsorted numbers.", h: "Divide and conquer", t: "c", b: "<p>Instead of comparing every pair, merge sort <b>splits</b> the problem, solves the small parts, and <b>merges</b> the answers.</p>", say: "6 3 8 1 5 2." },
        { v: "Split the list into two halves.", h: "Split in half", t: "t", b: "<p>Cut the list in the middle. Each half is sorted by the same method (recursion).</p>", say: "Two halves." },
        { v: "Keep splitting until every part has one item. A single item is already sorted.", h: "Down to single items", t: "t", b: "<p>A list of one item is sorted by definition. This is the <b>base case</b>.</p>", say: "One item = sorted." },
        { v: "Now merge back up. The left half becomes three, six, eight.", h: "Merge the left half", t: "k", b: "<p>Merging two sorted lists is easy: look at the front of each, take the smaller, repeat.</p>", say: "3 6 8." },
        { v: "The right half becomes one, two, five.", h: "Merge the right half", t: "t", b: "<p>The same merge on the right side: 1 and 5 merge to 1 5, then with 2 to 1 2 5.</p>", say: "1 2 5." },
        { v: "Final merge. Compare the front items, three and one. Take one. Then three and two. Take two. And so on.", h: "The final merge", t: "k", b: "<p>Fronts 3 and 1 → take 1. Fronts 3 and 2 → take 2. Then 3, 5, 6, 8. Each item is touched once per level.</p>", say: "1 2 3 5 6 8." },
        { v: "There are log n levels, and each level does n work. So merge sort is always O of n log n. It needs O of n extra memory.", h: "Why O(n log n)", t: "k", b: "<p>Halving n items takes <b>log n</b> levels; each level merges all <b>n</b> items. Total <b>O(n log n)</b> in every case. It is <b>stable</b> (equal items keep their order) but needs O(n) extra memory.</p>", note: "Merge sort is the usual choice for linked lists and for sorting huge files that do not fit in memory.", say: "Always O(n log n)." }
      ] }
  };
})();
