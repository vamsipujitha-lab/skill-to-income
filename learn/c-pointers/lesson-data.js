// Our own lesson: pointers in C (animated memory and arrows).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function m(xv, p, o) { o = o || {}; var items = [["x", "x", xv, "0x100", o.xc || ""]]; if (p) items.push(["p", "p", p, "0x200", o.pc || "in"]);
    var sc = S(H.mem(items, { title: o.title, w: 100, gap: 80 }), H.note("n", 170, o.note)); if (p === "0x100") sc.edges.push({ a: "m:p", b: "m:x", c: o.ec || "hot" }); return sc; }
  var scenes = [
    m(10, null, { title: "int x = 10;", note: "Every variable lives at an address in memory" }),
    m(10, null, { title: "&x  →  0x100", xc: "cur in", note: "& gives the ADDRESS of a variable" }),
    m(10, "0x100", { title: "int *p = &x;", note: "A pointer is a variable that stores an address. p points to x" }),
    m(10, "0x100", { title: "*p  →  10", xc: "hit", note: "* follows the arrow: read the value at that address" }),
    m(25, "0x100", { title: "*p = 25;", xc: "hit cur", note: "Writing through p changes x itself" }),
    m(25, "NULL", { title: "p = NULL;", pc: "bad", note: "NULL = points nowhere. Check before using *p" }),
    S(H.text("t1", 30, 30, "&x   address of x", "an-title", 440), H.text("t2", 30, 64, "int *p   p holds the address of an int", "an-title", 440), H.text("t3", 30, 98, "*p   the value p points to", "an-title", 440), H.text("t4", 30, 132, "Uninitialised pointer → random address → crash", "an-title", 440))
  ];
  scenes[0].line = [1]; scenes[1].line = [2]; scenes[2].line = [3]; scenes[3].line = [4]; scenes[4].line = [5]; scenes[5].line = [6, 7];
  return {
    id: "c-pointers", course: "c:2:0", topics: { c: ["Pointers"] }, scenes: scenes,
    vintro: "Pointers in C, in one minute.",
    code: ["int x = 10;", "printf(\"%p\\n\", (void *)&x);   // the address of x", "int *p = &x;                   // p points to x", "printf(\"%d\\n\", *p);            // 10", "*p = 25;                       // x is now 25", "p = NULL;                      // points nowhere", "if (p != NULL) { … }           // always check"],
    en: { title: "Pointers: variables that hold addresses", crumb: "C Programming › Arrays, strings, pointers › Pointers", codeh: "C",
      desc: "A free animated lesson on C pointers: addresses with &, pointer variables, following them with *, and NULL.",
      end: "Draw boxes and arrows for every pointer question. & makes an arrow, * follows it.",
      steps: [
        { v: "Every variable lives somewhere in memory, at an address. x holds ten, at address one hundred hex.", h: "Variables have addresses", t: "c", b: "<p>Memory is a long row of numbered bytes. x's 4 bytes start at address <code>0x100</code> (the numbers are just an example).</p>", say: "x = 10 at 0x100." },
        { v: "The ampersand operator gives the address of a variable.", h: "& = address of", t: "k", b: "<p><code>&amp;x</code> is 0x100. You have used this already in <code>scanf(\"%d\", &amp;x)</code>.</p>", say: "&x = 0x100." },
        { v: "A pointer is a variable that stores an address. int star p equals ampersand x: p now points to x.", h: "A pointer variable", t: "k", b: "<p><code>int *p</code> means \"p holds the address of an int\". p itself lives at its own address (0x200).</p>", say: "p → x." },
        { v: "Star p follows the arrow, and reads the value at that address: ten.", h: "* = follow the arrow", t: "k", b: "<p>This is called <b>dereferencing</b>. <code>*p</code> is just another name for x.</p>", say: "*p = 10." },
        { v: "Writing through the pointer, star p equals twenty five, changes x itself.", h: "Change x through p", t: "t", b: "<p>This is how functions change the caller's variables, and how linked lists and trees are built.</p>", say: "x is now 25." },
        { v: "NULL means the pointer points nowhere. Following a NULL pointer crashes the program, so check first.", h: "NULL", t: "k", b: "<p>Set pointers to <code>NULL</code> when they have nothing to point to, and check <code>p != NULL</code> before <code>*p</code>.</p>", say: "Check for NULL." },
        { v: "Ampersand makes an arrow. Star follows it. And never use a pointer you did not set.", h: "The rules", t: "k", b: "<p>An uninitialised pointer holds a random address: using it is a crash or silent corruption. Initialise every pointer.</p>", say: "& makes, * follows." }
      ] }
  };
})();
