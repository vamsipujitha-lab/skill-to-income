// Our own lesson: pointers and functions, passing by reference (animated swap).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function sc(a, b, fr, note, o) { o = o || {}; var parts = [H.box("mz", 20, 150, "", { w: 440, h: 96, c: "ghost" }), H.text("ml", 30, 154, "main()", "an-title", 100), H.mem([["a", "a", a, "0x100", o.ac || ""], ["b", "b", b, "0x104", o.bc || ""]], { x: 140, y: 172, w: 80, h: 40 })];
    if (fr) { parts.push(H.box("fz", 20, 20, "", { w: 440, h: 96, c: "ghost" }), H.text("fl", 30, 24, fr.name, "an-title", 120), H.mem(fr.vars, { x: 140, y: 42, w: 80, h: 40 })); }
    var s = S.apply(null, parts.concat([H.note("n", 260, note)]));
    (o.arrows || []).forEach(function (e) { s.edges.push({ a: "m:" + e[0], b: "m:" + e[1], c: "hot" }); });
    return s; }
  var scenes = [
    sc(1, 2, null, "Goal: a function that swaps two variables"),
    sc(1, 2, { name: "bad_swap(x, y)", vars: [["x", "x", 2, "", "bad"], ["y", "y", 1, "", "bad"]] }, "Pass by value: x and y are COPIES. Swapping them…"),
    sc(1, 2, null, "…does nothing to a and b. The copies are gone"),
    sc(1, 2, { name: "swap(&a, &b)", vars: [["x", "x", "0x100", "", "in"], ["y", "y", "0x104", "", "in"]] }, "Pass the ADDRESSES: x points to a, y points to b", { arrows: [["x", "a"], ["y", "b"]] }),
    sc(2, 1, { name: "swap(&a, &b)", vars: [["x", "x", "0x100", "", "in"], ["y", "y", "0x104", "", "in"]] }, "*x = *y … writes straight into a and b", { arrows: [["x", "a"], ["y", "b"]], ac: "hit", bc: "hit" }),
    sc(2, 1, null, "a = 2, b = 1. Also used to return more than one value")
  ];
  scenes[1].line = [1, 2]; scenes[3].line = [4, 5, 9]; scenes[4].line = [6, 7]; 
  return {
    id: "c-pass-ref", course: "c:2:0", topics: { c: ["Pointers and functions"] }, scenes: scenes,
    vintro: "Pointers and functions in C, in one minute. The swap example.",
    code: ["void bad_swap(int x, int y) {      // copies", "    int t = x; x = y; y = t;", "}", "void swap(int *x, int *y) {        // addresses", "    int t = *x;", "    *x = *y;", "    *y = t;", "}", "swap(&a, &b);                      // pass the addresses"],
    en: { title: "Pointers and functions: pass by reference", crumb: "C Programming › Arrays, strings, pointers › Pointers and functions", codeh: "C",
      desc: "A free animated lesson on passing pointers to functions in C: why a plain swap fails and how passing addresses fixes it.",
      end: "When a function must change the caller's variable, pass its address. scanf works exactly this way.",
      steps: [
        { v: "We want a function that swaps two variables, a and b.", h: "Swap a and b", t: "c", b: "<p>A classic: write <code>swap</code> so that after the call, a = 2 and b = 1.</p>", say: "a = 1, b = 2." },
        { v: "If we pass a and b directly, the function gets copies, x and y. It swaps the copies.", h: "Copies get swapped", t: "t", b: "<p>C passes <b>by value</b>: x and y are new variables holding copies.</p>", say: "x, y swapped." },
        { v: "When it returns, the copies disappear. a and b did not change.", h: "Nothing changed", t: "k", b: "<p>This is the bug in <code>bad_swap</code>: it only ever touched its own copies.</p>", say: "a, b unchanged." },
        { v: "Instead, pass the addresses of a and b. Now x points to a, and y points to b.", h: "Pass addresses", t: "k", b: "<p><code>swap(&amp;a, &amp;b)</code>. The parameters are pointers: <code>int *x, int *y</code>.</p>", say: "x → a, y → b." },
        { v: "Writing through the pointers, star x equals star y, changes a and b themselves.", h: "Write through them", t: "k", b: "<p><code>*x</code> is a, <code>*y</code> is b. Swapping through them swaps the originals.</p>", say: "a and b swapped." },
        { v: "Now a is two and b is one. This trick is also how a function returns more than one value.", h: "Done", t: "k", b: "<p>Also used for big structs (pass a pointer instead of copying) and output parameters. Use <code>const int *</code> when the function should only read.</p>", say: "a = 2, b = 1." }
      ] }
  };
})();
