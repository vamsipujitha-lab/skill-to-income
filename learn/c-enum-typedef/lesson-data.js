// Our own lesson: enums and typedef (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var scenes = [
    S(H.mem([["r", "RED", 0], ["g", "GREEN", 1], ["b", "BLUE", 2]], { title: "enum Colour { RED, GREEN, BLUE };", w: 90 }), H.note("n", 160, "An enum gives names to whole numbers: 0, 1, 2…")),
    S(H.mem([["o", "OFF", 0], ["l", "LOW", 10], ["h", "HIGH", 20]], { title: "enum Level { OFF = 0, LOW = 10, HIGH = 20 };", w: 90 }), H.note("n", 160, "You can choose the values")),
    S(H.out("if (state == 2)          // what is 2?", { y: 30, c: "bad" }), H.out("if (state == BLUE)       // clear", { y: 90, c: "hit" }), H.note("n", 160, "Names instead of magic numbers; great in switch")),
    S(H.out("typedef unsigned long long u64;", { y: 30 }), H.note("n", 100, "typedef = a new name for an existing type")),
    S(H.out("typedef struct { int id; float marks; } Student;", { y: 30, c: "tiny" }), H.out("Student s;     // instead of struct Student s;", { y: 90 }), H.note("n", 160, "Shorter, cleaner declarations")),
    S(H.text("t1", 30, 30, "enum: named choices (states, days, menu options)", "an-title", 440), H.text("t2", 30, 64, "typedef: short names for long types", "an-title", 440), H.text("t3", 30, 98, "Do not hide pointers behind typedef names", "an-title", 440))
  ];
  scenes[0].line = [1]; scenes[1].line = [2]; scenes[2].line = [3, 4]; scenes[3].line = [5]; scenes[4].line = [6, 7];
  return {
    id: "c-enum-typedef", course: "c:3:0", topics: { c: ["Enums and typedef"] }, scenes: scenes,
    vintro: "Enums and typedef in C, in one minute.",
    code: ["enum Colour { RED, GREEN, BLUE };           // 0, 1, 2", "enum Level { OFF = 0, LOW = 10, HIGH = 20 };", "enum Colour c = BLUE;", "switch (c) { case RED: …; break; case BLUE: …; break; }", "typedef unsigned long long u64;", "typedef struct { int id; float marks; } Student;", "Student s = {1, 90.0f};"],
    en: { title: "Enums and typedef", crumb: "C Programming › Structs and files › Enums and typedef", codeh: "C",
      desc: "A free animated lesson on C enums and typedef: give names to numbers and short names to long types for readable code.",
      end: "Readable code is easier to debug. Replace magic numbers with enums and long types with typedefs.",
      steps: [
        { v: "An enum gives names to whole numbers. Red is zero, green is one, blue is two.", h: "enum: named numbers", t: "c", b: "<p>The first name is 0 and each next one adds 1, unless you say otherwise.</p>", say: "RED 0, GREEN 1, BLUE 2." },
        { v: "You can choose the values yourself.", h: "Choose values", t: "t", b: "<p>Useful when the numbers matter, like error codes or hardware registers.</p>", say: "OFF 0, LOW 10, HIGH 20." },
        { v: "Code that says state equals blue is clear. Code that says state equals two is a mystery. Enums work well with switch.", h: "No magic numbers", t: "k", b: "<p>Names make the code self-explaining and let <code>-Wall</code> warn when a switch misses a case.</p>", say: "BLUE beats 2." },
        { v: "typedef gives a new name to an existing type.", h: "typedef", t: "k", b: "<p><code>typedef unsigned long long u64;</code> lets you write <code>u64</code>. Nothing new is created; it is just another name.</p>", say: "A new name for a type." },
        { v: "It is often used with structs, so you can write Student instead of struct Student.", h: "typedef with structs", t: "t", b: "<p>Very common in real C code and libraries.</p>", say: "Student s;" },
        { v: "Use enums for named choices, and typedef for short names. Avoid hiding pointers behind typedef names.", h: "Good habits", t: "k", b: "<p>A typedef like <code>typedef int *IntPtr;</code> hides the <code>*</code> and confuses readers: keep the star visible.</p>", say: "Keep * visible." }
      ] }
  };
})();
