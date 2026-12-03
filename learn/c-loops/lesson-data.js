// Our own lesson: loops in C (animated trace).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function tr(i, sum, out, note, cls) { return S(H.mem([["i", "i", i, "", cls || "in"], ["sum", "sum", sum, "", "hit"]], { y: 60, title: "for (i = 1; i <= 4; i++) sum += i;" }), H.out(out, { y: 160 }), H.note("n", 230, note)); }
  var scenes = [
    tr(1, 0, "", "Start: i = 1. Check i <= 4 → yes, run the body"),
    tr(2, 1, "sum = 1", "Body: sum += i. Then i++ → 2"),
    tr(3, 3, "sum = 3", "Check, body, i++ … again"),
    tr(5, 10, "sum = 10", "i = 5: check fails → loop ends", "bad"),
    S(H.out("while (n > 0) { … }        // check first", { y: 30 }), H.out("do { … } while (n > 0);    // runs at least once", { y: 90 }), H.note("n", 160, "while: unknown number of steps. do-while: menus, retry input")),
    S(H.out("for (i = 0; i < 10; i--)   ← never ends", { y: 30, c: "bad" }), H.note("n", 100, "Infinite loop: the condition never becomes false"), H.note("n2", 140, "break leaves the loop · continue skips to the next round"))
  ];
  scenes[0].line = [2]; scenes[1].line = [3]; scenes[2].line = [2, 3]; scenes[3].line = [2]; scenes[4].line = [5, 6, 7, 8];
  return {
    id: "c-loops", course: "c:1:0", topics: { c: ["Loops"] }, scenes: scenes,
    vintro: "Loops in C, for, while and do while, in one minute.",
    code: ["int sum = 0;", "for (int i = 1; i <= 4; i++) {   // start; check; step", "    sum += i;", "}", "while (n > 0) {                  // check before each round", "    n = n / 10;", "}", "do { scanf(\"%d\", &x); } while (x < 0);   // at least once"],
    en: { title: "Loops: for, while and do-while", crumb: "C Programming › Basics › Loops", codeh: "C",
      desc: "A free animated lesson on C loops: trace a for loop step by step, compare while and do-while, and avoid infinite loops.",
      end: "Trace small loops by hand with a table of variables. It is the fastest way to find bugs.",
      steps: [
        { v: "A for loop has three parts: a start, a check and a step. It starts with i equals one, and checks i is at most four.", h: "Start and check", t: "c", b: "<p><code>for (start; check; step)</code>. The check runs <b>before</b> every round.</p>", say: "i = 1, check passes." },
        { v: "The body adds i to sum. Then the step adds one to i.", h: "Body, then step", t: "t", b: "<p>The order in every round is the same: check → body → step.</p>", say: "sum = 1, i = 2." },
        { v: "This repeats: check, body, step.", h: "Repeat", t: "t", b: "<p>Each round adds the current i: sum becomes 1, then 3, then 6, then 10.</p>", say: "sum = 3." },
        { v: "When i becomes five, the check fails and the loop ends. Sum is ten.", h: "The loop ends", t: "k", b: "<p>The body ran 4 times. After the loop, sum = 10.</p>", say: "sum = 10." },
        { v: "A while loop only has a check. Use it when you do not know how many rounds you need. A do while loop always runs at least once.", h: "while and do-while", t: "k", b: "<p><code>while</code>: check first (may run 0 times). <code>do…while</code>: body first, check after (runs at least once), good for menus and re-asking input.</p>", say: "while vs do-while." },
        { v: "If the condition never becomes false, the loop never ends. Break leaves a loop early. Continue skips to the next round.", h: "Infinite loops, break, continue", t: "k", b: "<p>Here i goes down while we wait for it to reach 10: it never will. <code>break</code> exits; <code>continue</code> jumps to the next round.</p>", say: "Make sure it can end." }
      ] }
  };
})();
