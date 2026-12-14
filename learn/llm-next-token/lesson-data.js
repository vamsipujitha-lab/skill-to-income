// Our own lesson: how a large language model (LLM) writes, one token at a time (animated). Picture: a sentence is cut
// into tokens, each token becomes numbers, attention links the words that matter, and probability bars pick the next
// token, which is added and the loop runs again. Written for Skill to Income Academy.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var WORDS = ["The", " capital", " of", " India", " is"];
  // the sentence as token boxes; o.extra adds generated tokens; o.cls marks boxes; o.ids shows token numbers
  function toks(o) {
    o = o || {}; var all = WORDS.concat(o.extra || []), g = 4, w = Math.min(74, Math.floor((472 - g * (all.length - 1)) / all.length)), x0 = Math.round((480 - (all.length * (w + g) - g)) / 2), n = [];
    all.forEach(function (t, i) {
      n.push({ k: "t" + i, s: "box", x: o.joined ? 20 + i * 0 : x0 + i * (w + g), y: o.y || 40, w: o.joined ? 440 : w, h: 40, t: o.joined ? (i === 0 ? all.join("") : "") : t,
        c: "wide sm " + ((o.cls && o.cls[i]) || (i >= WORDS.length ? "win" : "in")) + (o.joined && i ? " ghost" : "") });
      if (o.ids) n.push({ k: "id" + i, s: "label", x: x0 + i * (w + g), y: (o.y || 40) + 44, w: w, h: 18, t: o.ids[i], c: "an-idx" });
    });
    return { nodes: n };
  }
  var IDS = ["791", "6864", "315", "6890", "374", "1561"];
  // probability bars: [label, share 0..1, class]
  function bars(list, y, k) {
    var n = [];
    list.forEach(function (b, i) {
      n.push({ k: (k || "b") + ":l" + i, s: "label", x: 10, y: y + i * 34 + 8, w: 90, h: 20, t: b[0], c: "" });
      n.push({ k: (k || "b") + ":" + i, s: "box", x: 104, y: y + i * 34, w: Math.max(8, Math.round(300 * b[1])), h: 28, t: "", c: "wide sm " + (b[2] || "in") });
      n.push({ k: (k || "b") + ":p" + i, s: "label", x: 112 + Math.max(8, Math.round(300 * b[1])), y: y + i * 34 + 6, w: 60, h: 20, t: Math.round(b[1] * 100) + "%", c: "an-idx" });
    });
    return { nodes: n };
  }
  var scenes = [
    S(H.box("prompt", 20, 40, "The capital of India is …", { w: 440, h: 44, c: "wide hit" }), H.note("n", 110, "You type a prompt. The model must guess what comes next")),
    S(toks({}), H.note("n", 110, "Step 1: the text is cut into tokens (word pieces)")),
    S(toks({ ids: IDS }), H.note("n", 130, "Each token is a number from the model's vocabulary"), H.out("About 4 characters = 1 token in English", { y: 170, h: 34 })),
    S(toks({ cls: { 3: "hit" } }), { nodes: [{ k: "v1", s: "box", x: 14, y: 120, w: 262, h: 34, t: "India → [0.81, −0.12, 0.47 …]", c: "wide sm code hit" }, { k: "v2", s: "box", x: 14, y: 162, w: 262, h: 34, t: "Delhi → [0.79, −0.10, 0.52 …]", c: "wide sm code in" }, { k: "v3", s: "box", x: 14, y: 204, w: 262, h: 34, t: "banana → [−0.33, 0.91, 0.05 …]", c: "wide sm code ghost" }] },
      H.text("close", 290, 150, "close = similar meaning", "an-ptr", 180), H.note("n", 250, "Step 2: each token becomes a list of numbers (an embedding)")),
    S(toks({ cls: { 1: "hit", 3: "hit", 4: "ghost" } }), { nodes: [{ k: "q", s: "box", x: 203, y: 150, w: 74, h: 40, t: " is", c: "wide sm bad" }], edges: [{ a: "q", b: "t3", c: "hot", t: "strong" }, { a: "q", b: "t1", c: "hot", t: "strong" }, { a: "q", b: "t0", c: "dim" }, { a: "q", b: "t2", c: "dim" }] },
      H.note("n", 206, "Step 3: attention links the words that matter"), H.out("\"is\" looks most at \"capital\" and \"India\"", { y: 240, h: 34 })),
    S(toks({ y: 10 }), bars([[" New", 0.71, "hit"], [" Delhi", 0.12], [" a", 0.06], [" located", 0.04], [" Mumbai", 0.02, "bad"]], 70), H.note("n", 250, "Step 4: a score for every possible next token (probabilities)")),
    S(toks({ y: 10, extra: [" New"], ids: null }), bars([[" Delhi", 0.97, "hit"], [" York", 0.01, "bad"], [" Zealand", 0.01, "bad"]], 70, "c"), H.note("n", 190, "Step 5: pick one, add it, and run the whole loop again"), H.out("The model writes one token at a time", { y: 222, h: 34 })),
    S(H.text("tl", 10, 10, "Temperature 0.2 (focused)", "an-title", 220), bars([[" New", 0.94, "hit"], [" Delhi", 0.04], [" a", 0.02]], 40, "lo"),
      H.text("th", 10, 150, "Temperature 1.2 (creative)", "an-title", 220), bars([[" New", 0.38, "hit"], [" Delhi", 0.24], [" a", 0.20], [" located", 0.18]], 180, "hi"),
      H.note("n", 322, "Temperature changes how spread out the choice is")),
    S(toks({ y: 10, extra: [" New", " Delhi", "."], cls: { 0: "ghost", 1: "ghost" } }), { nodes: [{ k: "win", s: "box", x: 130, y: 70, w: 340, h: 30, t: "context window: what the model can see", c: "wide sm win" }] },
      H.note("n", 120, "The context window is the model's short-term memory"), H.out("Too long? Oldest text is cut or summarised", { y: 158, h: 34 }), H.out("Claude: up to about 200,000 tokens", { y: 198, h: 34, k: "o2" })),
    S(toks({ extra: [" New", " Delhi", "."] }), H.note("n", 110, "What a tester checks"), H.out("Same prompt, new words: check the meaning", { y: 150, h: 34 }),
      H.out("Top token can still be wrong: check facts", { y: 190, h: 34, k: "o2" }), H.out("Tokens set the cost and the length limit", { y: 230, h: 34, k: "o3" }))
  ];
  scenes[5].line = [3]; scenes[6].line = [4, 5]; scenes[7].line = [2];
  return {
    id: "llm-next-token", course: "ai:3:1",
    topics: { ai: ["Tokens", "Attention and transformers"], aitest: ["How LLMs work, simply"], claude: ["What Claude is"], ds: ["Transformers and LLMs for data science"] },
    scenes: scenes,
    vintro: "How a large language model writes: tokens, embeddings, attention, probabilities and temperature, one token at a time.",
    code: ["# what happens inside, in plain Python style", "tokens = tokenize(\"The capital of India is\")", "while not finished:", "    scores = model(tokens)           # attention inside", "    next_token = pick(scores, temperature=0.2)", "    tokens.append(next_token)", "print(detokenize(tokens))"],
    en: { title: "How an LLM writes, one token at a time", crumb: "AI › How LLMs work", codeh: "the loop (Python style)",
      desc: "A free animated lesson on how large language models like Claude work: tokens, embeddings, attention, next-token probabilities, temperature, the context window and what testers check.",
      end: "Remember the loop: tokens in, scores out, pick one, add it, repeat. Everything else (cost, limits, varied answers, mistakes) comes from this loop.",
      steps: [
        { v: "You type a prompt. A large language model, such as Claude, does one simple job: it guesses what text comes next.", h: "One job: guess the next piece", t: "c", b: "<p>Chat, summaries, code and test cases all come from repeating this one guess many times.</p>", say: "Guess what comes next." },
        { v: "First the text is cut into tokens. A token is a word or a piece of a word, often with the space in front of it.", h: "Tokens", t: "k", b: "<p>Long or rare words become several tokens. Emojis and Hindi text usually need more tokens than English.</p>", say: "Cut into tokens." },
        { v: "Each token has a number in the model's vocabulary. The model only ever sees numbers, never letters.", h: "Token IDs", t: "k", b: "<p>As a rough rule, 1 token is about 4 characters or three quarters of an English word. Prices and limits are counted in tokens.</p>", say: "Every token is a number." },
        { v: "Each token number becomes a long list of numbers called an embedding. Words with similar meaning get similar numbers, so India sits close to Delhi and far from banana.", h: "Embeddings", t: "k", b: "<p>Real embeddings have hundreds or thousands of numbers. The same idea powers search over your documents (RAG).</p>", say: "Similar meaning, close numbers." },
        { v: "In each layer, attention lets every word look back at the earlier words that matter. To finish the sentence, the word is pays most attention to capital and India.", h: "Attention", t: "k", b: "<p>A model has many layers of attention, one after another. That is the <b>transformer</b>, the T in GPT.</p>", say: "Look back at what matters." },
        { v: "At the end, the model gives a score to every token it knows. Here, New gets 71 percent, Delhi 12 percent, and Mumbai only 2 percent.", h: "Probabilities for the next token", t: "k", b: "<p>The scores always add up to 100%. This last step is called <b>softmax</b>.</p>", say: "New, 71 percent." },
        { v: "The model picks a token, adds it to the text, and runs the whole loop again. After New, Delhi is now 97 percent likely.", h: "Add it and repeat", t: "k", b: "<p>This is why answers appear word by word, and why longer answers take longer and cost more.</p>", say: "Pick, add, repeat." },
        { v: "Temperature changes the choice. A low temperature almost always picks the top token. A high temperature spreads the chances out, so answers vary more.", h: "Temperature", t: "c", b: "<p>Low for facts, code and tests. Higher for ideas and creative writing.</p>", say: "Low is focused, high is creative." },
        { v: "The model can only see a limited number of tokens at once, called the context window. In a very long chat, the oldest text is cut or summarised.", h: "The context window", t: "c", b: "<p>This is why a long chat can forget an early instruction. Start a new chat or repeat the key facts.</p>", say: "Short-term memory." },
        { v: "As a tester: the same prompt can give different words, so check the meaning, not the exact text. The most likely token can still be wrong, so check facts. And count tokens, because they set cost and limits.", h: "What testers check", t: "t", b: "<p>Our LLM-as-a-judge lesson shows how to test answers that change every time.</p>", say: "Check meaning, facts and tokens." }
      ] }
  };
})();
