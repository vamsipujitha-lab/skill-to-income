// Our own lesson: bubble, selection and insertion sort. Boxes keep their identity, so every swap is a visible slide.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var V = { a: 5, b: 1, c: 4, d: 2, e: 8 };
  function R(order, o) { o = o || {}; var cls = {}; (o.done || []).forEach(function (i) { cls[i] = "hit"; }); (o.cmp || []).forEach(function (i) { cls[i] = "cur in"; }); (o.out || []).forEach(function (i) { cls[i] = "out"; });
    return S(H.row(order.map(function (k) { return V[k]; }), { keys: order, cls: cls, ptr: o.ptr, title: o.title, x: H.cx(5), y: 56 }), o.note ? H.text("note", 0, 130, o.note, "an-title an-center", 480) : null); }
  var scenes = [
    R(["a", "b", "c", "d", "e"], { title: "Unsorted: 5 1 4 2 8" }),
    R(["b", "a", "c", "d", "e"], { cmp: [0, 1], note: "5 > 1 → swap" , line: [3, 4] }),
    R(["b", "c", "a", "d", "e"], { cmp: [1, 2], note: "5 > 4 → swap" }),
    R(["b", "c", "d", "a", "e"], { cmp: [2, 3], note: "5 > 2 → swap" }),
    R(["b", "c", "d", "a", "e"], { done: [4], cmp: [3], note: "5 < 8: no swap. 8 is in its final place" }),
    R(["b", "d", "c", "a", "e"], { done: [0, 1, 2, 3, 4], note: "Pass 2 swaps 4 and 2. Sorted!" }),
    R(["b", "c", "d", "a", "e"], { cmp: [1, 3], note: "Selection: find the smallest left, put it next" }),
    R(["b", "d", "c", "a", "e"], { done: [0], cmp: [1], note: "Insertion: slide 2 left until it fits" }),
    R(["b", "d", "c", "a", "e"], { done: [0, 1, 2, 3, 4], note: "All three: O(n²) comparisons" })
  ];
  scenes[1].line = [3, 4, 5]; scenes[2].line = [4, 5]; scenes[3].line = [4, 5]; scenes[4].line = [4]; scenes[5].line = [1, 2];
  return {
    id: "simple-sorts", course: "dsa:1:1", topics: { dsa: ["Bubble, selection, insertion sort"], c: ["Sorting and searching"] }, scenes: scenes,
    vintro: "Bubble, selection and insertion sort, in one minute.",
    code: ["bubble_sort(a):", "  repeat n - 1 times:", "    for i from 0 to n - 2:", "      if a[i] > a[i + 1]:", "        swap a[i] and a[i + 1]"],
    en: { title: "Bubble, selection and insertion sort", crumb: "Data Structures & Algorithms › Sorting and searching › Simple sorts", codeh: "Pseudocode",
      desc: "A free animated lesson on bubble, selection and insertion sort: watch every swap happen, and see why all three are O(n²).",
      end: "You now know the three simple sorts and why big lists need something faster. Next: merge sort.",
      steps: [
        { v: "Sorting puts things in order. The simple sorts only compare two items, and swap them if they are the wrong way round.", h: "Put 5 numbers in order", t: "c", b: "<p>Sorting puts items in order: marks, prices, names. The simplest sorts only ever <b>compare two items</b> and <b>swap</b> them if they are the wrong way round.</p>", say: "Goal: 1 2 4 5 8." },
        { v: "Bubble sort compares neighbours. Five is bigger than one, so they swap.", h: "Bubble sort: compare neighbours", t: "t", b: "<p>Look at the first two boxes: 5 and 1. 5 is bigger, so they swap.</p>", say: "5 > 1, so they swap." },
        { v: "Five is bigger than four. Swap again. The big number bubbles to the right.", h: "Keep walking right", t: "t", b: "<p>Now compare 5 and 4. Wrong order again: swap. The big number keeps moving right, like a bubble rising.</p>", say: "5 > 4, swap again." },
        { v: "Five is bigger than two. Swap.", h: "And again", t: "t", b: "<p>5 and 2: swap. 5 has now travelled three places.</p>", say: "5 > 2, swap." },
        { v: "Five and eight are in order. After one pass, the largest number is in its final place.", h: "The biggest is now at the end", t: "k", b: "<p>5 and 8 are already in order, so no swap. After one full pass, the <b>largest number (8) is in its final place</b>. Each pass fixes one more number at the end.</p>", say: "One pass = one number in place." },
        { v: "The second pass swaps four and two. Now the list is sorted.", h: "Pass 2 finishes the job", t: "t", b: "<p>The second pass swaps 4 and 2, and now everything is in order. If a pass makes <b>no swaps</b>, the list is sorted and you can stop early.</p>", say: "Sorted: 1 2 4 5 8." },
        { v: "Selection sort finds the smallest item left, and puts it next.", h: "Selection sort", t: "c", b: "<p>A different idea: look through the unsorted part, <b>select the smallest</b>, and swap it into the next position. Fewer swaps than bubble sort, but the same number of comparisons.</p>", say: "Find the smallest, put it next." },
        { v: "Insertion sort works like cards in your hand. Slide each new item left until it fits.", h: "Insertion sort", t: "c", b: "<p>Like sorting playing cards in your hand: take the next card and <b>slide it left</b> until the card before it is smaller. Very fast when the list is almost sorted.</p>", say: "Take the next one, insert it in place." },
        { v: "All three compare almost every pair. That is O of n squared, so use them only for small lists.", h: "Why they are slow", t: "k", b: "<p>All three compare roughly every pair: about n²/2 comparisons. For 100,000 items that is 5 billion. That is <b>O(n²)</b>.</p><p>They are still worth knowing: they are simple, use no extra memory, and insertion sort is great for small or nearly sorted lists.</p>", note: "Interview question: which simple sort is best for an almost-sorted list? Insertion sort: close to O(n)." , say: "O(n²): fine for small lists only." }
      ] },
  };
})();
