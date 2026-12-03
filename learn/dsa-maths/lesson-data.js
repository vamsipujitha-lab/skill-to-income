// Our own lesson: basic maths for DSA (animated): digits, GCD, primes, modulo.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function sieve(upto, cross, note) { var v = [], c = {}; for (var i = 2; i <= 25; i++) { v.push(i); var comp = false; for (var p = 2; p <= upto; p++) if (i !== p && i % p === 0) comp = true; c[i - 2] = comp ? "out" : i <= upto ? "hit" : ""; if (cross && i % cross === 0 && i !== cross) c[i - 2] = "bad"; }
    return S(H.row(v.slice(0, 8), { kp: "s1", w: 46, gap: 6, idx: false, cls: c, y: 40 }), H.row(v.slice(8, 16), { kp: "s2", w: 46, gap: 6, idx: false, cls: shift(c, 8), y: 100 }), H.row(v.slice(16), { kp: "s3", w: 46, gap: 6, idx: false, cls: shift(c, 16), y: 160 }), H.note("n", 230, note)); }
  function shift(c, k) { var o = {}; Object.keys(c).forEach(function (i) { if (+i >= k) o[i - k] = c[i]; }); return o; }
  var scenes = [
    S(H.row([4, 7, 2], { title: "Digits of 472: n % 10, then n // 10", cls: { 2: "hit" } }), H.note("n", 150, "472 % 10 = 2 · 472 // 10 = 47 · O(number of digits)")),
    S(H.text("g1", 120, 30, "gcd(48, 18)", "an-title", 240), H.text("g2", 120, 64, "= gcd(18, 48 % 18 = 12)", "an-title", 260), H.text("g3", 120, 98, "= gcd(12, 6)", "an-title", 240), H.text("g4", 120, 132, "= gcd(6, 0) = 6", "an-title", 240), H.note("n", 180, "Euclid: O(log n). lcm(a, b) = a × b / gcd")),
    sieve(1, 0, "Sieve: all primes up to 25"),
    sieve(2, 2, "2 is prime → cross out its multiples"),
    sieve(5, 0, "Then 3, then 5. Stop at √25. Green = primes"),
    S(H.text("m1", 60, 30, "Answers can be huge → return it mod 1,000,000,007", "an-title", 400), H.text("m2", 60, 64, "(a + b) % M = ((a % M) + (b % M)) % M", "an-title", 400), H.text("m3", 60, 98, "(a × b) % M = ((a % M) × (b % M)) % M", "an-title", 400), H.text("m4", 60, 132, "Take % after every step to avoid overflow", "an-title", 400))
  ];
  scenes[1].line = [5, 6]; scenes[3].line = [9, 10]; scenes[4].line = [9, 10];
  return {
    id: "dsa-maths", course: "dsa:0:0", topics: { dsa: ["Basic maths for DSA"] }, scenes: scenes,
    vintro: "Basic maths for coding interviews, in one minute.",
    code: ["digits(n): while n > 0: d = n % 10; n = n // 10", "", "gcd(a, b):", "  while b: a, b = b, a % b", "  return a", "", "sieve(n):", "  prime = [true] * (n + 1)", "  for p from 2 while p * p <= n:", "    if prime[p]: mark p*p, p*p + p, … as not prime"],
    en: { title: "Basic maths for DSA: digits, GCD, primes, modulo", crumb: "Data Structures & Algorithms › Basics and complexity › Basic maths for DSA", codeh: "Pseudocode",
      desc: "A free animated lesson on the maths that coding interviews use: digits, GCD with Euclid, the sieve of primes and modulo arithmetic.",
      end: "These four tools appear again and again in easy and medium questions. Write each from memory.",
      steps: [
        { v: "To get the digits of a number, take n mod ten for the last digit, then divide by ten. Repeat.", h: "Digits", t: "c", b: "<p><code>n % 10</code> gives the last digit; <code>n // 10</code> removes it. Used for reversing numbers, palindromes and digit sums. O(number of digits) = O(log n).</p>", say: "% 10 and // 10." },
        { v: "The greatest common divisor uses Euclid's rule. G C D of a and b equals G C D of b and a mod b. Forty eight and eighteen give six.", h: "GCD with Euclid", t: "k", b: "<p><code>gcd(a, b) = gcd(b, a % b)</code> until b is 0. Very fast: <b>O(log n)</b>. Then <code>lcm = a × b / gcd</code>.</p>", say: "gcd(48, 18) = 6." },
        { v: "To find all primes up to n, use the sieve of Eratosthenes.", h: "The sieve", t: "c", b: "<p>Checking each number separately is slow. The <b>sieve</b> finds every prime up to n at once.</p>", say: "Primes up to 25." },
        { v: "Two is prime, so cross out all its multiples.", h: "Cross out multiples", t: "t", b: "<p>Every multiple of 2 (except 2) is not prime.</p>", say: "Cross out 4, 6, 8…" },
        { v: "Repeat for three and five. You can stop at the square root of n. Whatever is left is prime.", h: "Up to √n", t: "k", b: "<p>Any composite number up to n has a factor ≤ √n, so stop there. <b>O(n log log n)</b>, almost linear.</p>", say: "Green = primes." },
        { v: "When answers get huge, questions ask for the result mod one billion and seven. Take the mod after every addition and multiplication.", h: "Modulo arithmetic", t: "k", b: "<p>(a + b) and (a × b) can be reduced mod M at every step without changing the final answer. This avoids overflow in C++ and Java.</p>", note: "Division does not work this way; it needs a modular inverse.", say: "% M after every step." }
      ] }
  };
})();
