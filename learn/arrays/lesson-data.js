// Our own lesson: arrays and dynamic arrays (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function A(keys, vals, o) { return H.row(vals, Object.assign({ keys: keys }, o || {})); }
  var scenes = [
    S(A(["a", "b", "c", "d"], [7, 3, 9, 4], { title: "An array: boxes side by side in memory", note: "Each box has a number: its index, starting at 0" })),
    S(A(["a", "b", "c", "d"], [7, 3, 9, 4], { cls: { 2: "hit cur" }, ptr: { "a[2]": 2 }, note: "Jump straight to box 2 → O(1)" })),
    S(A(["n", "a", "b", "c", "d"], [5, 7, 3, 9, 4], { cls: { 0: "hit", 1: "in", 2: "in", 3: "in", 4: "in" }, note: "Insert at the front: everyone shifts right → O(n)" })),
    S(A(["n", "b", "c", "d"], [5, 3, 9, 4], { cls: { 1: "in", 2: "in", 3: "in" }, note: "Delete box 1: everyone after it shifts left → O(n)" })),
    S(A(["n", "b", "c", "d"], [5, 3, 9, 4], { title: "Full! Capacity 4", y: 56 }), H.row(["", "", "", "", "", "", "", ""], { kp: "e", y: 170, idx: false, w: 44, cls: { 0: "ghost", 1: "ghost", 2: "ghost", 3: "ghost", 4: "ghost", 5: "ghost", 6: "ghost", 7: "ghost" } }), H.note("t2", 226, "A dynamic array makes a new array twice as big")),
    S(H.row(["", "", "", "", "", "", "", ""], { kp: "e", y: 170, idx: false, w: 44, cls: { 0: "ghost", 1: "ghost", 2: "ghost", 3: "ghost", 4: "ghost", 5: "ghost", 6: "ghost", 7: "ghost" } }), A(["n", "b", "c", "d", "f"], [5, 3, 9, 4, 6], { y: 170, w: 44, x: H.cx(8, 44), idx: false, cls: { 4: "hit" } }), H.note("t2", 226, "…copies everything across, then adds 6"), H.note("t3", 60, "Copying is rare, so append is O(1) on average")),
    S(H.text("s1", 40, 30, "Read a[i]  →  O(1)", "an-title", 400), H.text("s2", 40, 64, "Append at the end  →  O(1) on average", "an-title", 400), H.text("s3", 40, 98, "Insert or delete in the middle  →  O(n)", "an-title", 400), H.text("s4", 40, 132, "Search an unsorted array  →  O(n)", "an-title", 400))
  ];
  scenes[1].line = [2]; scenes[2].line = [3]; scenes[3].line = [4]; scenes[4].line = [5]; scenes[5].line = [5];
  return {
    id: "arrays", course: "dsa:1:0", topics: { dsa: ["Arrays and dynamic arrays"], c: ["Arrays"] }, scenes: scenes,
    vintro: "Arrays and dynamic arrays, in one minute.",
    code: ["a = [7, 3, 9, 4]", "x = a[2]            # O(1)", "a.insert(0, 5)      # everyone shifts: O(n)", "a.pop(1)            # the rest shift back: O(n)", "a.append(6)         # O(1) on average"],
    en: { title: "Arrays and dynamic arrays", crumb: "Data Structures & Algorithms › Arrays and strings › Arrays", codeh: "Pseudocode (Python style)",
      desc: "A free animated lesson on arrays: why reading is O(1), why inserting is O(n), and how a dynamic array grows.",
      end: "You know what is fast and slow in an array. That decides which data structure to use in every interview question.",
      steps: [
        { v: "An array is a row of boxes, side by side in memory. Each box has an index, starting from zero.", h: "Boxes side by side", t: "c", b: "<p>An <b>array</b> stores items next to each other in memory. Each box has an <b>index</b>: 0, 1, 2 and so on.</p>", say: "Index starts at 0, not 1." },
        { v: "Because the boxes are side by side, the computer can jump straight to any index. Reading a of two is one step: O of one.", h: "Reading is instant", t: "k", b: "<p>The computer knows where box 0 starts and how big each box is, so it calculates where box 2 is and jumps there. <b>O(1)</b>, whatever the size.</p>", say: "a[2] = 9 in one step." },
        { v: "Inserting at the front is slow. Every item must shift one place to the right to make room. That is O of n.", h: "Inserting is slow", t: "t", b: "<p>To put 5 at the front, every item must move one place right first. With a million items, that is a million moves: <b>O(n)</b>.</p>", say: "Everyone shifts right." },
        { v: "Deleting from the middle is the same. Every item after it shifts left to close the gap.", h: "Deleting is slow too", t: "t", b: "<p>Removing box 1 leaves a hole, so every item after it shifts left. Again <b>O(n)</b>. Removing the <b>last</b> item is O(1): nothing has to move.</p>", say: "Everyone after it shifts left." },
        { v: "A plain array has a fixed size. When a dynamic array, like a Python list or a Java ArrayList, is full, it makes a new array twice as big.", h: "When the array is full", t: "c", b: "<p>A plain array has a <b>fixed size</b>. Python lists, Java <code>ArrayList</code> and C++ <code>vector</code> are <b>dynamic arrays</b>: when they are full, they make a new array, usually twice as big.</p>", say: "New array, double the size." },
        { v: "It copies everything across, then adds the new item. Copying happens rarely, so appending is O of one on average.", h: "Copy, then add", t: "k", b: "<p>All items are copied into the bigger array, then 6 is added. The copy costs O(n), but it happens only when the size doubles, so <b>on average append is O(1)</b>. This is called <b>amortised</b> O(1).</p>", say: "Append is O(1) on average." },
        { v: "Remember: reading is O of one, appending is O of one on average, and inserting, deleting or searching in the middle is O of n.", h: "The cheat sheet", t: "k", b: "<p>Use an array when you read by index a lot and add at the end. If you insert at the front a lot, use a <b>deque</b> or a <b>linked list</b>. If you search by value a lot, use a <b>hash set</b>.</p>", say: "Pick the structure by the operation you do most." }
      ] }
  };
})();
