// Our own lesson: how recursion works (animated call stack).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function stack(frames, o) { o = o || {}; return S(H.col(frames, { keys: frames.map(function (f) { return f.split(" ")[0]; }), x: 150, y: 250, w: 180, title: "Call stack (top = running now)", cls: o.cls }), o.note ? H.note("n", 12, o.note) : null); }
  var scenes = [
    stack(["fact(4)"], { note: "fact(4) = 4 × fact(3)" }),
    stack(["fact(4)", "fact(3)"], { note: "fact(4) waits; fact(3) starts" }),
    stack(["fact(4)", "fact(3)", "fact(2)", "fact(1)"], { note: "fact(1) = 1: the base case, no more calls" }),
    stack(["fact(4)", "fact(3)", "fact(2) = 2"], { note: "fact(1) returns 1 → fact(2) = 2 × 1" }),
    stack(["fact(4)", "fact(3) = 6"], { note: "fact(3) = 3 × 2 = 6" }),
    stack(["fact(4) = 24"], { note: "fact(4) = 4 × 6 = 24", cls: { 0: "hit" } }),
    stack(["fact(4)", "fact(3)", "fact(2)", "fact(1)", "fact(0)", "fact(-1)", "…"], { note: "No base case → stack overflow", cls: { 4: "bad", 5: "bad", 6: "bad" } })
  ];
  scenes[0].line = [1, 3]; scenes[1].line = [3]; scenes[2].line = [2]; scenes[3].line = [3]; scenes[5].line = [3];
  return {
    id: "recursion", course: "dsa:2:0", topics: { dsa: ["How recursion works"], c: ["Recursion"], python: ["Recursion"] }, scenes: scenes,
    vintro: "How recursion works, in one minute. Watch the call stack.",
    code: ["fact(n):", "  if n <= 1: return 1        # base case", "  return n * fact(n - 1)     # smaller problem"],
    en: { title: "How recursion works: the call stack", crumb: "Data Structures & Algorithms › Recursion and backtracking › How recursion works", codeh: "Pseudocode",
      desc: "A free animated lesson on recursion: watch calls pile up on the call stack, hit the base case, and return one by one.",
      end: "You can now trace any recursive function by drawing its call stack. That is the skill behind trees, DFS and DP.",
      steps: [
        { v: "Recursion is a function that calls itself on a smaller problem. Factorial of four is four times factorial of three.", h: "A function that calls itself", t: "c", b: "<p><code>fact(4) = 4 × fact(3)</code>. A recursive function solves a problem by calling itself on a <b>smaller</b> version of it.</p>", say: "fact(4) needs fact(3)." },
        { v: "Each call goes on the call stack. Factorial of four pauses and waits while factorial of three runs.", h: "Calls pile up", t: "t", b: "<p>Each call gets its own box on the <b>call stack</b> with its own <code>n</code>. The caller pauses until the call it made returns.</p>", say: "fact(4) is waiting." },
        { v: "This continues down to factorial of one, the base case. It returns one without calling anything.", h: "The base case stops it", t: "k", b: "<p><code>if n &lt;= 1: return 1</code>. The <b>base case</b> is the problem small enough to answer directly. Without it, the calls never stop.</p>", say: "Base case: fact(1) = 1." },
        { v: "Now the answers flow back up. Factorial of two is two times one, which is two.", h: "Returning", t: "t", b: "<p>The top box finishes and disappears; the box below it continues with that answer: <code>2 × 1 = 2</code>.</p>", say: "fact(2) = 2." },
        { v: "Factorial of three is three times two, six.", h: "Keep returning", t: "t", b: "<p>Each return removes one box from the stack: last in, first out.</p>", say: "fact(3) = 6." },
        { v: "Factorial of four is four times six, twenty four. The stack is empty again.", h: "Done", t: "k", b: "<p><code>4 × 6 = 24</code>. n calls on the stack: O(n) time and <b>O(n) memory</b> for the stack.</p>", say: "fact(4) = 24." },
        { v: "If the base case is missing or never reached, calls pile up forever, and the program crashes with a stack overflow.", h: "Forgetting the base case", t: "k", b: "<p>No base case (or one that is never reached) means endless calls until the stack runs out of memory: <b>stack overflow</b>. Always ask: what is the smallest case, and does every call get closer to it?</p>", say: "No base case → crash." }
      ] }
  };
})();
