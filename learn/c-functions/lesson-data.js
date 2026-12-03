// Our own lesson: functions in C (animated stack frames, pass by value).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function frames(f, note, out) { var parts = [];
    f.forEach(function (fr, i) { parts.push(H.box("fr" + fr.name, 30, 200 - i * 90, "", { w: 420, h: 80, c: "ghost" }), H.text("fl" + fr.name, 40, 204 - i * 90, fr.name + "()", "an-title", 120)); parts.push(H.mem(fr.vars.map(function (v) { return [fr.name + v[0], v[0], v[1], "", v[2] || ""]; }), { x: 170, y: 214 - i * 90, w: 80, h: 40 })); });
    if (out) parts.push(H.out(out, { y: 300 }));
    parts.push(H.note("n", 350, note)); return S.apply(null, parts); }
  var scenes = [
    frames([{ name: "main", vars: [["a", 3], ["b", 4]] }], "main has its own variables"),
    frames([{ name: "main", vars: [["a", 3], ["b", 4]] }, { name: "area", vars: [["w", 3, "in"], ["h", 4, "in"]] }], "Calling area(a, b): COPIES of 3 and 4 go into w and h"),
    frames([{ name: "main", vars: [["a", 3], ["b", 4]] }, { name: "area", vars: [["w", 3], ["h", 4], ["r", 12, "hit"]] }], "area computes r = w * h"),
    frames([{ name: "main", vars: [["a", 3], ["b", 4], ["s", 12, "hit"]] }], "return r: 12 goes back; area's box disappears", "s = 12"),
    frames([{ name: "main", vars: [["a", 3], ["b", 4]] }, { name: "area", vars: [["w", 99, "bad"], ["h", 4]] }], "Changing w inside area does NOT change a (it was a copy)"),
    S(H.out("int area(int w, int h);   // prototype: declare before use", { y: 30 }), H.note("n", 100, "Declare (prototype) at the top, define anywhere"), H.note("n2", 140, "One job per function, a clear name, few parameters"))
  ];
  scenes[1].line = [7]; scenes[2].line = [2, 3]; scenes[3].line = [3, 7]; scenes[5].line = [1];
  return {
    id: "c-functions", course: "c:1:0", topics: { c: ["Functions"] }, scenes: scenes,
    vintro: "Functions in C, in one minute.",
    code: ["int area(int w, int h) {     // definition", "    int r = w * h;", "    return r;", "}", "int main(void) {", "    int a = 3, b = 4;", "    int s = area(a, b);      // call: copies a and b", "    printf(\"%d\\n\", s);", "}"],
    en: { title: "Functions: calls, copies and return", crumb: "C Programming › Basics › Functions", codeh: "C",
      desc: "A free animated lesson on C functions: each call gets its own box of variables, arguments are copied, and return sends a value back.",
      end: "Arguments are copies. To change the caller's variable, you will need pointers (next lessons).",
      steps: [
        { v: "main has its own variables, a and b, in its own box on the stack.", h: "Each function has its own box", t: "c", b: "<p>Every running function gets a <b>stack frame</b>: a private box for its local variables.</p>", say: "main: a = 3, b = 4." },
        { v: "Calling area of a and b creates a new box. Copies of three and four go into w and h.", h: "Arguments are copied", t: "k", b: "<p>C is <b>pass by value</b>: the parameters w and h get <b>copies</b> of a and b.</p>", say: "w = 3, h = 4 (copies)." },
        { v: "Area computes r equals w times h, twelve.", h: "The function works", t: "t", b: "<p>r is a local variable that exists only while area is running.</p>", say: "r = 12." },
        { v: "Return sends twelve back to main, and area's box disappears.", h: "return", t: "k", b: "<p>The value is copied back into s. All of area's local variables are gone after it returns, so never return the address of a local variable.</p>", say: "s = 12." },
        { v: "If area changes w, main's a does not change, because w was only a copy.", h: "Copies don't change the original", t: "k", b: "<p>To let a function change the caller's variable, pass its <b>address</b> (a pointer). See \"Pointers and functions\".</p>", say: "a is still 3." },
        { v: "Declare a function with a prototype before you use it. Give each function one job and a clear name.", h: "Prototypes and good habits", t: "k", b: "<p>A <b>prototype</b> (<code>int area(int w, int h);</code>) tells the compiler the function's shape before its body appears. Usually prototypes live in header files.</p>", say: "Declare, then define." }
      ] }
  };
})();
