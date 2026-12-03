// Our own lesson: dynamic programming intro (written for Skill to Income Academy). Picture: a table filled left to right.
window.LESSON = (function () {
  "use strict";
  var DP = [1, 1, 2, 3, 5, 8, 13], fig;
  var pics = [
    { ways: 1 },
    { tree: 1 },
    { fill: 7, memo: 1 },
    { fill: 2, line: [2, 3] },
    { fill: 3, cur: 2, line: [4, 5] },
    { fill: 6, cur: 5, line: [4, 5] },
    { fill: 7, cur: 6, line: [6] },
    { fill: 7, two: 1 }
  ];
  var W = { en: { ways: "Ways to climb 4 stairs, 1 or 2 at a time", tree: "Plain recursion repeats work", calls: "calls", table: "dp[i] = ways to reach stair i", memo: "With a saved table, ways(30) needs about 31 calls", two: "Only the last two are ever needed" },
            hi: { ways: "4 सीढ़ियाँ चढ़ने के तरीके, एक बार में 1 या 2", tree: "सीधी recursion काम दोहराती है", calls: "calls", table: "dp[i] = सीढ़ी i तक पहुँचने के तरीके", memo: "सेव की गई तालिका के साथ ways(30) में करीब 31 calls", two: "हमेशा सिर्फ़ आख़िरी दो चाहिए" } };
  function update(a) {
    var P = a.P, S = a.S, w = W[a.lang], D = window.DRAW, h = "";
    if (P.ways) h = '<p class="figh">' + w.ways + '</p><div class="kv"><span>1+1+1+1</span><span>1+1+2</span><span>1+2+1</span><span>2+1+1</span><span>2+2</span></div><div class="kv"><span>= 5</span></div>';
    else if (P.tree) h = '<p class="figh">' + w.tree + "</p>" + D.cells(["w5", "w4", "w3", "w3", "w2", "w2", "w2"], { 2: "bad", 3: "bad", 4: "win", 5: "win", 6: "win" }, {}, false) +
      '<div class="kv"><span>ways(5): 15 ' + w.calls + "</span><span>ways(30): 2,692,537 " + w.calls + "</span></div>";
    else {
      var vals = DP.map(function (v, i) { return i < P.fill ? v : "?"; }), c = {};
      DP.forEach(function (_, i) { c[i] = i < P.fill ? "hit" : "out"; });
      if (P.cur != null) { c[P.cur] = "hit cur"; c[P.cur - 1] = "in"; c[P.cur - 2] = "in"; }
      if (P.two) { c[4] = "out"; c[3] = "out"; c[2] = "out"; c[1] = "out"; c[0] = "out"; c[5] = "in"; c[6] = "hit cur"; }
      h = '<p class="figh">' + w.table + "</p>" + D.cells(vals, c, P.cur != null ? D.ptrs([[P.cur, "i"], [P.cur - 1, "i-1"], [P.cur - 2, "i-2"]]) : {}) +
        (P.memo ? '<div class="kv"><span>' + w.memo + "</span></div>" : "") + (P.two ? '<div class="kv"><span>' + w.two + ": a, b = b, a + b</span></div>" : "");
    }
    fig.innerHTML = h + (S.say ? '<p class="say">' + S.say + "</p>" : "");
  }
  return {
    id: "dp-intro", course: "dsa:5:0", topics: {dsa:["Memoisation and tabulation","1D DP"],cpp:["Dynamic programming"],java:["Dynamic programming basics"]}, pics: pics,
    code: ["ways(n):", "  dp = new list of size n + 1", "  dp[0] = 1, dp[1] = 1", "  for i from 2 to n:", "    dp[i] = dp[i - 1] + dp[i - 2]", "  return dp[n]"],
    en: { title: "Dynamic programming: never solve the same thing twice", crumb: "Data Structures & Algorithms › Dynamic programming › Memoisation and tabulation", codeh: "Pseudocode",
      desc: "A free 8-step visual lesson introducing dynamic programming in English and Hindi: climbing stairs, memoisation and tabulation, then practise.",
      end: "You know the DP recipe now: state, choice, base case, order. Practise it on 1D DP questions first.",
      steps: [
        { h: "A small counting question", t: "c", b: "<p>You climb a staircase taking <b>1 or 2 steps</b> at a time. In how many different ways can you reach the top?</p><p>For 4 stairs there are <b>5</b> ways. For 40 stairs, writing them all down is impossible. We need a smarter way to count.</p>", say: "4 stairs → 5 ways." },
        { h: "Break it into smaller questions", t: "t", b: "<p>Your last move to stair n was either 1 step (from n − 1) or 2 steps (from n − 2). So:</p><p><code>ways(n) = ways(n − 1) + ways(n − 2)</code></p><p>Plain recursion works, but it solves the same small questions again and again: ways(3) twice and ways(2) three times just for n = 5. For n = 30 it makes <b>2.7 million</b> calls.</p>", say: "The repeats (red, orange) are wasted work." },
        { h: "Memoisation: write answers down", t: "k", b: "<p>Keep a table. Before solving ways(k), look in the table. If the answer is there, use it. If not, solve it once and save it.</p><p>Now each of ways(0) to ways(30) is solved <b>once</b>: about 31 calls instead of 2.7 million. This is <b>top-down</b> DP.</p>", say: "Same recursion, plus a saved table." },
        { h: "Tabulation: fill the table in order", t: "t", b: "<p><b>Bottom-up</b> DP skips recursion. Start with the answers you already know, the <b>base cases</b>: <code>dp[0] = 1</code> (stay at the bottom) and <code>dp[1] = 1</code>.</p>", say: "Base cases filled." },
        { h: "Each box uses the two before it", t: "t", b: "<p><code>dp[2] = dp[1] + dp[0] = 1 + 1 = 2</code>. The blue boxes are the two answers it reads.</p>", say: "dp[2] = 2." },
        { h: "Keep going left to right", t: "t", b: "<p>dp[3] = 3, dp[4] = 5, dp[5] = 3 + 5 = <b>8</b>. Each box is filled once, using answers that are already in the table.</p>", note: "Order matters: every box must be filled after the boxes it needs.", say: "dp[5] = 8." },
        { h: "Answer: dp[6] = 13", t: "k", b: "<p>6 stairs can be climbed in <b>13</b> ways. One loop of n steps: <b>O(n)</b> time instead of about O(2ⁿ).</p>", say: "13 ways for 6 stairs." },
        { h: "The recipe for any DP question", t: "k", b: "<p><b>1. State:</b> what does dp[i] mean? <b>2. Choice:</b> how is it built from smaller answers? <b>3. Base case:</b> the answers you know. <b>4. Order:</b> fill from small to big.</p><p>Bonus: here each box needs only the last two, so you can keep two numbers instead of a table: O(1) space.</p>", note: "Next try: House Robber, Coin Change, Longest Increasing Subsequence.", say: "State · choice · base case · order." }
      ] },
    hi: { title: "Dynamic programming: एक ही सवाल दो बार हल न करें", crumb: "Data Structures & Algorithms › Dynamic programming › Memoisation and tabulation", codeh: "स्यूडोकोड",
      end: "अब आप DP का तरीका जानते हैं: state, choice, base case, order। पहले 1D DP सवालों पर अभ्यास करें।",
      steps: [
        { h: "गिनती का एक छोटा सवाल", t: "c", b: "<p>आप सीढ़ियाँ एक बार में <b>1 या 2</b> कदम से चढ़ते हैं। ऊपर कितने अलग तरीकों से पहुँच सकते हैं?</p><p>4 सीढ़ियों के <b>5</b> तरीके हैं। 40 सीढ़ियों के सारे तरीके लिखना नामुमकिन है। गिनने का समझदार तरीका चाहिए।</p>", say: "4 सीढ़ियाँ → 5 तरीके।" },
        { h: "इसे छोटे सवालों में तोड़ें", t: "t", b: "<p>सीढ़ी n तक आपकी आख़िरी चाल या तो 1 कदम थी (n − 1 से) या 2 कदम (n − 2 से)। इसलिए:</p><p><code>ways(n) = ways(n − 1) + ways(n − 2)</code></p><p>सीधी recursion चलती है, पर वही छोटे सवाल बार-बार हल करती है: n = 5 में ही ways(3) दो बार और ways(2) तीन बार। n = 30 पर <b>27 लाख</b> calls।</p>", say: "दोहराव (लाल, नारंगी) बेकार का काम है।" },
        { h: "Memoisation: जवाब लिख लें", t: "k", b: "<p>एक तालिका रखें। ways(k) हल करने से पहले तालिका देखें। जवाब है तो वही लें। नहीं है तो एक बार हल करके सेव करें।</p><p>अब ways(0) से ways(30) तक हर एक <b>एक बार</b> हल होता है: 27 लाख की जगह करीब 31 calls। यह <b>top-down</b> DP है।</p>", say: "वही recursion, साथ में सेव की गई तालिका।" },
        { h: "Tabulation: तालिका क्रम से भरें", t: "t", b: "<p><b>Bottom-up</b> DP में recursion नहीं होती। उन जवाबों से शुरू करें जो पहले से पता हैं, यानी <b>base cases</b>: <code>dp[0] = 1</code> (नीचे ही रहें) और <code>dp[1] = 1</code>।</p>", say: "Base cases भर गए।" },
        { h: "हर बॉक्स अपने से पहले के दो इस्तेमाल करता है", t: "t", b: "<p><code>dp[2] = dp[1] + dp[0] = 1 + 1 = 2</code>। नीले बॉक्स वे दो जवाब हैं जिन्हें यह पढ़ता है।</p>", say: "dp[2] = 2।" },
        { h: "बाएँ से दाएँ भरते रहें", t: "t", b: "<p>dp[3] = 3, dp[4] = 5, dp[5] = 3 + 5 = <b>8</b>। हर बॉक्स एक बार भरता है, उन जवाबों से जो पहले से तालिका में हैं।</p>", note: "क्रम ज़रूरी है: हर बॉक्स उन बॉक्सों के बाद भरें जिनकी उसे ज़रूरत है।", say: "dp[5] = 8।" },
        { h: "जवाब: dp[6] = 13", t: "k", b: "<p>6 सीढ़ियाँ <b>13</b> तरीकों से चढ़ी जा सकती हैं। n कदम का एक loop: करीब O(2ⁿ) की जगह <b>O(n)</b>।</p>", say: "6 सीढ़ियों के 13 तरीके।" },
        { h: "किसी भी DP सवाल का तरीका", t: "k", b: "<p><b>1. State:</b> dp[i] का मतलब क्या है? <b>2. Choice:</b> यह छोटे जवाबों से कैसे बनता है? <b>3. Base case:</b> जो जवाब पता हैं। <b>4. Order:</b> छोटे से बड़े की ओर भरें।</p><p>बोनस: यहाँ हर बॉक्स को सिर्फ़ आख़िरी दो चाहिए, इसलिए तालिका की जगह दो संख्याएँ रखें: O(1) जगह।</p>", note: "आगे आज़माएँ: House Robber, Coin Change, Longest Increasing Subsequence।", say: "State · choice · base case · order।" }
      ] },
    mount: function (el) { fig = el; },
    update: update
  };
})();
