// Our own lesson: pointer arithmetic (animated pointer gliding along an array).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, A = [10, 20, 30, 40, 50];
  function g(i, o) { o = o || {}; var c = {}; c[i] = "cur in"; var cells = H.row(A, { cls: o.cls || c, idx: false, title: o.title, y: 70 });
    cells.nodes.forEach(function (n) { var k = n.k.split(":")[1]; if (/^\d+$/.test(k)) n.sub = "0x" + (100 + 4 * k).toString(16); });
    return S(cells, H.text("p", H.cellX(i, { x: H.cx(5) }) - 12, 140, i < 5 ? "▲ p" : "▲ p (past the end)", "an-ptr", 120), H.note("n", 190, o.note)); }
  var scenes = [
    g(0, { title: "int a[5]; int *p = a;", note: "An array name works like a pointer to its first box" }),
    g(1, { title: "p + 1", note: "p + 1 moves one INT (4 bytes), not one byte" }),
    g(3, { title: "*(p + 3) = 40  ·  same as a[3]", note: "a[i] is just *(a + i)" }),
    g(4, { title: "loop: for (p = a; p < a + 5; p++)", cls: { 0: "hit", 1: "hit", 2: "hit", 3: "hit", 4: "cur in" }, note: "Walk an array by moving a pointer" }),
    g(5, { title: "p == a + 5", cls: { 0: "hit", 1: "hit", 2: "hit", 3: "hit", 4: "hit" }, note: "One past the end: OK to compare, NOT OK to read" }),
    S(H.text("t1", 30, 30, "q − p = number of elements between them", "an-title", 440), H.text("t2", 30, 64, "sizeof(a) inside main = 20; inside a function = 8 (a pointer)", "an-title", 440), H.text("t3", 30, 98, "So pass the length with the array", "an-title", 440))
  ];
  scenes[0].line = [1, 2]; scenes[1].line = [3]; scenes[2].line = [4]; scenes[3].line = [5, 6];
  return {
    id: "c-pointer-arith", course: "c:2:0", topics: { c: ["Pointer arithmetic"] }, scenes: scenes,
    vintro: "Pointer arithmetic in C, in one minute.",
    code: ["int a[5] = {10, 20, 30, 40, 50};", "int *p = a;                 // same as &a[0]", "p + 1                       // address of a[1] (+4 bytes)", "*(p + 3)                    // 40, same as a[3]", "for (p = a; p < a + 5; p++)", "    printf(\"%d \", *p);", "void show(int *arr, int n); // arrays decay to pointers: pass n too"],
    en: { title: "Pointer arithmetic: moving through memory", crumb: "C Programming › Arrays, strings, pointers › Pointer arithmetic", codeh: "C",
      desc: "A free animated lesson on pointer arithmetic in C: p + 1 moves by one element, a[i] is *(a + i), and staying inside the array.",
      end: "Arrays and pointers are close cousins. Keep every pointer between the first box and one past the end.",
      steps: [
        { v: "An array name works like a pointer to its first element. Int star p equals a.", h: "Arrays and pointers", t: "c", b: "<p><code>p = a</code> is the same as <code>p = &amp;a[0]</code>. The addresses above each box go up by 4: each int is 4 bytes.</p>", say: "p → a[0]." },
        { v: "Adding one to a pointer moves it by one element, here four bytes, not by one byte.", h: "p + 1 = next element", t: "k", b: "<p>The compiler multiplies by the element size: <code>p + 1</code> is 0x104 for ints, 0x101 for chars.</p>", say: "+1 element = +4 bytes." },
        { v: "Star of p plus three reads the fourth element. In fact, a of i is just short for star of a plus i.", h: "a[i] = *(a + i)", t: "k", b: "<p>That is why indexes start at 0: a[0] is <code>*(a + 0)</code>.</p>", say: "*(p + 3) = 40." },
        { v: "You can walk an array by moving a pointer forward.", h: "Walking with a pointer", t: "t", b: "<p><code>for (p = a; p &lt; a + 5; p++)</code> visits every element. String functions work this way, stopping at <code>'\\0'</code>.</p>", say: "p++ each round." },
        { v: "A pointer one past the end may be compared, but must never be read.", h: "Stay inside", t: "k", b: "<p>Reading <code>*p</code> past the end is <b>undefined behaviour</b>: garbage, a crash, or a security bug.</p>", say: "Compare, don't read." },
        { v: "Subtracting pointers gives the number of elements between them. Inside a function an array becomes a pointer, so always pass its length too.", h: "Two more facts", t: "k", b: "<p><code>sizeof</code> an array parameter gives the pointer size (8), not the array size. Pass <code>n</code> along with the array.</p>", say: "Pass the length." }
      ] }
  };
})();
