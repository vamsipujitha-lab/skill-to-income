// Our own lesson: how to approach a problem (animated steps).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, STEPS = ["Understand", "Examples", "Brute force", "Optimise", "Code", "Test"];
  function g(n, note) { var c = {}; for (var i = 0; i < 6; i++) c[i] = i < n ? "hit" : i === n ? "cur in" : ""; 
    var nodes = STEPS.map(function (t, i) { return { k: "st" + i, s: "box", x: 15 + (i % 3) * 155, y: 40 + Math.floor(i / 3) * 80, w: 140, h: 48, t: (i + 1) + ". " + t, c: "sm " + c[i] }; });
    var edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]].map(function (e) { return { a: "st" + e[0], b: "st" + e[1], c: e[1] <= n ? "ok" : "" }; });
    return S({ nodes: nodes, edges: edges, h: 180 }, H.note("n", 200, note)); }
  var scenes = [
    g(0, "Repeat the question in your own words. Ask about limits"),
    g(1, "Work 2–3 small examples by hand, including edge cases"),
    g(2, "Say the simple slow solution first, with its Big-O"),
    g(3, "Find the waste: repeated work? sorted input? → a pattern"),
    g(4, "Write clean code: clear names, small functions"),
    g(5, "Walk through your examples line by line. Fix, then say the final Big-O"),
    g(6, "Talk out loud the whole time: they grade your thinking")
  ];
  return {
    id: "problem-approach", course: "dsa:0:0", topics: { dsa: ["How to approach a problem"] }, scenes: scenes,
    vintro: "How to approach any coding problem, in one minute.",
    code: ["# Two Sum, the six steps", "# 1. Indexes of two numbers that add to target; exactly one answer?", "# 2. [2, 7, 11, 15], 9 → [0, 1];  [3, 3], 6 → [0, 1]", "# 3. Try every pair: O(n²)", "# 4. Looking up target − x again and again → hash map: O(n)", "# 5. seen = {}; for i, x: if target - x in seen: return …", "# 6. Run both examples by hand; O(n) time, O(n) space"],
    en: { title: "How to approach a coding problem", crumb: "Data Structures & Algorithms › Basics and complexity › How to approach a problem", codeh: "A worked example",
      desc: "A free animated lesson on a six-step method for any coding interview problem: understand, examples, brute force, optimise, code, test.",
      end: "Use the same six steps on every practice problem until they are a habit. Interviewers notice.",
      steps: [
        { v: "Step one: understand. Repeat the question in your own words, and ask about the input size and edge cases.", h: "1. Understand", t: "c", b: "<p>Say the problem back. Ask: how big is n? Negative numbers? Duplicates? Empty input? The answer to \"how big is n\" tells you which Big-O you need.</p>", line: [2], say: "Ask before you code." },
        { v: "Step two: examples. Work two or three small examples by hand, including an edge case.", h: "2. Examples", t: "t", b: "<p>Small examples reveal the pattern and catch misunderstandings early.</p>", line: [3], say: "2–3 examples by hand." },
        { v: "Step three: brute force. Say the simple, slow solution first, and its Big O.", h: "3. Brute force", t: "t", b: "<p>A correct slow answer is better than a broken fast one. It also gives you something to improve.</p>", line: [4], say: "Simple first." },
        { v: "Step four: optimise. Find the wasted work. Repeated searches suggest a hash map. Sorted input suggests two pointers or binary search.", h: "4. Optimise", t: "k", b: "<p>Ask: what is repeated? Can I sort? Can I remember something? Map the waste to a pattern: hashing, two pointers, sliding window, binary search, heap, DP.</p>", line: [5], say: "Spot the pattern." },
        { v: "Step five: code it cleanly, with clear names.", h: "5. Code", t: "t", b: "<p>Clear names, small helper functions, no clever tricks you cannot explain.</p>", line: [6], say: "Clean code." },
        { v: "Step six: test. Walk through your examples line by line, fix any bugs, and state the final time and space.", h: "6. Test", t: "k", b: "<p>Trace your examples through the code. Check the edge cases. Finish with \"O(n) time, O(n) space\".</p>", line: [7], say: "Trace, fix, state Big-O." },
        { v: "Most of all, think out loud. Interviewers grade how you think, not only the final answer.", h: "Think out loud", t: "k", b: "<p>Silence is the most common mistake. Explaining your plan lets the interviewer help you, and shows how you work.</p>", say: "Talk the whole time." }
      ] }
  };
})();
