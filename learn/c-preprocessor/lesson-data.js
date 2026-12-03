// Our own lesson: the C preprocessor (animated text replacement).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function two(before, after, note, c) { return S(H.out(before, { y: 30, h: 60, c: "tiny" }), H.box("arrow", 220, 100, "↓ preprocessor", { w: 140, h: 30, c: "sm ghost" }), H.out(after, { k: "after", y: 140, h: 60, c: "tiny " + (c || "hit") }), H.note("n", 230, note)); }
  var scenes = [
    two("#include <stdio.h>", "… the whole text of stdio.h …", "Runs BEFORE compiling: lines starting with # edit the source text"),
    two("#define MAX 100\nint a[MAX];", "int a[100];", "#define: find and replace, before the compiler sees it"),
    two("#define SQ(x) x * x\nSQ(2 + 3)", "2 + 3 * 2 + 3   → 11, not 25!", "Macro trap: it pastes text, not values", "bad"),
    two("#define SQ(x) ((x) * (x))\nSQ(2 + 3)", "((2 + 3) * (2 + 3))  → 25", "Fix: brackets around every use and the whole macro"),
    two("#ifdef DEBUG\n  printf(\"i = %d\\n\", i);\n#endif", "(removed unless compiled with -DDEBUG)", "Conditional compilation: debug-only code, platform code"),
    S(H.text("t1", 30, 30, "Prefer const and inline functions to macros", "an-title", 440), H.text("t2", 30, 64, "Use macros for include guards and #ifdef", "an-title", 440), H.text("t3", 30, 98, "See the result: gcc -E file.c", "an-title", 440))
  ];
  scenes[0].line = [1]; scenes[1].line = [2]; scenes[2].line = [3]; scenes[3].line = [4]; scenes[4].line = [5, 6, 7];
  return {
    id: "c-preprocessor", course: "c:3:0", topics: { c: ["Preprocessor"] }, scenes: scenes,
    vintro: "The C preprocessor, in one minute.",
    code: ["#include <stdio.h>             // paste a header", "#define MAX 100                // replace MAX with 100", "#define BAD_SQ(x) x * x        // BAD_SQ(2+3) = 11", "#define SQ(x) ((x) * (x))      // SQ(2+3) = 25", "#ifdef DEBUG", "    printf(\"i = %d\\n\", i);", "#endif                         // gcc -DDEBUG turns it on"],
    en: { title: "The preprocessor: #include, #define, #ifdef", crumb: "C Programming › Structs and files › Preprocessor", codeh: "C",
      desc: "A free animated lesson on the C preprocessor: #include, #define constants and macros, the macro bracket trap, and #ifdef.",
      end: "The preprocessor only edits text. When in doubt, look at its output with gcc -E.",
      steps: [
        { v: "Before compiling, the preprocessor handles every line that starts with a hash. Include pastes a whole header file in.", h: "Runs first", t: "c", b: "<p>The preprocessor is a text editor that runs automatically. <code>#include</code> copies the file's text in place.</p>", say: "# lines first." },
        { v: "Define is find and replace. Every MAX becomes one hundred.", h: "#define constants", t: "k", b: "<p><code>#define MAX 100</code>: no type, no memory, just text replacement. A <code>const int</code> is often safer.</p>", say: "MAX → 100." },
        { v: "Macros paste text, not values. Square of two plus three becomes two plus three times two plus three, which is eleven.", h: "The macro trap", t: "k", b: "<p>Without brackets, operator precedence breaks the macro. Also, <code>SQ(i++)</code> increments twice.</p>", say: "11, not 25!" },
        { v: "The fix: put brackets around every use of the parameter, and around the whole macro.", h: "Bracket everything", t: "t", b: "<p><code>#define SQ(x) ((x) * (x))</code>. Better still, use an <code>inline</code> function.</p>", say: "Now 25." },
        { v: "Ifdef keeps or removes code before compiling. Turn debug printing on with dash D DEBUG.", h: "#ifdef", t: "k", b: "<p>Conditional compilation: debug logs, different code for Windows and Linux, and include guards.</p>", say: "Debug-only code." },
        { v: "Prefer constants and inline functions to macros. Use gcc dash E to see what the preprocessor produced.", h: "Good habits", t: "k", b: "<p>Macros have no types and confusing errors. Keep them for include guards, <code>#ifdef</code> and simple constants.</p>", say: "gcc -E shows the result." }
      ] }
  };
})();
