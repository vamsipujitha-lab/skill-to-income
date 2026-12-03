// Our own lesson: operators in C (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function ex(lines, note) { return S({ nodes: lines.map(function (l, i) { return { k: "e" + i, s: "box", x: 60, y: 20 + i * 46, w: 360, h: 40, t: l[0], c: "code " + (l[1] || "") }; }) }, H.note("n", 20 + lines.length * 46 + 16, note)); }
  var scenes = [
    ex([["17 + 5  →  22"], ["17 - 5  →  12"], ["17 * 5  →  85"], ["17 / 5  →  3", "bad"], ["17 % 5  →  2", "hit"]], "Maths. / on ints drops decimals; % gives the remainder"),
    ex([["x > 3   →  1 (true)"], ["x == 3  →  0 (false)", "hit"], ["x = 3   →  sets x!", "bad"]], "Comparisons give 1 or 0. == compares, = assigns"),
    ex([["a && b  → true if both"], ["a || b  → true if either"], ["!a      → opposite"]], "Logic. && stops early if a is false (short-circuit)"),
    ex([["i++    use, then add 1"], ["++i    add 1, then use"], ["x += 5  same as x = x + 5", "hit"]], "Shortcuts"),
    ex([["2 + 3 * 4   →  14", "hit"], ["(2 + 3) * 4 →  20"]], "* before +. When unsure, add brackets")
  ];
  scenes[0].line = [1, 2]; scenes[1].line = [3, 4]; scenes[2].line = [5]; scenes[3].line = [6]; scenes[4].line = [7];
  return {
    id: "c-operators", course: "c:1:0", topics: { c: ["Operators"] }, scenes: scenes,
    vintro: "Operators in C, in one minute.",
    code: ["int q = 17 / 5;        // 3", "int r = 17 % 5;        // 2  (even? n % 2 == 0)", "if (x == 3) { }        // compare", "if (x = 3)  { }        // BUG: assigns 3, always true", "if (p != NULL && p->ok) { }   // safe: stops if p is NULL", "count++;  total += price;", "int v = (2 + 3) * 4;   // 20"],
    en: { title: "Operators in C", crumb: "C Programming › Basics › Operators", codeh: "C",
      desc: "A free animated lesson on C operators: arithmetic, % remainder, comparisons, = vs ==, logical operators, ++ and precedence.",
      end: "The two bugs to remember: integer division, and = where you meant ==.",
      steps: [
        { v: "Plus, minus and times work as expected. Dividing two ints drops the decimal. Percent gives the remainder.", h: "Arithmetic", t: "c", b: "<p><code>17 / 5</code> = 3 and <code>17 % 5</code> = 2. Use <code>%</code> to test even/odd (<code>n % 2 == 0</code>) or get the last digit.</p>", say: "/ drops decimals, % = remainder." },
        { v: "Comparisons give one for true and zero for false. Double equals compares. Single equals assigns, and is a classic bug inside if.", h: "Comparisons", t: "k", b: "<p>In C, true is 1 (any non-zero) and false is 0. <code>if (x = 3)</code> sets x to 3 and is always true: compile with <code>-Wall</code> to get a warning.</p>", say: "== compares, = assigns." },
        { v: "And, or and not combine conditions. And stops early when the left side is false.", h: "Logical operators", t: "t", b: "<p><code>&amp;&amp;</code>, <code>||</code>, <code>!</code>. Short-circuit: <code>p != NULL &amp;&amp; p-&gt;ok</code> never reads p when it is NULL.</p>", say: "&&, ||, !." },
        { v: "Plus plus adds one. Plus equals adds and assigns.", h: "Shortcuts", t: "t", b: "<p><code>i++</code> and <code>++i</code> both add 1; the difference only matters inside a bigger expression. Avoid using i++ twice in one expression.</p>", say: "i++, +=." },
        { v: "Multiplication happens before addition. When in doubt, add brackets.", h: "Precedence", t: "k", b: "<p><code>2 + 3 * 4</code> is 14. Brackets make intent clear and cost nothing.</p>", say: "Use brackets." }
      ] }
  };
})();
