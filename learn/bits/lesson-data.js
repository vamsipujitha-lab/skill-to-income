// Our own lesson: bit manipulation basics (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function b(n) { var s = n.toString(2); while (s.length < 4) s = "0" + s; return s.split(""); }
  function row(name, n, y, o) { o = o || {}; var c = {}; b(n).forEach(function (d, i) { c[i] = (o.cls && o.cls[i]) || (d === "1" ? "hit" : ""); }); return S(H.row(b(n), { kp: name, y: y, w: 46, idx: false, cls: c, x: 200 }), H.text(name + "l", 30, y + 12, o.label || name + " = " + n, "an-title", 160)); }
  var scenes = [
    S(row("a", 6, 40, { label: "6 =" }), H.row([8, 4, 2, 1], { kp: "pw", y: 110, x: 200, w: 46, idx: false, cls: { 0: "ghost", 1: "ghost", 2: "ghost", 3: "ghost" } }), H.note("n", 180, "Binary: 0110 = 4 + 2 = 6")),
    S(row("a", 6, 40), row("b", 5, 100), row("r", 4, 170, { label: "a & b = 4" }), H.note("n", 240, "AND: 1 only where both are 1")),
    S(row("a", 6, 40), row("b", 5, 100), row("r", 7, 170, { label: "a | b = 7" }), H.note("n", 240, "OR: 1 where either is 1")),
    S(row("a", 6, 40), row("b", 5, 100), row("r", 3, 170, { label: "a ^ b = 3" }), H.note("n", 240, "XOR: 1 where they differ. x ^ x = 0")),
    S(row("a", 3, 40, { label: "3" }), row("r", 12, 100, { label: "3 << 2 = 12" }), H.note("n", 180, "Shift left by k = multiply by 2ᵏ; right = divide")),
    S(row("a", 12, 40, { label: "n = 12" }), row("b", 11, 100, { label: "n − 1 = 11" }), row("r", 8, 170, { label: "n & (n−1) = 8" }), H.note("n", 240, "Removes the lowest 1. Power of 2? n & (n−1) == 0")),
    S(H.text("t1", 30, 30, "Check bit k:  (n >> k) & 1", "an-title", 440), H.text("t2", 30, 64, "Set bit k:    n | (1 << k)", "an-title", 440), H.text("t3", 30, 98, "Single number: XOR everything → pairs cancel", "an-title", 440), H.text("t4", 30, 132, "Subsets: masks 0 … 2ⁿ − 1", "an-title", 440))
  ];
  scenes[1].line = [1]; scenes[2].line = [2]; scenes[3].line = [3]; scenes[4].line = [4]; scenes[5].line = [5];
  return {
    id: "bits", course: "dsa:0:0", topics: { dsa: ["Bit manipulation basics"] }, scenes: scenes,
    vintro: "Bit manipulation, in one minute.",
    code: ["a & b     # AND", "a | b     # OR", "a ^ b     # XOR", "a << k    # multiply by 2^k", "n & (n - 1)   # drop the lowest set bit"],
    en: { title: "Bit manipulation basics", crumb: "Data Structures & Algorithms › Basics and complexity › Bit manipulation basics", codeh: "Operators",
      desc: "A free animated lesson on bit manipulation: binary, AND, OR, XOR, shifts and the n & (n − 1) trick.",
      end: "XOR and n & (n − 1) solve a surprising number of interview questions. Practise \"single number\" and \"count bits\".",
      steps: [
        { v: "Computers store numbers in binary. Each place is worth eight, four, two or one. Six is zero one one zero: four plus two.", h: "Numbers in binary", t: "c", b: "<p>Each bit is a power of 2: 8, 4, 2, 1. <code>0110</code> = 4 + 2 = <b>6</b>.</p>", say: "0110 = 6." },
        { v: "AND gives one only where both numbers have a one. Six and five give four.", h: "AND (&)", t: "t", b: "<p><code>6 &amp; 5</code>: 0110 &amp; 0101 = 0100 = 4. Used to <b>check</b> or <b>clear</b> bits.</p>", say: "6 & 5 = 4." },
        { v: "OR gives one where either has a one. Six or five gives seven.", h: "OR (|)", t: "t", b: "<p><code>6 | 5</code>: 0110 | 0101 = 0111 = 7. Used to <b>set</b> bits (turn them on).</p>", say: "6 | 5 = 7." },
        { v: "XOR gives one where the bits are different. Anything XOR itself is zero.", h: "XOR (^)", t: "k", b: "<p><code>6 ^ 5</code> = 0011 = 3. Key facts: <code>x ^ x = 0</code> and <code>x ^ 0 = x</code>. XOR all numbers and every pair cancels, leaving the single one.</p>", say: "x ^ x = 0." },
        { v: "Shifting left by k multiplies by two to the k. Shifting right divides.", h: "Shifts", t: "t", b: "<p><code>3 &lt;&lt; 2</code> = 12. <code>1 &lt;&lt; k</code> makes a mask with only bit k set.</p>", say: "3 << 2 = 12." },
        { v: "n and n minus one removes the lowest one bit. If the result is zero, n is a power of two.", h: "The n & (n − 1) trick", t: "k", b: "<p>12 &amp; 11 = 8: the lowest 1 disappears. Repeat to <b>count 1 bits</b>. <code>n &amp; (n−1) == 0</code> → n is a power of 2.</p>", say: "Drops the lowest 1." },
        { v: "Check a bit, set a bit, cancel pairs with XOR, and use numbers zero to two to the n as masks for every subset.", h: "Cheat sheet", t: "k", b: "<p>Check bit k: <code>(n &gt;&gt; k) &amp; 1</code>. Set it: <code>n | (1 &lt;&lt; k)</code>. Every subset of n items: the numbers 0 to 2ⁿ − 1 as masks.</p>", say: "Masks = subsets." }
      ] }
  };
})();
