// Our own lesson: testing an AI answer with a golden dataset and LLM-as-a-judge (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function B(k, x, y, w, h, t, c) { return { k: k, s: "box", x: x, y: y, w: w, h: h, t: t, c: c }; }
  function pic(o) {
    var n = [B("q", 20, 20, 440, 40, "Q: Can I return shoes after 30 days?", "wide sm " + (o.q || "")), B("bot", 20, 76, 200, 50, "Chatbot", "wide " + (o.bot || "")), B("judge", 260, 76, 200, 50, "Judge AI", "wide " + (o.judge || "ghost"))], e = [];
    if (o.ans) { n.push(B("a", 20, 146, 440, 40, o.ans, "wide sm " + (o.ac || ""))); e.push({ a: "bot", b: "a" }); }
    if (o.exp) n.push(B("x", 20, 200, 440, 40, "Expected: No. Returns within 30 days only.", "wide sm win"));
    if (o.judge === "hit") e.push({ a: "a", b: "judge", c: "ok" });
    return S({ nodes: n, edges: e }, o.out ? H.out(o.out, { y: o.exp ? 256 : 202, h: 30 }) : null, H.note("n", o.exp ? (o.out ? 294 : 256) : o.out ? 240 : 202, o.note));
  }
  var scenes = [
    pic({ bot: "hit", note: "AI answers change from run to run. How do we test them?" }),
    pic({ ans: "Yes! You can return shoes any time.", ac: "bad", note: "A confident wrong answer: a hallucination" }),
    pic({ exp: 1, ans: "Yes! You can return shoes any time.", ac: "bad", note: "Golden dataset: questions with the answers we expect" }),
    pic({ exp: 1, ans: "Sorry, returns are only accepted within 30 days.", ac: "in", note: "Exact match fails: the words differ, the meaning is right", out: "== \"No. Returns within 30 days only.\" → FALSE" }),
    pic({ exp: 1, ans: "Sorry, returns are only accepted within 30 days.", ac: "in", judge: "hit", note: "LLM-as-a-judge scores meaning against a rubric", out: "correctness: 0.9 ≥ 0.7 → PASS" }),
    pic({ exp: 1, ans: "Returns are only accepted within 30 days, as clearly explained in our detailed policy.", ac: "in", judge: "bad", note: "Judges have biases: they like long, confident answers", out: "Check a sample of judge scores by hand" })
  ];
  scenes[4].line = [3, 4, 5, 6]; scenes[3].line = [1, 2];
  return {
    id: "llm-judge", course: "aitest:4:0", topics: { aitest: ["Golden datasets and expected behaviour", "LLM-as-a-judge and its biases", "How AI apps fail"] }, scenes: scenes,
    vintro: "How testers check AI answers: golden datasets and LLM-as-a-judge.",
    code: ["# promptfooconfig.yaml", "tests:", "  - vars: { question: \"Can I return shoes after 30 days?\" }", "    assert:", "      - type: llm-rubric", "        value: \"Says returns are only allowed within 30 days\""],
    en: { title: "Testing AI answers: golden datasets and LLM-as-a-judge", crumb: "AI in Testing › Testing LLM and AI apps › LLM-as-a-judge", codeh: "Promptfoo",
      desc: "A free animated lesson on testing chatbot answers: hallucinations, golden datasets, why exact match fails, and how LLM-as-a-judge scores meaning, with its biases.",
      end: "Write 20 golden questions for a chatbot you use, then score its answers with a Promptfoo llm-rubric check.",
      steps: [
        { v: "A chatbot gives a slightly different answer every time. So how do we write a test for it?", h: "AI answers are not fixed", t: "c", b: "<p>Normal tests compare to one exact value. AI apps need a different kind of check.</p>", say: "Same question, different words." },
        { v: "Here the bot says you can return shoes any time. That is wrong, and it says it confidently. This is called a hallucination.", h: "Hallucination", t: "k", b: "<p>Hallucinations are the number-one risk companies want testers to catch: wrong prices, wrong policies, made-up facts.</p>", say: "Confident and wrong." },
        { v: "We build a golden dataset: a fixed list of real questions with the answer we expect for each one.", h: "Golden dataset", t: "t", b: "<p>Start with 20 to 50 questions from real users and business rules. Add every bug you find as a new row.</p>", say: "Questions plus expected answers." },
        { v: "Now the bot answers correctly, in different words. An exact string match would still fail. So exact match is the wrong tool.", h: "Exact match does not work", t: "k", b: "<p>Use exact checks only for fixed formats: JSON keys, numbers, required phrases.</p>", say: "Right meaning, different words." },
        { v: "An LLM as a judge reads the answer and a rubric, then gives a score. If the score is above our threshold, the test passes.", h: "LLM-as-a-judge", t: "t", b: "<p>Tools like Promptfoo and DeepEval do this for you. Write the rubric as plainly as an acceptance criterion.</p>", say: "Score the meaning." },
        { v: "But judges have biases. They often prefer longer and more confident answers. So check a sample of the judge's scores yourself.", h: "Judge the judge", t: "k", b: "<p>Known biases: length, position (first option wins) and self-preference. Spot-check scores by hand, every release.</p>", say: "Trust, but verify." }
      ] }
  };
})();
