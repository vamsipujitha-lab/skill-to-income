// Our own lesson: top-K problems with a size-K min-heap (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, IN = [5, 1, 9, 3, 7, 8];
  function st(i, heap, note, o) { o = o || {}; var c = {}; for (var j = 0; j < IN.length; j++) c[j] = j < i ? "out" : j === i ? "cur in" : "";
    var hv = heap.slice().sort(function (a, b) { return a - b; }), hc = {}; hv.forEach(function (v, j) { if (o.hit === v) hc[j] = "hit"; if (j === 0) hc[j] = (hc[j] || "") + " win"; });
    return S(H.row(IN, { title: "Stream of numbers · keep the 3 largest", cls: c }), H.row(hv, { kp: "h", keys: hv.map(String), y: 170, title: "min-heap of size 3 (top = smallest kept)", cls: hc, idx: false }), o.out != null ? H.box("h:" + o.out, 400, 170, o.out, { c: "bad" }) : null, H.note("n", 250, note)); }
  var scenes = [
    st(0, [5], "Push until the heap holds 3 numbers"),
    st(2, [5, 1, 9], "Heap full: 1 5 9. Its top (1) is the smallest of the best 3"),
    st(3, [5, 3, 9], "3 > top 1 → pop 1, push 3", { out: 1, hit: 3 }),
    st(4, [5, 7, 9], "7 > top 3 → replace", { out: 3, hit: 7 }),
    st(5, [7, 8, 9], "8 > top 5 → replace. Answer: 7 8 9", { out: 5, hit: 8 }),
    st(6, [7, 8, 9], "O(n log k) time, O(k) memory: fine for huge streams")
  ];
  scenes[0].line = [3]; scenes[2].line = [4, 5]; scenes[4].line = [6];
  return {
    id: "top-k", course: "dsa:3:1", topics: { dsa: ["Top-K problems"] }, scenes: scenes,
    vintro: "Top K problems, in one minute.",
    code: ["top_k(nums, k):", "  heap = []                     # a min-heap", "  for x in nums:", "    push x", "    if len(heap) > k: pop the smallest", "  return heap                   # the k largest"],
    en: { title: "Top-K problems with a heap", crumb: "Data Structures & Algorithms › Heaps and greedy › Top-K problems", codeh: "Pseudocode",
      desc: "A free animated lesson on top-K problems: keep the K largest numbers of a stream with a small min-heap, in O(n log k).",
      end: "K largest → min-heap of size K. K smallest → max-heap of size K. K closest → heap by distance.",
      steps: [
        { v: "To keep the three largest numbers of a long stream, use a small min heap that never holds more than three.", h: "Keep only K", t: "c", b: "<p>Sorting everything is O(n log n) and needs all the data. A <b>min-heap of size K</b> keeps just the K best seen so far.</p>", say: "Heap of size 3." },
        { v: "When the heap is full, its top is the smallest of the best three. That is the number to beat.", h: "The top is the bar to beat", t: "k", b: "<p>Why a <b>min</b>-heap for the <b>largest</b>? Because its top is the weakest of the kept numbers, the one to throw out first.</p>", say: "Beat 1 to get in." },
        { v: "Three beats one, so pop one and push three.", h: "Replace the weakest", t: "t", b: "<p>New number bigger than the top → pop the top, push the new one. Otherwise ignore it.</p>", say: "3 in, 1 out." },
        { v: "Seven beats three. Replace again.", h: "Keep going", t: "t", b: "<p>Each step costs O(log k) because the heap has only k items.</p>", say: "7 in, 3 out." },
        { v: "Eight beats five. The heap now holds seven, eight and nine: the three largest.", h: "The answer", t: "t", b: "<p>After the whole stream, the heap holds the 3 largest: 7, 8, 9.</p>", say: "7 8 9." },
        { v: "This runs in O of n log k, with only k items in memory. It even works on data too big to fit in memory.", h: "Why it scales", t: "k", b: "<p><b>O(n log k)</b> time, <b>O(k)</b> memory. For K smallest, use a max-heap. For \"K most frequent\", count first with a hash map, then heap the counts.</p>", say: "O(n log k)." }
      ] }
  };
})();
