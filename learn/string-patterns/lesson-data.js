// Our own lesson: string basics and patterns (animated): reverse, palindrome, anagram.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function W(chars, keys, o) { return H.row(chars, Object.assign({ keys: keys }, o || {})); }
  var R = ["d", "r", "a", "w"], K = ["k0", "k1", "k2", "k3"];
  var scenes = [
    S(W(["c", "o", "d", "e"], K, { title: "A string is an array of characters", note: "s[0] = 'c', length 4" })),
    S(W(["d", "r", "a", "w"], K, { ptr: { L: 0, R: 3 }, cls: { 0: "cur in", 3: "cur in" }, title: "Reverse \"draw\": swap the ends" })),
    S(W(["w", "r", "a", "d"], ["k3", "k1", "k2", "k0"], { ptr: { L: 1, R: 2 }, cls: { 0: "hit", 3: "hit", 1: "cur in", 2: "cur in" }, title: "Move inwards and swap again" })),
    S(W(["w", "a", "r", "d"], ["k3", "k2", "k1", "k0"], { cls: { 0: "hit", 1: "hit", 2: "hit", 3: "hit" }, title: "\"ward\": reversed in place", note: "Two pointers: O(n) time, O(1) memory" })),
    S(W(["r", "a", "c", "e", "c", "a", "r"], ["p0", "p1", "p2", "p3", "p4", "p5", "p6"], { cls: { 0: "hit", 6: "hit", 1: "hit", 5: "hit", 2: "cur in", 4: "cur in" }, ptr: { L: 2, R: 4 }, title: "Palindrome? Compare from both ends", note: "r=r, a=a, c=c → \"racecar\" is a palindrome" })),
    S(W(["l", "i", "s", "t", "e", "n"], ["a0", "a1", "a2", "a3", "a4", "a5"], { y: 50, kp: "a", title: "Anagrams: same letters, any order" }), W(["s", "i", "l", "e", "n", "t"], ["b0", "b1", "b2", "b3", "b4", "b5"], { y: 140, kp: "b", idx: false }), H.note("n", 210, "Count each letter: e1 i1 l1 n1 s1 t1 in both → anagrams")),
    S(H.text("t1", 40, 30, "Strings are often immutable (Java, Python)", "an-title", 420), H.text("t2", 40, 64, "s = s + c in a loop → O(n²): use a list or StringBuilder", "an-title", 440), H.text("t3", 40, 98, "Count letters with an array of 26 or a hash map", "an-title", 420), H.text("t4", 40, 132, "Patterns: two pointers, sliding window, hashing", "an-title", 420))
  ];
  scenes[1].line = [2, 3, 4]; scenes[2].line = [3, 4]; scenes[4].line = [7, 8, 9];
  return {
    id: "string-patterns", course: "dsa:1:0", topics: { dsa: ["String basics and patterns"] }, scenes: scenes,
    vintro: "String patterns, in one minute. Reverse, palindrome and anagram.",
    code: ["reverse(s):", "  L = 0, R = len(s) - 1", "  while L < R:", "    swap s[L] and s[R]; L += 1; R -= 1", "", "is_palindrome(s):", "  L = 0, R = len(s) - 1", "  while L < R:", "    if s[L] != s[R]: return false; L += 1; R -= 1", "  return true"],
    en: { title: "Strings: reverse, palindrome, anagram", crumb: "Data Structures & Algorithms › Arrays and strings › String basics and patterns", codeh: "Pseudocode",
      desc: "A free animated lesson on string patterns: reverse in place, check a palindrome with two pointers, and spot anagrams by counting letters.",
      end: "These three patterns solve a big share of string questions. Practise them now.",
      steps: [
        { v: "A string is an array of characters. Each letter has an index, just like an array.", h: "A string is an array of letters", t: "c", b: "<p>Most string questions are array questions in disguise: <code>s[0]</code> is the first letter, <code>len(s)</code> the length.</p>", say: "s[0] = 'c'." },
        { v: "To reverse a string, put one pointer at each end and swap the letters.", h: "Reverse: swap the ends", t: "t", b: "<p>Put <b>L</b> at the start and <b>R</b> at the end. Swap <code>s[L]</code> and <code>s[R]</code>.</p>", say: "Swap d and w." },
        { v: "Move both pointers inwards and swap again.", h: "Move inwards", t: "t", b: "<p>L moves right, R moves left, swap again. Stop when they meet.</p>", say: "Swap r and a." },
        { v: "Draw becomes ward. Reversed in place, in O of n time, with no extra memory.", h: "Reversed in place", t: "k", b: "<p>Each letter moved once: <b>O(n)</b> time, <b>O(1)</b> extra memory.</p>", say: "\"draw\" → \"ward\"." },
        { v: "A palindrome reads the same both ways. Compare the two ends and move inwards. Race car is a palindrome.", h: "Palindrome check", t: "k", b: "<p>Same two pointers: if <code>s[L] != s[R]</code> at any point, it is not a palindrome. If they meet, it is.</p>", say: "\"racecar\" ✓." },
        { v: "Anagrams use the same letters in a different order. Count each letter in both words. Same counts means anagrams.", h: "Anagrams: count letters", t: "k", b: "<p>\"listen\" and \"silent\" are <b>anagrams</b>. Count letters with an array of 26 (for a to z) or a hash map. Equal counts → anagrams. <b>O(n)</b>, better than sorting both (O(n log n)).</p>", say: "Same counts → anagrams." },
        { v: "Watch out: in Java and Python strings cannot be changed. Adding to a string in a loop copies it every time. Use a list or a string builder.", h: "Traps to avoid", t: "k", b: "<p>In Java and Python strings are <b>immutable</b>: <code>s = s + c</code> inside a loop copies the whole string each time, O(n²). Collect pieces in a list and join, or use <code>StringBuilder</code>.</p>", say: "Build strings with a list." }
      ] }
  };
})();
