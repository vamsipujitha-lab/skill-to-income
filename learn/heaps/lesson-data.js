// Our own lesson: heaps and priority queues (animated). Values keep their key so swaps glide.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  // heap as list of [key, value]
  function hp(list, cls, note) { var vals = list.map(function (x) { return x[1]; }), keys = list.map(function (x) { return x[0]; }), c = {};
    list.forEach(function (x, i) { if (cls && cls[x[0]]) c[i] = cls[x[0]]; });
    return S(H.tree(vals, { keys: keys, cls: c, lv: 58 }), H.row(vals, { keys: keys, kp: "arr", y: 248, cls: c, title: "stored as an array" }), H.note("n", 318, note)); }
  var h0 = [["a", 1], ["b", 3], ["c", 5], ["d", 4], ["e", 6]];
  var scenes = [
    hp(h0, { a: "hit" }, "Min-heap: every parent ≤ its children. Smallest on top"),
    hp(h0.concat([["f", 2]]), { f: "cur in" }, "Push 2: add at the end of the array"),
    hp([["a", 1], ["b", 3], ["f", 2], ["d", 4], ["e", 6], ["c", 5]], { f: "cur in", c: "in" }, "2 < 5 (its parent) → swap: bubble up"),
    hp([["a", 1], ["b", 3], ["f", 2], ["d", 4], ["e", 6], ["c", 5]], { f: "hit" }, "2 > 1 → stop. O(log n)"),
    hp([["c", 5], ["b", 3], ["f", 2], ["d", 4], ["e", 6]], { c: "cur bad" }, "Pop the min (1): move the last item to the top"),
    hp([["f", 2], ["b", 3], ["c", 5], ["d", 4], ["e", 6]], { f: "hit", c: "in" }, "Sift down: swap with the smaller child. O(log n)"),
    hp([["f", 2], ["b", 3], ["c", 5], ["d", 4], ["e", 6]], {}, "Children of i: 2i+1, 2i+2 · parent: (i−1)//2")
  ];
  scenes[1].line = [2]; scenes[2].line = [3]; scenes[4].line = [5]; scenes[5].line = [6];
  return {
    id: "heaps", course: "dsa:3:1", topics: { dsa: ["Heaps and priority queues"] }, scenes: scenes,
    vintro: "Heaps and priority queues, in one minute.",
    code: ["push(x):", "  add x at the end of the array", "  while x < its parent: swap x with its parent     # bubble up", "pop():", "  top = a[0]; move the last item to a[0]", "  while it is bigger than a child: swap with the smaller child   # sift down", "  return top"],
    en: { title: "Heaps and priority queues", crumb: "Data Structures & Algorithms › Heaps and greedy › Heaps and priority queues", codeh: "Pseudocode",
      desc: "A free animated lesson on heaps: how a min-heap keeps the smallest item on top, push with bubble-up, pop with sift-down, all in O(log n).",
      end: "Whenever a question says \"smallest/largest so far\" or \"next most urgent\", think heap.",
      steps: [
        { v: "A min heap is a tree where every parent is smaller than or equal to its children. So the smallest value is always on top.", h: "Smallest on top", t: "c", b: "<p>The only rule: <b>parent ≤ children</b>. Reading the minimum is O(1). It is stored as a plain array, level by level.</p>", say: "Min = 1, on top." },
        { v: "To push two, add it at the end of the array, which is the next free spot in the tree.", h: "Push: add at the end", t: "t", b: "<p>New items go in the next free position, keeping the tree complete.</p>", say: "2 joins at the end." },
        { v: "Two is smaller than its parent, five, so they swap. This is called bubbling up.", h: "Bubble up", t: "k", b: "<p>While the new item is smaller than its parent, swap them.</p>", say: "Swap 2 and 5." },
        { v: "Two is bigger than one, so it stops. At most log n swaps.", h: "Stop when in order", t: "t", b: "<p>The tree has height log n, so push is <b>O(log n)</b>.</p>", say: "Done in O(log n)." },
        { v: "To pop the minimum, take the top, and move the last item into its place.", h: "Pop: move the last to the top", t: "t", b: "<p>Remove 1 and put the last item (5) at the root. The rule is now broken at the top.</p>", say: "5 moves to the top." },
        { v: "Sift down. Swap five with its smaller child, until it is smaller than both children.", h: "Sift down", t: "k", b: "<p>Swap with the <b>smaller</b> child so the new parent is the smallest of the three. Pop is <b>O(log n)</b>.</p>", say: "Swap with the smaller child." },
        { v: "Because the tree is complete, it fits in an array. The children of i are two i plus one and two i plus two.", h: "No pointers needed", t: "k", b: "<p>Children of index i: <code>2i+1</code> and <code>2i+2</code>; parent: <code>(i−1)//2</code>. Python: <code>heapq</code>. Java: <code>PriorityQueue</code>. C++: <code>priority_queue</code> (a max-heap by default).</p>", say: "Just an array." }
      ] }
  };
})();
