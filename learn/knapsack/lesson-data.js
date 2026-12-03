// Our own lesson: subsequences and 0/1 knapsack (animated table).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, D = [[0, 0, 0, 0, 0], [0, 1, 1, 1, 1], [0, 1, 1, 4, 5], [0, 1, 1, 4, 5]];
  function g(n, o) { o = o || {}; var m = D.map(function (row, r) { return row.map(function (v, c) { return r * 5 + c < n ? v : ""; }); }), cls = {};
    D.forEach(function (row, r) { row.forEach(function (v, c) { cls[r + "," + c] = r * 5 + c < n ? "" : "ghost"; }); });
    Object.keys(o.cls || {}).forEach(function (k) { cls[k] = o.cls[k]; });
    return S(H.grid(m, { x: 150, y: 40, w: 46, cls: cls, colLab: ["cap 0", "1", "2", "3", "4"], rowLab: [] }),
      H.text("r0", 10, 52, "no items", "an-idx", 130), H.text("r1", 10, 102, "+ pen (1kg, ₹1)", "an-idx", 130), H.text("r2", 10, 152, "+ book (3kg, ₹4)", "an-idx", 130), H.text("r3", 10, 202, "+ lamp (4kg, ₹5)", "an-idx", 130), H.note("n", 250, o.note)); }
  var scenes = [
    g(0, { note: "Bag holds 4 kg. Pick items (each once) for the most value" }),
    g(10, { note: "No items → value 0. Pen: fits from capacity 1 → ₹1" }),
    g(14, { cls: { "2,3": "hit cur", "1,3": "in", "1,0": "in" }, note: "Book at cap 3: skip (1) or take (4 + dp[1][0]) → 4" }),
    g(15, { cls: { "2,4": "hit cur", "1,4": "in", "1,1": "in" }, note: "Book at cap 4: max(1, 4 + dp[1][1] = 5) → 5" }),
    g(20, { cls: { "3,4": "hit cur", "2,4": "in", "2,0": "in" }, note: "Lamp at cap 4: max(5, 5 + 0) → 5. Answer: ₹5 (pen + book)" }),
    g(20, { note: "Each cell: skip or take. O(items × capacity)" })
  ];
  scenes[1].line = [3, 4]; scenes[2].line = [4, 5]; scenes[3].line = [5]; scenes[4].line = [5, 6];
  return {
    id: "knapsack", course: "dsa:5:0", topics: { dsa: ["Subsequences and knapsack"] }, scenes: scenes,
    vintro: "The zero one knapsack, in one minute.",
    code: ["knapsack(items, W):", "  dp[i][c] = best value using the first i items with capacity c", "  for i from 1 to n:", "    for c from 0 to W:", "      dp[i][c] = dp[i-1][c]                                    # skip item i", "      if w[i] <= c: dp[i][c] = max(dp[i][c], v[i] + dp[i-1][c - w[i]])   # take it", "  return dp[n][W]"],
    en: { title: "0/1 knapsack: pick or skip with a limit", crumb: "Data Structures & Algorithms › Dynamic programming › Subsequences and knapsack", codeh: "Pseudocode",
      desc: "A free animated lesson on the 0/1 knapsack: fill a table where each cell chooses between skipping and taking an item.",
      end: "Subset sum, partition equal subset, target sum and coin change are all knapsack in disguise.",
      steps: [
        { v: "A bag holds four kilograms. Each item can be taken once. Which items give the most value?", h: "Pick or skip, with a limit", t: "c", b: "<p>Items: pen (1 kg, ₹1), book (3 kg, ₹4), lamp (4 kg, ₹5). Capacity 4 kg. Greedy by value fails here; DP does not.</p>", say: "Most value in 4 kg." },
        { v: "The table has one row per item and one column per capacity. With no items, the value is zero. With the pen, any capacity of one or more is worth one.", h: "The table", t: "t", b: "<p><code>dp[i][c]</code> = best value using the first i items with capacity c. Row 0 (no items) is all 0.</p>", say: "Rows = items, columns = capacity." },
        { v: "For the book at capacity three: skip it and keep one, or take it, worth four plus what fits in the remaining zero. Four wins.", h: "Skip or take", t: "k", b: "<p><b>Skip</b>: <code>dp[i−1][c]</code> (the cell above). <b>Take</b>: value + <code>dp[i−1][c − weight]</code> (above, shifted left). Pick the max.</p>", say: "max(1, 4) = 4." },
        { v: "At capacity four, taking the book leaves one kilogram for the pen. Four plus one is five.", h: "Take and still fit more", t: "t", b: "<p>Taking the book leaves 1 kg, where the pen fits: max(1, 4 + dp[1][1]) = max(1, 5) = <b>5</b>.</p>", say: "Book + pen = 5." },
        { v: "The lamp alone is worth five, the same as book plus pen. The answer is five.", h: "The answer", t: "k", b: "<p>max(5, 5 + dp[2][0]) = 5. Answer: <b>₹5</b>. Walk back up the table to see which items were taken.</p>", say: "Answer: ₹5." },
        { v: "Each cell is one choice between skip and take. The cost is items times capacity.", h: "Cost", t: "k", b: "<p><b>O(n × W)</b> time; one row is enough memory if you loop capacity from high to low. Note: this is fast only when W is small.</p>", say: "O(items × capacity)." }
      ] }
  };
})();
