// Our own lesson: greedy algorithms (animated coins).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function coins(list, o) { o = o || {}; return S(H.row(o.avail, { kp: "av", title: o.title, idx: false, w: 52 }), H.row(list.map(function (x) { return x[1]; }), { kp: "pick", keys: list.map(function (x) { return x[0]; }), y: 160, idx: false, w: 52, cls: (function () { var c = {}; list.forEach(function (_, i) { c[i] = o.bad ? "bad" : "hit"; }); return c; })(), title: o.sub }), H.note("n", 250, o.note)); }
  var A = [10, 5, 2, 1];
  var scenes = [
    coins([], { avail: A, title: "Coins: 10 5 2 1 · make 18", sub: "picked", note: "Greedy: take the biggest coin that still fits" }),
    coins([["a", 10]], { avail: A, title: "Coins: 10 5 2 1 · make 18", sub: "picked: 10 (8 left)", note: "10 fits → take it" }),
    coins([["a", 10], ["b", 5], ["c", 2], ["d", 1]], { avail: A, title: "Coins: 10 5 2 1 · make 18", sub: "picked: 10 5 2 1", note: "4 coins: the best possible here" }),
    coins([["e", 4], ["f", 1], ["g", 1]], { avail: [4, 3, 1], title: "Coins: 4 3 1 · make 6", sub: "greedy: 4 1 1 → 3 coins", bad: 1, note: "Greedy fails!" }),
    coins([["h", 3], ["i", 3]], { avail: [4, 3, 1], title: "Coins: 4 3 1 · make 6", sub: "best: 3 3 → 2 coins", note: "This needs dynamic programming" }),
    S(H.text("t1", 30, 30, "Greedy works: activity selection, Huffman,", "an-title", 440), H.text("t2", 30, 58, "  Dijkstra, Kruskal, jump game", "an-title", 440), H.text("t3", 30, 96, "Greedy fails: some coin sets, 0/1 knapsack", "an-title", 440), H.text("t4", 30, 134, "Prove it, or find a counter-example", "an-title", 440))
  ];
  scenes[1].line = [3, 4]; scenes[2].line = [3, 4]; scenes[3].line = [1];
  return {
    id: "greedy", course: "dsa:3:1", topics: { dsa: ["Greedy algorithms"] }, scenes: scenes,
    vintro: "Greedy algorithms, in one minute. And when they fail.",
    code: ["greedy_coins(coins, amount):     # coins sorted biggest first", "  picked = []", "  for c in coins:", "    while c <= amount: picked.append(c); amount -= c", "  return picked"],
    en: { title: "Greedy algorithms: the best choice right now", crumb: "Data Structures & Algorithms › Heaps and greedy › Greedy algorithms", codeh: "Pseudocode",
      desc: "A free animated lesson on greedy algorithms: take the best local choice, see when it works, and see a case where it fails.",
      end: "Greedy is fast and simple, but only correct for some problems. Always test it against a small counter-example.",
      steps: [
        { v: "A greedy algorithm makes the best choice right now, and never goes back. To make eighteen with coins, take the biggest coin that fits.", h: "Take the best right now", t: "c", b: "<p>A <b>greedy</b> algorithm picks the locally best option at each step and never undoes it. Make 18 with coins 10, 5, 2, 1.</p>", say: "Biggest coin first." },
        { v: "Ten fits. Take it. Eight is left.", h: "Take 10", t: "t", b: "<p>10 is the biggest coin that fits in 18, so take it: 18 − 10 = 8 left.</p>", say: "8 left." },
        { v: "Then five, two and one. Four coins, which is the best possible for these coins.", h: "5, 2, 1", t: "t", b: "<p>10 + 5 + 2 + 1 = 18 with 4 coins. For coin sets like Indian rupees this greedy is always optimal.</p>", say: "4 coins." },
        { v: "Now coins four, three and one, to make six. Greedy takes four, then one, then one. Three coins.", h: "A case where it breaks", t: "k", b: "<p>With coins 4, 3, 1 and amount 6, greedy takes 4 + 1 + 1 = <b>3 coins</b>.</p>", say: "Greedy: 3 coins." },
        { v: "But three plus three is only two coins. Greedy was wrong. This problem needs dynamic programming.", h: "The right answer", t: "k", b: "<p>3 + 3 uses <b>2 coins</b>. Taking 4 first looked best but blocked the better answer. For general coin sets, use <b>DP</b> (coin change).</p>", say: "Best: 2 coins." },
        { v: "Greedy works for activity selection, Huffman coding, Dijkstra and Kruskal. Before using it, prove it, or try to find a small counter example.", h: "When greedy is safe", t: "k", b: "<p>Greedy is correct when a local best choice can always be part of an optimal answer. In interviews: explain why, or test small cases by hand. If you find a counter-example, switch to DP.</p>", say: "Prove it or break it." }
      ] }
  };
})();
