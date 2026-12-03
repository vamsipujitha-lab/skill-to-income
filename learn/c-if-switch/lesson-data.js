// Our own lesson: if, else and switch (animated flow).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function flow(m, act, note) { var nodes = [{ k: "q1", s: "box", x: 150, y: 20, w: 180, h: 40, t: "marks >= 90 ?", c: "sm " + (act[0] || "") }, { k: "q2", s: "box", x: 150, y: 100, w: 180, h: 40, t: "marks >= 60 ?", c: "sm " + (act[1] || "") }, { k: "a", s: "box", x: 370, y: 20, w: 90, h: 40, t: "\"A\"", c: "sm " + (act[2] || "") }, { k: "b", s: "box", x: 370, y: 100, w: 90, h: 40, t: "\"B\"", c: "sm " + (act[3] || "") }, { k: "c", s: "box", x: 150, y: 180, w: 180, h: 40, t: "\"Try again\"", c: "sm " + (act[4] || "") }, { k: "mv", s: "label", x: 10, y: 28, w: 130, h: 22, t: "marks = " + m, c: "an-title" }];
    var edges = [{ a: "q1", b: "a", t: "yes", c: act[2] ? "ok" : "" }, { a: "q1", b: "q2", t: "no", c: act[1] ? "ok" : "" }, { a: "q2", b: "b", t: "yes", c: act[3] ? "ok" : "" }, { a: "q2", b: "c", t: "no", c: act[4] ? "ok" : "" }];
    return S({ nodes: nodes, edges: edges, h: 230 }, H.note("n", 240, note)); }
  var scenes = [
    flow(75, [], "if / else if / else: check conditions top to bottom"),
    flow(95, ["cur in", "", "hit"], "95 ≥ 90 → \"A\". The rest is skipped"),
    flow(75, ["out", "cur in", "", "hit"], "75: first check no, second yes → \"B\""),
    flow(40, ["out", "out", "", "", "hit"], "40: no, no → else → \"Try again\""),
    S(H.out("switch (day) { case 1: …; break;  case 2: …; break;  default: … }", { y: 30, h: 50 }), H.note("n", 110, "switch: jump to the matching case (ints and chars only)"), H.note("n2", 150, "Forget break → it falls through into the next case!"))
  ];
  scenes[1].line = [1, 2]; scenes[2].line = [3, 4]; scenes[3].line = [5, 6]; scenes[4].line = [7, 8, 9, 10, 11];
  return {
    id: "c-if-switch", course: "c:1:0", topics: { c: ["if, else and switch"] }, scenes: scenes,
    vintro: "Decisions in C, if, else and switch, in one minute.",
    code: ["if (marks >= 90) {", "    printf(\"A\\n\");", "} else if (marks >= 60) {", "    printf(\"B\\n\");", "} else {", "    printf(\"Try again\\n\");", "}", "switch (day) {", "    case 1: printf(\"Mon\\n\"); break;", "    case 2: printf(\"Tue\\n\"); break;", "    default: printf(\"Other\\n\");", "}"],
    en: { title: "if, else and switch", crumb: "C Programming › Basics › if, else and switch", codeh: "C",
      desc: "A free animated lesson on decisions in C: if, else if, else, and switch with break and default.",
      end: "Order your conditions from most specific to least, and always put break in each case.",
      steps: [
        { v: "If and else let the program choose. Conditions are checked from top to bottom.", h: "Choosing a path", t: "c", b: "<p>The first condition that is true runs its block; the rest are skipped.</p>", say: "Top to bottom." },
        { v: "Ninety five is at least ninety, so it prints A, and skips everything else.", h: "First match wins", t: "t", b: "<p>Once a branch runs, the other <code>else</code> branches are not checked.</p>", say: "95 → A." },
        { v: "Seventy five fails the first check, and passes the second. It prints B.", h: "else if", t: "t", b: "<p>Order matters: if you checked <code>&gt;= 60</code> first, 95 would print B.</p>", say: "75 → B." },
        { v: "Forty fails both checks, so the else block runs.", h: "else catches the rest", t: "t", b: "<p><code>else</code> has no condition: it runs when nothing above matched.</p>", say: "40 → Try again." },
        { v: "Switch jumps straight to the matching case. Without break, it keeps running into the next case. That is called fall through.", h: "switch and break", t: "k", b: "<p><code>switch</code> works on integers and chars. Each <code>case</code> needs <code>break</code>, or execution falls through. <code>default</code> handles everything else.</p>", say: "Never forget break." }
      ] }
  };
})();
