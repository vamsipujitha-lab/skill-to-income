// Our own lesson: DP on stocks (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, P = [7, 1, 5, 3, 6, 4], MINS = [7, 1, 1, 1, 1, 1], BEST = [0, 0, 4, 4, 5, 5];
  function g(i, o) { o = o || {}; var c = {}; for (var j = 0; j < P.length; j++) c[j] = j > i ? "" : "out"; if (i >= 0) c[i] = "cur in"; Object.keys(o.cls || {}).forEach(function (k) { c[k] = o.cls[k]; });
    return S(H.row(P, { title: "Share price each day", cls: c }), H.text("m", 40, 150, "cheapest day so far = " + (i >= 0 ? MINS[i] : "–"), "an-title", 400), H.text("b", 40, 180, "best profit so far = " + (i >= 0 ? BEST[i] : "–"), "an-title", 400), H.note("n", 220, o.note)); }
  var scenes = [
    g(-1, { note: "Buy once, sell once later. Best profit?" }),
    g(1, { cls: { 1: "hit cur" }, note: "Day 1: price 1 is the cheapest so far" }),
    g(2, { cls: { 1: "hit" }, note: "Day 2: sell at 5 − 1 = 4 → best 4" }),
    g(4, { cls: { 1: "hit", 4: "win cur" }, note: "Day 4: 6 − 1 = 5 → best 5" }),
    g(5, { cls: { 1: "hit", 4: "win" }, note: "One pass, O(n): answer 5" }),
    g(5, { cls: { 1: "hit", 2: "win", 3: "hit", 4: "win" }, note: "Many trades allowed? Add every rise: 4 + 3 = 7" }),
    S(H.text("t1", 30, 30, "Harder versions use states per day:", "an-title", 440), H.text("t2", 30, 64, "hold[i] = max(hold[i−1], free[i−1] − price)", "an-title", 440), H.text("t3", 30, 98, "free[i] = max(free[i−1], hold[i−1] + price)", "an-title", 440), H.text("t4", 30, 132, "Add cooldown, fees or k trades as extra states", "an-title", 440))
  ];
  scenes[1].line = [3, 4]; scenes[2].line = [5]; scenes[3].line = [5];
  return {
    id: "dp-stocks", course: "dsa:5:0", topics: { dsa: ["DP on stocks and partitions"] }, scenes: scenes,
    vintro: "Dynamic programming on stock prices, in one minute.",
    code: ["max_profit(prices):          # buy once, sell once", "  low = infinity; best = 0", "  for p in prices:", "    low = min(low, p)", "    best = max(best, p - low)", "  return best"],
    en: { title: "DP on stocks: buy and sell", crumb: "Data Structures & Algorithms › Dynamic programming › DP on stocks and partitions", codeh: "Pseudocode",
      desc: "A free animated lesson on the stock buy-and-sell family: one pass for a single trade, adding every rise for many trades, and state DP for the rest.",
      end: "The stock family is one idea: track what you hold at the end of each day. Practise the six classic versions.",
      steps: [
        { v: "You know a share's price for each day. Buy on one day and sell on a later day. What is the best profit?", h: "Buy low, sell later", t: "c", b: "<p>Prices: 7 1 5 3 6 4. One buy, then one sell on a later day. Trying every pair is O(n²).</p>", say: "Best profit?" },
        { v: "Walk through the days and remember the cheapest price so far. On day one it is one.", h: "Remember the cheapest", t: "k", b: "<p>The best day to have bought, for any selling day, is the cheapest day before it.</p>", say: "Cheapest = 1." },
        { v: "On day two, selling at five gives five minus one, four. That is the best so far.", h: "Profit if sold today", t: "t", b: "<p>Each day: profit = today − cheapest so far. Keep the maximum.</p>", say: "Profit 4." },
        { v: "On day four, six minus one is five. A new best.", h: "A better day", t: "t", b: "<p>Selling at 6 after buying at 1 gives 6 − 1 = <b>5</b>, better than 4.</p>", say: "Profit 5." },
        { v: "One pass gives the answer, five. O of n time and O of one memory.", h: "One pass", t: "k", b: "<p><b>O(n)</b> time, O(1) memory. It is Kadane's idea in another form.</p>", say: "Answer: 5." },
        { v: "If you may trade many times, simply add every price rise. Four plus three is seven.", h: "Many trades", t: "k", b: "<p>With unlimited trades, collect every upward step: (5 − 1) + (6 − 3) = <b>7</b>. A simple greedy works here.</p>", say: "Sum of rises = 7." },
        { v: "Harder versions, with cooldowns, fees or a limit of k trades, keep two states each day: holding a share, or not holding one.", h: "State DP for the rest", t: "k", b: "<p>Keep <b>hold</b> and <b>free</b> (not holding) for each day and move between them. Cooldown, fee and \"at most k trades\" just add states or rules. Partition problems use the same \"state per position\" idea.</p>", say: "hold / free states." }
      ] }
  };
})();
