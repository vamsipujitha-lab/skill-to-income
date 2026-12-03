// Our own lesson: reversing and merging linked lists (animated arrows flip).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, X = function (i) { return 30 + i * 105; };
  function rev2(n, note) { // n links flipped so far
    var nodes = [], edges = [];
    [1, 2, 3, 4].forEach(function (v, i) { nodes.push({ k: "r" + v, s: "box", x: X(i), y: 80, w: 52, h: 44, t: v, c: i < n ? "hit" : i === n ? "cur in" : "" }); });
    for (var i = 1; i < 4; i++) { if (i + 1 <= n) edges.push({ a: "r" + (i + 1), b: "r" + i, c: "ok" }); else if (i > n) edges.push({ a: "r" + i, b: "r" + (i + 1) }); }  // node i (1-based) done → points back
    nodes.push({ k: "pp", s: "label", x: n > 0 ? X(n - 1) - 4 : X(0) - 4, y: 132, w: 60, h: 18, t: n > 0 ? "prev" : "prev = null", c: "an-ptr" });
    if (n < 4) nodes.push({ k: "pc", s: "label", x: X(n) - 4, y: 152, w: 60, h: 18, t: "curr", c: "an-ptr" });
    return S({ nodes: nodes, edges: edges, h: 180 }, H.note("n", 190, note)); }
  var A = [1, 4, 6], B = [2, 3, 7];
  function mrg(taken, note) { var nodes = [], edges = [], out = [], ia = 0, ib = 0;
    while (out.length < taken) { if (ib >= B.length || (ia < A.length && A[ia] < B[ib])) out.push("a" + A[ia++]); else out.push("b" + B[ib++]); }
    A.forEach(function (v, i) { var k = "a" + v, j = out.indexOf(k); nodes.push({ k: k, s: "box", x: j >= 0 ? 15 + j * 76 : 60 + i * 80, y: j >= 0 ? 170 : 30, w: 50, h: 40, t: v, c: j >= 0 ? "hit" : i === ia ? "cur in" : "" }); });
    B.forEach(function (v, i) { var k = "b" + v, j = out.indexOf(k); nodes.push({ k: k, s: "box", x: j >= 0 ? 15 + j * 76 : 60 + i * 80, y: j >= 0 ? 170 : 95, w: 50, h: 40, t: v, c: j >= 0 ? "hit" : i === ib ? "cur in" : "" }); });
    for (var i = 1; i < out.length; i++) edges.push({ a: out[i - 1], b: out[i], c: "ok" });
    nodes.push({ k: "la", s: "label", x: 0, y: 40, w: 56, h: 20, t: "A", c: "an-title" }, { k: "lb", s: "label", x: 0, y: 105, w: 56, h: 20, t: "B", c: "an-title" });
    return S({ nodes: nodes, edges: edges, h: 220 }, H.note("n", 230, note)); }
  var scenes = [
    rev2(0, "Reverse 1→2→3→4. Keep prev, curr and next"),
    rev2(1, "Save next, point curr back to prev, move both on"),
    rev2(2, "Again: 2 now points to 1"),
    rev2(4, "Done: 4→3→2→1. prev is the new head"),
    mrg(0, "Merge two sorted lists A and B"),
    mrg(3, "Take the smaller front node each time: 1, 2, 3"),
    mrg(6, "1 2 3 4 6 7: O(n + m), no new nodes needed")
  ];
  scenes[0].line = [2]; scenes[1].line = [4, 5, 6, 7]; scenes[2].line = [4, 5, 6, 7]; scenes[3].line = [8];
  return {
    id: "reverse-merge", course: "dsa:2:1", topics: { dsa: ["Reversing and merging lists"] }, scenes: scenes,
    vintro: "Reversing and merging linked lists, in one minute.",
    code: ["reverse(head):", "  prev = null; curr = head", "  while curr:", "    nxt = curr.next       # 1. save the rest", "    curr.next = prev      # 2. flip the arrow", "    prev = curr           # 3. move prev", "    curr = nxt            # 4. move curr", "  return prev             # new head"],
    en: { title: "Reverse and merge linked lists", crumb: "Data Structures & Algorithms › Linked lists, stacks and queues › Reversing and merging lists", codeh: "Pseudocode",
      desc: "A free animated lesson on reversing a linked list by flipping arrows, and merging two sorted lists.",
      end: "These two are the most asked linked-list questions. Write them from memory once a week until they are automatic.",
      steps: [
        { v: "To reverse a linked list, we flip every arrow. We need three pointers: previous, current and next.", h: "Flip every arrow", t: "c", b: "<p>Reversing does not move nodes; it <b>flips each pointer</b>. Keep <code>prev</code> (starts as null), <code>curr</code> and a saved <code>next</code>.</p>", say: "prev, curr, next." },
        { v: "Save the next node, point current back to previous, then move both forward.", h: "One flip", t: "k", b: "<p>Order matters: <b>save next first</b>, otherwise flipping the arrow loses the rest of the list.</p>", say: "Save, flip, move." },
        { v: "Repeat. Two now points back to one.", h: "Repeat", t: "t", b: "<p>Each loop flips one arrow and moves one step. O(n) time, O(1) memory.</p>", say: "2 → 1." },
        { v: "When current falls off the end, previous is the new head. Four, three, two, one.", h: "The new head", t: "k", b: "<p>The loop ends when <code>curr</code> is null; <code>prev</code> points to the old last node, which is the new head.</p>", say: "4 → 3 → 2 → 1." },
        { v: "Now merge two sorted lists into one sorted list.", h: "Merge two sorted lists", t: "c", b: "<p>A and B are each sorted. Compare their front nodes.</p>", say: "Compare the fronts." },
        { v: "Take the smaller front node each time and attach it to the result. One, then two, then three.", h: "Take the smaller", t: "t", b: "<p>Start from a <b>dummy</b> node and keep a tail pointer. Attach the smaller front node, move that list on.</p>", say: "1, 2, 3." },
        { v: "When one list runs out, attach the rest of the other. O of n plus m, and no new nodes are needed.", h: "Attach the rest", t: "k", b: "<p>When one list is empty, link the remainder of the other in one step. <b>O(n + m)</b> time, O(1) extra memory. This is the merge step of merge sort.</p>", say: "1 2 3 4 6 7." }
      ] }
  };
})();
