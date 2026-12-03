// Our own lesson: input and output with printf and scanf (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var scenes = [
    S(H.out("printf(\"Age: %d\\n\", age);", { y: 30, c: "" }), H.mem([["age", "age", "20", "0x100", "in"]], { y: 120 }), H.out("Age: 20", { y: 210, c: "hit" }), H.note("n", 270, "%d is a placeholder: the value of age goes there")),
    S(H.text("f1", 60, 30, "%d   int            20", "an-title", 360), H.text("f2", 60, 64, "%f   float/double   3.140000", "an-title", 360), H.text("f3", 60, 98, "%.2f 2 decimals     3.14", "an-title", 360), H.text("f4", 60, 132, "%c   char           A", "an-title", 360), H.text("f5", 60, 166, "%s   string         Ravi", "an-title", 360), H.note("n", 210, "Match the format to the type, or you get garbage")),
    S(H.out("scanf(\"%d\", &age);", { y: 30 }), H.mem([["age", "age", "?", "0x100", "ghost"]], { y: 120 }), H.note("n", 220, "&age = the ADDRESS of age, so scanf can fill the box")),
    S(H.out("> 25", { y: 30, c: "hit" }), H.mem([["age", "age", "25", "0x100", "hit"]], { y: 120 }), H.note("n", 220, "The typed 25 is stored at that address")),
    S(H.out("scanf(\"%d\", age);   ← missing &", { y: 30, c: "bad" }), H.note("n", 120, "Without & scanf writes to a random address → crash"), H.note("n2", 160, "Strings: char name[20]; scanf(\"%19s\", name);  (no &)"))
  ];
  scenes[0].line = [2]; scenes[1].line = [3, 4]; scenes[2].line = [5]; scenes[3].line = [5]; scenes[4].line = [7];
  return {
    id: "c-io", course: "c:1:0", topics: { c: ["Input and output"] }, scenes: scenes,
    vintro: "Input and output in C, printf and scanf, in one minute.",
    code: ["int age = 20;", "printf(\"Age: %d\\n\", age);", "printf(\"Pi: %.2f\\n\", 3.14159);", "printf(\"%c %s\\n\", 'A', \"Ravi\");", "scanf(\"%d\", &age);          // & = address of age", "char name[20];", "scanf(\"%19s\", name);         // arrays: no &, and limit the length"],
    en: { title: "Input and output: printf and scanf", crumb: "C Programming › Basics › Input and output", codeh: "C",
      desc: "A free animated lesson on printf and scanf in C: format specifiers, why scanf needs &, and the classic mistakes.",
      end: "Match each % code to its type, and never forget & in scanf (except for strings).",
      steps: [
        { v: "printf prints text. Percent d is a placeholder: the value of age is put there.", h: "printf with placeholders", t: "c", b: "<p>The first argument is a <b>format string</b>; each <code>%</code> code is replaced by the next value.</p>", say: "%d → 20." },
        { v: "Each type has its own code: percent d for int, percent f for decimals, percent c for a char, percent s for a string.", h: "Format codes", t: "k", b: "<p><code>%d</code> int, <code>%f</code> float/double, <code>%.2f</code> two decimals, <code>%c</code> char, <code>%s</code> string, <code>%lld</code> long long. A wrong code prints garbage.</p>", say: "Match code to type." },
        { v: "scanf reads input. It needs the address of the variable, written with an ampersand, so it can fill the box.", h: "scanf needs &", t: "k", b: "<p>C passes copies of values, so scanf needs to know <b>where</b> age lives: <code>&amp;age</code> is its address.</p>", say: "&age = address." },
        { v: "When the user types twenty five, scanf stores it at that address.", h: "Filling the box", t: "t", b: "<p>scanf also returns how many values it read; check it to catch bad input.</p>", say: "age = 25." },
        { v: "Forgetting the ampersand makes scanf write to a random address, and the program crashes. Strings are arrays, so they do not need it.", h: "The classic bug", t: "k", b: "<p>Missing <code>&amp;</code> → undefined behaviour or a crash. For strings, use the array name and a width limit: <code>%19s</code> for a 20-char array, to avoid overflow.</p>", say: "No & → crash." }
      ] }
  };
})();
