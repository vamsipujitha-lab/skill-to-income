// Our own lesson: reading compiler errors (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function sc(msg, parts, note, cls) { return S(H.out(msg, { y: 30, h: 70, c: "tiny " + (cls || "") }), parts || null, H.note("n", 220, note)); }
  var scenes = [
    sc("hello.c:4:30: error: expected ';' before 'return'", { nodes: [{ k: "f", s: "box", x: 20, y: 130, w: 90, h: 36, t: "hello.c", c: "sm hit" }, { k: "l", s: "box", x: 120, y: 130, w: 90, h: 36, t: "line 4", c: "sm hit" }, { k: "c", s: "box", x: 220, y: 130, w: 90, h: 36, t: "col 30", c: "sm hit" }, { k: "w", s: "box", x: 320, y: 130, w: 140, h: 36, t: "what is wrong", c: "sm in" }] }, "Every error says: file : line : column : message"),
    sc("hello.c:4:30: error: expected ';' before 'return'", null, "Missing ; → the error points at the NEXT line. Look one line up"),
    sc("main.c:6:5: warning: implicit declaration of function 'prinf'", null, "Typo or missing #include → \"implicit declaration\""),
    sc("undefined reference to `area'", null, "Linker error: the function was declared but its code is missing", "bad"),
    sc("main.c:8:12: warning: 'x' is used uninitialized", null, "Warnings are bugs waiting to happen. Compile with -Wall"),
    sc("1 error, 12 more errors…", null, "Fix the FIRST error, then compile again: the rest often vanish")
  ];
  return {
    id: "c-errors", course: "c:0:0", topics: { c: ["Reading compiler errors"] }, scenes: scenes,
    vintro: "How to read C compiler errors, in one minute.",
    code: ["#include <stdio.h>", "int main(void) {", "    int x;", "    printf(\"hi\\n\")      // ← missing ;", "    return x;             // ← x never set", "}"],
    en: { title: "Reading compiler errors", crumb: "C Programming › Setup and first program › Reading compiler errors", codeh: "Buggy C",
      desc: "A free animated lesson on reading C compiler errors and warnings: where to look, the most common messages, and how to fix them fast.",
      end: "Read errors calmly: file, line, message. Fix the first one and compile again.",
      steps: [
        { v: "Every error message tells you the file, the line, the column, and what is wrong.", h: "Read the parts", t: "c", b: "<p><code>file:line:column: error: message</code>. Go to that line first.</p>", line: [4], say: "file : line : col : message." },
        { v: "A missing semicolon is often reported on the next line. If the line looks fine, look at the line above it.", h: "Look one line up", t: "k", b: "<p>The compiler only notices the missing <code>;</code> when the next statement starts, so the error points one line too far.</p>", line: [4, 5], say: "Check the line above." },
        { v: "Implicit declaration means C does not know that function. It is a typo, or a missing include.", h: "\"implicit declaration\"", t: "t", b: "<p>Spelling mistake (<code>prinf</code>) or a missing <code>#include</code>. Treat this warning as an error.</p>", say: "Typo or missing #include." },
        { v: "Undefined reference comes from the linker. The function was declared, but its code was never compiled in.", h: "\"undefined reference\"", t: "k", b: "<p>A <b>linker</b> error: add the missing <code>.c</code> file to the gcc command, or link the library (for example <code>-lm</code> for maths).</p>", say: "Linker: code not found." },
        { v: "Warnings do not stop compiling, but they point to real bugs, like using a variable before setting it. Always compile with dash Wall.", h: "Don't ignore warnings", t: "k", b: "<p>\"used uninitialized\" means the value is random garbage. Compile with <code>-Wall -Wextra</code> and fix every warning.</p>", line: [3, 5], say: "Warnings = future bugs." },
        { v: "One mistake can cause many messages. Fix the first error, then compile again.", h: "First error first", t: "k", b: "<p>Later errors are often side effects of the first one. Fix it, recompile, repeat.</p>", say: "Fix the first one." }
      ] }
  };
})();
