// Our own lesson: header files and multi-file programs (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function sc(show, cls, note, edges) { var B = { h: [180, 20, "maths.h\nint add(int, int);"], c: [20, 130, "maths.c\nint add(…){ … }"], m: [340, 130, "main.c\n#include \"maths.h\""], oc: [20, 230, "maths.o"], om: [340, 230, "main.o"], ex: [180, 320, "program"] };
    var nodes = show.map(function (k) { return { k: k, s: "box", x: B[k][0], y: B[k][1], w: 140, h: 64, t: B[k][2], c: "code tiny " + ((cls && cls[k]) || "") }; });
    return S({ nodes: nodes, edges: (edges || []).map(function (e) { return { a: e[0], b: e[1], c: e[2] || "" }; }) }, H.note("n", 400, note)); }
  var scenes = [
    sc(["c", "m"], {}, "Big programs are split across many .c files"),
    sc(["h", "c", "m"], { h: "hit" }, ".h header: DECLARATIONS (what exists)", [["h", "c"], ["h", "m"]]),
    sc(["h", "c", "m"], { c: "in" }, ".c file: DEFINITIONS (the actual code)", [["h", "c"], ["h", "m"]]),
    sc(["h", "c", "m", "oc", "om"], { oc: "hit", om: "hit" }, "Each .c compiles on its own into a .o file", [["h", "c"], ["h", "m"], ["c", "oc", "ok"], ["m", "om", "ok"]]),
    sc(["h", "c", "m", "oc", "om", "ex"], { ex: "hit" }, "The linker joins the .o files into one program", [["c", "oc", "ok"], ["m", "om", "ok"], ["oc", "ex", "ok"], ["om", "ex", "ok"]]),
    S(H.out("#ifndef MATHS_H\n#define MATHS_H\n…\n#endif", { y: 20, h: 100 }), H.note("n", 140, "Include guards: a header is never pasted twice"), H.note("n2", 180, "Never put function bodies or variables in a .h"))
  ];
  scenes[1].line = [1, 2, 3, 4]; scenes[2].line = [5, 6]; scenes[3].line = [9]; scenes[4].line = [9]; scenes[5].line = [1, 2, 4];
  return {
    id: "c-headers", course: "c:3:0", topics: { c: ["Header files and multi-file programs"] }, scenes: scenes,
    vintro: "Header files and multi file programs in C, in one minute.",
    code: ["/* maths.h */", "#ifndef MATHS_H", "#define MATHS_H", "int add(int a, int b);      /* declaration */  #endif", "/* maths.c */  #include \"maths.h\"", "int add(int a, int b) { return a + b; }   /* definition */", "/* main.c */  #include \"maths.h\"", "int main(void) { return add(2, 3); }", "gcc main.c maths.c -o program      # compile both, link once"],
    en: { title: "Header files and multi-file programs", crumb: "C Programming › Structs and files › Header files and multi-file programs", codeh: "C",
      desc: "A free animated lesson on splitting C programs into .c and .h files: declarations vs definitions, separate compiling, linking and include guards.",
      end: "Headers say what exists, .c files say how it works, and the linker joins them.",
      steps: [
        { v: "Large programs are split across many dot c files, so each one stays small and focused.", h: "Split the code", t: "c", b: "<p><code>maths.c</code> holds maths functions, <code>main.c</code> uses them.</p>", say: "Many .c files." },
        { v: "A header file, dot h, holds declarations: it says which functions exist and what they take.", h: "Headers declare", t: "k", b: "<p><code>maths.h</code>: <code>int add(int, int);</code>. Any file that <code>#include</code>s it can call <code>add</code>.</p>", say: ".h = what exists." },
        { v: "The dot c file holds the definitions: the actual code.", h: ".c files define", t: "k", b: "<p>Each function is defined in exactly one .c file. <code>maths.c</code> also includes its own header, so the compiler checks they match.</p>", say: ".c = how it works." },
        { v: "Each dot c file is compiled separately into an object file.", h: "Compile separately", t: "t", b: "<p>Change one file → recompile only that file. This is what makes big projects build fast.</p>", say: "One .o per .c." },
        { v: "The linker joins the object files into one program. A missing definition gives undefined reference.", h: "Link together", t: "k", b: "<p><code>gcc main.c maths.c -o program</code> does all of it. Forgetting <code>maths.c</code> → \"undefined reference to add\".</p>", say: "Linker joins them." },
        { v: "Include guards stop a header from being pasted twice. Never put function bodies or variables in a header.", h: "Include guards", t: "k", b: "<p><code>#ifndef / #define / #endif</code> (or <code>#pragma once</code>). Bodies or variables in a header cause \"multiple definition\" errors.</p>", say: "Guard every header." }
      ] }
  };
})();
