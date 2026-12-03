// Our own lesson: memory bugs in C (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function bug(title, parts, note) { return S(H.note("t", 10, title), parts, H.note("n", 220, note)); }
  var scenes = [
    bug("1. Memory leak", { nodes: [{ k: "p", s: "box", x: 40, y: 80, w: 90, h: 40, t: "0x9b0", c: "wide in", sub: "p" }, { k: "b1", s: "box", x: 220, y: 60, w: 110, h: 40, t: "block 1", c: "wide bad" }, { k: "b2", s: "box", x: 220, y: 120, w: 110, h: 40, t: "block 2", c: "wide hit" }], edges: [{ a: "p", b: "b2", c: "hot" }] }, "p = malloc(…) again before free → block 1 is lost forever"),
    bug("2. Dangling pointer (use after free)", { nodes: [{ k: "p", s: "box", x: 40, y: 80, w: 90, h: 40, t: "0x9b0", c: "wide bad", sub: "p" }, { k: "b2", s: "box", x: 220, y: 80, w: 110, h: 40, t: "freed", c: "wide ghost" }], edges: [{ a: "p", b: "b2", c: "hot" }] }, "free(p); then *p = 5 → writes into memory you gave away"),
    bug("3. Buffer overflow", H.row([1, 2, 3, 4, "!!"], { y: 90, cls: { 4: "bad" }, ptr: { "a[4]": 4 } }), "int a[4]; a[4] = 9 → writes past the end"),
    bug("4. Double free", { nodes: [{ k: "f1", s: "box", x: 60, y: 80, w: 150, h: 40, t: "free(p);", c: "code" }, { k: "f2", s: "box", x: 260, y: 80, w: 150, h: 40, t: "free(p);", c: "code bad" }] }, "Freeing twice corrupts the heap → crash"),
    bug("5. Uninitialised values", H.mem([["x", "int x;", "garbage", "", "bad"]], { y: 80, w: 120 }), "Reading before setting gives random results"),
    bug("How to avoid them", { nodes: [{ k: "r1", s: "label", x: 40, y: 60, w: 420, h: 24, t: "free once, then p = NULL", c: "an-title" }, { k: "r2", s: "label", x: 40, y: 94, w: 420, h: 24, t: "check every index against the size", c: "an-title" }, { k: "r3", s: "label", x: 40, y: 128, w: 420, h: 24, t: "initialise every variable", c: "an-title" }, { k: "r4", s: "label", x: 40, y: 162, w: 420, h: 24, t: "run Valgrind or -fsanitize=address", c: "an-title" }] }, "Tools find what eyes miss")
  ];
  scenes[0].line = [1, 2]; scenes[1].line = [3, 4]; scenes[2].line = [5, 6]; scenes[3].line = [7]; scenes[4].line = [8];
  return {
    id: "c-memory-bugs", course: "c:2:0", topics: { c: ["Memory bugs"] }, scenes: scenes,
    vintro: "The five classic memory bugs in C, in one minute.",
    code: ["char *p = malloc(100);", "p = malloc(200);          // LEAK: first block lost", "free(p);", "p[0] = 'x';               // USE AFTER FREE", "int a[4];", "a[4] = 9;                 // OVERFLOW: valid indexes are 0..3", "free(p); free(p);         // DOUBLE FREE", "int x; printf(\"%d\", x);  // UNINITIALISED"],
    en: { title: "Memory bugs: leaks, dangling pointers, overflows", crumb: "C Programming › Arrays, strings, pointers › Memory bugs", codeh: "Buggy C",
      desc: "A free animated lesson on the five classic C memory bugs: leaks, use-after-free, buffer overflows, double free and uninitialised values.",
      end: "These bugs cause most C crashes and many security holes. Use the tools in the next lesson to catch them.",
      steps: [
        { v: "A memory leak happens when you lose the last pointer to a block before freeing it. That memory can never be used again.", h: "Leak", t: "k", b: "<p>Reassigning <code>p</code> without freeing the old block leaks it. Long-running programs (servers) slowly run out of memory.</p>", say: "Block 1 is lost." },
        { v: "A dangling pointer still points to memory that was freed. Using it corrupts memory that may now belong to something else.", h: "Use after free", t: "k", b: "<p>After <code>free(p)</code>, set <code>p = NULL</code> so a mistake crashes immediately instead of corrupting data silently.</p>", say: "p points to freed memory." },
        { v: "A buffer overflow writes past the end of an array. An array of four has indexes zero to three only.", h: "Buffer overflow", t: "k", b: "<p>C does not check bounds. Off-by-one loops (<code>i &lt;= n</code>) are the usual cause, and attackers exploit them.</p>", say: "a[4] is out of bounds." },
        { v: "Freeing the same block twice corrupts the memory manager, and usually crashes.", h: "Double free", t: "t", b: "<p>Setting the pointer to NULL after free prevents this: <code>free(NULL)</code> is safe.</p>", say: "Free once only." },
        { v: "Reading a variable before giving it a value gives random results.", h: "Uninitialised values", t: "t", b: "<p>Local variables and malloc'd memory start as garbage. Initialise them, or use calloc.</p>", say: "Garbage in, garbage out." },
        { v: "Free once and set to NULL, check indexes, initialise everything, and run Valgrind or the address sanitiser.", h: "Prevention", t: "k", b: "<p>Compile with <code>-Wall -g -fsanitize=address</code> while developing; it reports most of these bugs with a line number.</p>", say: "Let tools check." }
      ] }
  };
})();
