// Our own lesson: variables and data types in C (animated memory).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var scenes = [
    S(H.mem([["age", "age (int)", "?", "0x100", "ghost"]], { title: "int age;  → a named box in memory" }), H.note("n", 150, "Declared but not set: it holds garbage")),
    S(H.mem([["age", "age (int)", "20", "0x100", "hit"]], { title: "age = 20;" }), H.note("n", 150, "Assignment puts a value in the box")),
    S(H.mem([["age", "int · 4 bytes", "20", "0x100"], ["pi", "float · 4", "3.14", "0x104"], ["g", "char · 1", "'A'", "0x108"], ["d", "double · 8", "2.718281", "0x109"]], { w: 96, gap: 12, title: "Each type has a size" }), H.note("n", 150, "sizeof(int) is usually 4 bytes (check with sizeof)")),
    S(H.mem([["g", "char 'A'", "65", "0x108", "in"]], { title: "A char is just a small number" }), H.note("n", 150, "'A' is stored as 65 (ASCII)")),
    S(H.mem([["big", "int", "2147483647", "", "win"]], { w: 160, title: "int max ≈ 2.1 billion" }), H.mem([["big2", "+1 →", "-2147483648", "", "bad"]], { y: 170, w: 160 }), H.note("n", 250, "Overflow wraps around! Use long long for big numbers")),
    S(H.mem([["r", "7 / 2", "3", "", "bad"], ["r2", "7 / 2.0", "3.5", "", "hit"]], { w: 120, title: "Integer division drops the decimal" }), H.note("n", 150, "Make one side a float/double to keep it"))
  ];
  scenes[0].line = [1]; scenes[1].line = [2]; scenes[2].line = [3, 4, 5]; scenes[4].line = [6]; scenes[5].line = [7];
  return {
    id: "c-variables", course: "c:1:0", topics: { c: ["Variables and data types"] }, scenes: scenes,
    vintro: "Variables and data types in C, in one minute.",
    code: ["int age;                 // declare: a 4-byte box, garbage inside", "age = 20;                // assign", "float pi = 3.14f;", "char grade = 'A';        // stored as 65", "double e = 2.718281;", "long long big = 3000000000LL;", "double half = 7 / 2.0;   // 3.5 (7 / 2 would be 3)"],
    en: { title: "Variables and data types in C", crumb: "C Programming › Basics › Variables and data types", codeh: "C",
      desc: "A free animated lesson on C variables and data types: memory boxes, sizes, char as a number, integer overflow and integer division.",
      end: "Always initialise variables, pick a type big enough, and watch out for integer division.",
      steps: [
        { v: "A variable is a named box in memory. Declaring int age reserves the box, but it holds garbage until you set it.", h: "A named box", t: "c", b: "<p><code>int age;</code> reserves memory and gives it a name. Local variables are <b>not</b> zeroed: they hold leftover garbage.</p>", say: "Declared, not set." },
        { v: "Assigning age equals twenty puts a value into the box.", h: "Assign a value", t: "t", b: "<p>Better: declare and initialise together: <code>int age = 20;</code></p>", say: "age = 20." },
        { v: "Each type has a size. An int is usually four bytes, a char one byte, a double eight bytes.", h: "Types and sizes", t: "k", b: "<p><code>int</code> (whole numbers), <code>float</code>/<code>double</code> (decimals; double is more precise), <code>char</code> (one character). Sizes vary by machine: use <code>sizeof</code>.</p>", say: "int 4, char 1, double 8." },
        { v: "A char is really a small number. Capital A is stored as sixty five.", h: "char is a number", t: "t", b: "<p>Characters use codes (ASCII): 'A' = 65, 'a' = 97, '0' = 48. So <code>'A' + 1</code> is 'B'.</p>", say: "'A' = 65." },
        { v: "An int can only hold about two billion. Adding one to the largest int wraps around to a negative number. Use long long for bigger values.", h: "Overflow", t: "k", b: "<p>Signed overflow is a real bug source in C and C++ contest code. Use <code>long long</code> (about 9 × 10¹⁸).</p>", say: "Too big → wraps around." },
        { v: "Seven divided by two is three in C, because both are integers. Write seven divided by two point zero to get three point five.", h: "Integer division", t: "k", b: "<p><code>int / int</code> drops the decimal part. Make one side a <code>double</code> to keep it.</p>", say: "7 / 2 = 3." }
      ] }
  };
})();
