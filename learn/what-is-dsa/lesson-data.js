// Our own lesson: what DSA is and why companies test it (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var DS = ["Array", "Hash map", "Stack", "Queue", "Tree", "Graph", "Heap"], AL = ["Search", "Sort", "Two pointers", "Recursion", "BFS / DFS", "DP", "Greedy"];
  function boxes(list, kp, y, cls) { return { nodes: list.map(function (t, i) { return { k: kp + i, s: "box", x: 10 + (i % 4) * 117, y: y + Math.floor(i / 4) * 54, w: 108, h: 44, t: t, c: "sm " + ((cls && cls[i]) || "") }; }) }; }
  var scenes = [
    S(boxes(DS, "d", 40, { 0: "in", 1: "in", 2: "in", 3: "in", 4: "in", 5: "in", 6: "in" }), H.note("t", 8, "Data structures: ways to store data"), H.note("n", 160, "Each makes some operations fast")),
    S(boxes(AL, "a", 40, { 0: "hit", 1: "hit", 2: "hit", 3: "hit", 4: "hit", 5: "hit", 6: "hit" }), H.note("t", 8, "Algorithms: step-by-step methods"), H.note("n", 160, "Each solves a family of problems")),
    S(H.text("x1", 40, 40, "1,000,000 users", "an-title", 400), H.text("x2", 40, 80, "O(n²): 1,000,000,000,000 steps → hours", "an-title an-hl", 420), H.text("x3", 40, 120, "O(n log n): 20,000,000 steps → a blink", "an-title", 420), H.note("n", 170, "The right choice is the difference between slow and instant")),
    S(boxes(["Think clearly", "Handle edge cases", "Explain choices", "Code under time"], "s", 40, { 0: "win", 1: "win", 2: "win", 3: "win" }), H.note("t", 8, "Why companies test DSA"), H.note("n", 160, "A fair way to test problem solving in 45 minutes")),
    S(boxes(["Learn a pattern", "Solve 5–10 problems", "Revise in a week", "Mix in mocks"], "p", 40, { 0: "hit", 1: "hit", 2: "hit", 3: "hit" }), H.note("t", 8, "How to learn it"), H.note("n", 160, "Patterns, not memorising questions"))
  ];
  return {
    id: "what-is-dsa", course: "dsa:0:0", topics: { dsa: ["What DSA is and why companies test it"] }, scenes: scenes,
    vintro: "What is D S A, and why do companies test it? In one minute.",
    code: ["# The same question, two speeds", "has_duplicate(a):            # O(n²): compare every pair", "  for i, j over all pairs: if a[i] == a[j]: return true", "", "has_duplicate(a):            # O(n): a hash set", "  seen = set()", "  for x in a: if x in seen: return true; seen.add(x)"],
    en: { title: "What DSA is and why companies test it", crumb: "Data Structures & Algorithms › Basics and complexity › What DSA is", codeh: "Example",
      desc: "A free animated lesson on what data structures and algorithms are, why they matter at scale, and why companies use them in interviews.",
      end: "Start with Big-O, then arrays and hashing. Learn one pattern at a time and practise it right away.",
      steps: [
        { v: "Data structures are ways to store data: arrays, hash maps, stacks, queues, trees, graphs and heaps. Each one makes some operations fast.", h: "Data structures", t: "c", b: "<p>A <b>data structure</b> is a way to organise data in memory. Each one makes certain operations fast: a hash map finds a key in O(1), a heap gives the smallest item in O(1).</p>", line: [5, 6, 7], say: "Ways to store data." },
        { v: "Algorithms are step by step methods: searching, sorting, two pointers, recursion, graph search, dynamic programming and greedy.", h: "Algorithms", t: "c", b: "<p>An <b>algorithm</b> is a precise method to solve a problem. Most interview questions are one of about 15 patterns.</p>", say: "Step-by-step methods." },
        { v: "With a million users, a slow O of n squared method needs a trillion steps. An n log n method needs twenty million. That is the difference between hours and a blink.", h: "Why it matters", t: "k", b: "<p>The same feature can take hours or milliseconds depending on the structure and algorithm. This is why apps like maps, search and feeds depend on DSA.</p>", line: [2, 3], say: "Hours vs a blink." },
        { v: "Companies test D S A because it shows how you think, handle edge cases, explain your choices and code under time pressure.", h: "Why interviews use it", t: "k", b: "<p>It is a fair, quick way to see problem solving, clear thinking and communication. Product companies weigh it heavily; service companies ask easier versions.</p>", say: "It shows how you think." },
        { v: "Learn one pattern, solve five to ten problems with it, revise after a week, and add mock interviews. Learn patterns, not answers.", h: "How to learn it", t: "k", b: "<p>Pattern → 5–10 problems → revise → mocks. Memorising answers fails on new questions; patterns transfer.</p>", say: "Patterns, not answers." }
      ] }
  };
})();
