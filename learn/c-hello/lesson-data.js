// Our own lesson: hello world and program structure (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, LINES = ["#include <stdio.h>", "", "int main(void) {", "    printf(\"Hello, world!\\n\");", "    return 0;", "}"];
  function code(hl, note, out) { var nodes = LINES.map(function (t, i) { return { k: "c" + i, s: "box", x: 40, y: 16 + i * 36, w: 400, h: 32, t: t, c: "code " + (hl.indexOf(i) >= 0 ? "hit" : "ghost") }; });
    return S({ nodes: nodes }, out ? H.out(out, { y: 240 }) : null, H.note("n", out ? 296 : 240, note)); }
  var scenes = [
    code([0, 1, 2, 3, 4, 5], "A complete C program"),
    code([0], "#include <stdio.h>: brings in printf and friends"),
    code([2, 5], "main: every program starts here. { } hold its body"),
    code([3], "printf prints text; \\n is a new line; ; ends a statement", "Hello, world!"),
    code([4], "return 0: tells the system the program ended fine", "Hello, world!"),
    code([0, 1, 2, 3, 4, 5], "Common slips: missing ;  missing }  Printf (C is case-sensitive)")
  ];
  scenes[1].line = [1]; scenes[2].line = [3, 6]; scenes[3].line = [4]; scenes[4].line = [5];
  return {
    id: "c-hello", course: "c:0:0", topics: { c: ["Hello world and program structure"] }, scenes: scenes,
    vintro: "Your first C program, line by line.",
    code: LINES,
    en: { title: "Hello world: the shape of a C program", crumb: "C Programming › Setup and first program › Hello world and program structure", codeh: "C",
      desc: "A free animated lesson that walks through a C hello world program line by line: include, main, printf, return.",
      end: "Type this program yourself, compile it, then change the message. Small wins first.",
      steps: [
        { v: "Here is a complete C program. Six lines.", h: "The whole program", t: "c", b: "<p>Every C program has the same basic shape: includes at the top, then <code>main</code>.</p>", say: "Six lines." },
        { v: "Hash include stdio dot h brings in the standard input output library, which has printf.", h: "#include", t: "t", b: "<p><code>stdio.h</code> = standard input/output. It declares <code>printf</code> and <code>scanf</code>.</p>", say: "Brings in printf." },
        { v: "Every program starts running from the main function. The curly braces hold its body.", h: "main()", t: "k", b: "<p><code>int main(void)</code>: the start of every program. <code>int</code> means it returns a whole number.</p>", say: "Starts at main." },
        { v: "printf prints text. Backslash n means a new line. Each statement ends with a semicolon.", h: "printf and ;", t: "k", b: "<p><code>\\n</code> moves to a new line. The <code>;</code> ends every statement: forgetting it is the most common error.</p>", say: "Prints Hello, world!" },
        { v: "Return zero tells the operating system the program finished successfully.", h: "return 0", t: "t", b: "<p>0 means success; any other number means an error. Scripts and other programs can check it.</p>", say: "0 = success." },
        { v: "Watch out for a missing semicolon, a missing brace, or wrong capital letters. C is case sensitive.", h: "Common slips", t: "k", b: "<p>Missing <code>;</code>, missing <code>}</code>, <code>Printf</code> instead of <code>printf</code>, or forgetting <code>#include</code>. Read the first error message first.</p>", say: "C is case-sensitive." }
      ] }
  };
})();
