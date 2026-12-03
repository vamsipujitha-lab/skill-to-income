// Our own lesson: scope and storage classes (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function sc(g, locs, note, out) { return S(H.box("gz", 20, 16, "", { w: 440, h: 96, c: "ghost" }), H.text("gl", 30, 22, "global / static: lives the whole program", "", 400), H.mem(g, { x: 150, y: 46, w: 80, h: 34 }),
    H.box("lz", 20, 124, "", { w: 440, h: 100, c: "ghost" }), H.text("ll", 30, 132, "stack: locals, born and destroyed with each call", "", 420), H.mem(locs, { x: 150, y: 158, w: 80, h: 34 }), out ? H.out(out, { y: 240 }) : null, H.note("n", out ? 296 : 240, note)); }
  var scenes = [
    sc([["total", "total", 0]], [], "A global is visible to every function. Use sparingly"),
    sc([["total", "total", 0]], [["x", "x", 5, "", "in"]], "A local exists only inside its function (or { } block)"),
    sc([["total", "total", 0]], [], "When the function returns, x is gone"),
    sc([["total", "total", 0], ["calls", "static calls", 1, "", "hit"]], [], "static local: keeps its value between calls", "count() → 1"),
    sc([["total", "total", 0], ["calls", "static calls", 3, "", "hit"]], [], "3 calls later it remembers: 3", "count() → 3"),
    sc([["total", "total", 0]], [["x", "x (inner)", 9, "", "bad"]], "Same name in an inner block hides the outer one: avoid it")
  ];
  scenes[0].line = [1]; scenes[1].line = [3, 4]; scenes[3].line = [7, 8, 9]; scenes[4].line = [8, 9];
  return {
    id: "c-scope", course: "c:1:0", topics: { c: ["Scope and storage classes"] }, scenes: scenes,
    vintro: "Scope and storage classes in C, in one minute.",
    code: ["int total = 0;                 // global: whole program", "void f(void) {", "    int x = 5;                 // local: only inside f", "}                              // x is destroyed here", "", "int count(void) {", "    static int calls = 0;      // created once, kept between calls", "    calls++;", "    return calls;", "}"],
    en: { title: "Scope and storage classes", crumb: "C Programming › Basics › Scope and storage classes", codeh: "C",
      desc: "A free animated lesson on scope and lifetime in C: global, local and static variables, and where each one lives.",
      end: "Prefer locals, pass values in and out, and use static only when a function must remember something.",
      steps: [
        { v: "A global variable is declared outside every function. Every function can see it, and it lives for the whole program.", h: "Global variables", t: "c", b: "<p>Easy to use, but any function can change it, which makes bugs hard to track. Use them sparingly.</p>", say: "Visible everywhere." },
        { v: "A local variable is declared inside a function. It only exists while that function runs.", h: "Local variables", t: "k", b: "<p><b>Scope</b> = where a name can be used. A local's scope is its function or <code>{ }</code> block.</p>", say: "Only inside f." },
        { v: "When the function returns, its local variables are destroyed.", h: "Lifetime ends", t: "t", b: "<p>Locals live on the stack and vanish on return. Their next call starts fresh.</p>", say: "x is gone." },
        { v: "A static local variable is created once, and keeps its value between calls.", h: "static locals", t: "k", b: "<p><code>static int calls = 0;</code> is initialised once. Its scope is still the function, but it lives as long as the program.</p>", say: "Remembers between calls." },
        { v: "After three calls, it remembers three.", h: "It keeps counting", t: "t", b: "<p>Useful for counters and caches inside one function. (static on a global means \"only visible in this file\".)</p>", say: "count() → 3." },
        { v: "An inner variable with the same name hides the outer one. This is called shadowing, and it causes confusing bugs.", h: "Shadowing", t: "k", b: "<p>Use different names. <code>-Wshadow</code> makes the compiler warn you.</p>", say: "Avoid reusing names." }
      ] }
  };
})();
