// Our own lesson: how RAG apps work and how RAGAS-style metrics test them (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function B(k, x, y, w, h, t, c) { return { k: k, s: "box", x: x, y: y, w: w, h: h, t: t, c: c }; }
  var DOCS = [["d1", "Returns: 30 days"], ["d2", "Shipping: 5 days"], ["d3", "Refund: 7 days"], ["d4", "Store hours"]];
  function pic(o) {
    var n = [B("q", 20, 16, 440, 36, "Q: How long do refunds take?", "wide sm " + (o.on === "q" ? "hit" : ""))], e = [];
    DOCS.forEach(function (d, i) { var c = "ghost"; if (o.got && o.got.indexOf(d[0]) >= 0) c = o.wrong && o.wrong.indexOf(d[0]) >= 0 ? "bad" : "win"; n.push(B(d[0], 20 + i * 112, 76, 104, 44, d[1], "wide sm " + c)); });
    if (o.ans) { n.push(B("ans", 20, 146, 440, 40, o.ans, "wide sm " + (o.ac || "in"))); (o.got || []).forEach(function (g) { e.push({ a: g, b: "ans", c: "ok" }); }); }
    return S({ nodes: n, edges: e }, o.out ? H.out(o.out, { y: 202, h: 30 }) : null, H.note("n", o.out ? 240 : 202, o.note));
  }
  var scenes = [
    pic({ on: "q", note: "RAG: search the documents, then answer" }),
    pic({ got: ["d3"], note: "Step 1, retrieval: find the documents that match the question" }),
    pic({ got: ["d3"], ans: "Refunds take up to 7 days.", note: "Step 2, generation: answer using only those documents" }),
    pic({ got: ["d1", "d2"], wrong: ["d1", "d2"], ans: "Refunds take 30 days.", ac: "bad", note: "Retrieval failed: wrong documents → wrong answer", out: "context recall: 0.0" }),
    pic({ got: ["d3"], ans: "Refunds take 7 days, or 2 days for gold members.", ac: "bad", note: "Right document, but the answer adds facts not in it", out: "faithfulness: 0.5" }),
    pic({ got: ["d3", "d4"], wrong: ["d4"], ans: "Refunds take up to 7 days.", note: "Extra noise in the context lowers precision", out: "context precision: 0.5" }),
    pic({ got: ["d3"], ans: "Refunds take up to 7 days.", note: "Test both halves: retrieval and the answer", out: "recall 1.0 · precision 1.0 · faithfulness 1.0" })
  ];
  return {
    id: "rag-eval", course: "aitest:4:0", topics: { aitest: ["RAGAS: testing RAG answers", "DeepEval: pytest-style AI tests"] }, scenes: scenes,
    vintro: "How RAG chatbots find documents and answer, and the four numbers testers use to check them.",
    code: ["from ragas import evaluate", "from ragas.metrics import faithfulness, answer_relevancy, context_precision, context_recall", "result = evaluate(dataset, metrics=[faithfulness, answer_relevancy, context_precision, context_recall])", "print(result)"],
    en: { title: "Testing RAG apps: retrieval and faithfulness", crumb: "AI in Testing › Testing LLM and AI apps › RAGAS", codeh: "Python",
      desc: "A free animated lesson on testing RAG chatbots: how retrieval and generation work, and what context recall, context precision and faithfulness measure.",
      end: "When a RAG answer is wrong, first ask: did it find the right documents? Then: did it stay faithful to them?",
      steps: [
        { v: "Many company chatbots use RAG, retrieval augmented generation. They search the company's documents first, then the AI writes an answer from them.", h: "What RAG is", t: "c", b: "<p>RAG lets a general AI answer about <b>your</b> policies and products without retraining it.</p>", say: "Search, then answer." },
        { v: "Step one is retrieval. The app finds the documents that best match the question. Here, the refund policy.", h: "Retrieval", t: "t", b: "<p>Retrieval is a search problem. It can fail on its own, before the AI writes a word.</p>", say: "Found: Refund, 7 days." },
        { v: "Step two is generation. The AI writes an answer using only those documents.", h: "Generation", t: "t", b: "<p>A good answer uses the documents and nothing else.</p>", say: "Refunds take up to 7 days." },
        { v: "If retrieval picks the wrong documents, like returns and shipping, the answer is wrong too. Context recall measures whether the needed documents were found.", h: "Context recall", t: "k", b: "<p><b>Context recall</b>: did we retrieve everything needed to answer? Low recall means fix the search, not the prompt.</p>", say: "Wrong documents, wrong answer." },
        { v: "Here the right document was found, but the AI added a fact about gold members that is not in it. Faithfulness catches this.", h: "Faithfulness", t: "k", b: "<p><b>Faithfulness</b>: is every claim in the answer supported by the retrieved documents? Low faithfulness means hallucination.</p>", say: "Made-up extra fact." },
        { v: "If extra, unrelated documents come back, the AI can get confused. Context precision measures how much of what was retrieved was actually useful.", h: "Context precision", t: "t", b: "<p><b>Context precision</b>: how much of the retrieved text is relevant? <b>Answer relevancy</b>: does the answer address the question?</p>", say: "Noise in the context." },
        { v: "So test both halves: the search and the answer. Tools like RAGAS and DeepEval calculate these scores for your whole golden dataset.", h: "Test both halves", t: "t", b: "<p>Run these metrics in CI with a threshold, so a new prompt or model cannot quietly make answers worse.</p>", say: "All scores green." }
      ] }
  };
})();
