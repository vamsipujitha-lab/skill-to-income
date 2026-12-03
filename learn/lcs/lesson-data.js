// Our own lesson: DP on strings, longest common subsequence (animated table).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, A = "ABCDE", B = "ACE", D = [[0, 0, 0, 0, 0, 0], [0, 1, 1, 1, 1, 1], [0, 1, 1, 2, 2, 2], [0, 1, 1, 2, 2, 3]];
  function g(n, o) { o = o || {}; var m = D.map(function (row, r) { return row.map(function (v, c) { return r * 6 + c < n ? v : ""; }); }), cls = {};
    D.forEach(function (row, r) { row.forEach(function (v, c) { cls[r + "," + c] = r * 6 + c < n ? "" : "ghost"; }); });
    Object.keys(o.cls || {}).forEach(function (k) { cls[k] = o.cls[k]; });
    return S(H.grid(m, { x: 120, y: 40, w: 44, cls: cls, colLab: ["", "A", "B", "C", "D", "E"], rowLab: ["", "A", "C", "E"] }), H.note("n", 240, o.note)); }
  var scenes = [
    g(0, { note: "Longest common subsequence of \"ABCDE\" and \"ACE\"?" }),
    g(12, { cls: { "1,1": "hit cur", "0,0": "in" }, note: "A = A → 1 + diagonal (0) = 1" }),
    g(15, { cls: { "2,2": "cur", "1,2": "in", "2,1": "in" }, note: "C ≠ B → max(above, left) = 1" }),
    g(16, { cls: { "2,3": "hit cur", "1,2": "in" }, note: "C = C → 1 + diagonal (1) = 2" }),
    g(24, { cls: { "3,5": "hit cur", "2,4": "in" }, note: "E = E → 1 + 2 = 3. LCS = \"ACE\"" }),
    g(24, { cls: { "1,1": "hit", "2,3": "hit", "3,5": "hit" }, note: "Diagonal steps on matches spell the answer. O(n × m)" })
  ];
  scenes[1].line = [4]; scenes[2].line = [5]; scenes[3].line = [4]; scenes[4].line = [6];
  return {
    id: "lcs", course: "dsa:5:0", topics: { dsa: ["DP on strings"] }, scenes: scenes,
    vintro: "Dynamic programming on strings, in one minute. The longest common subsequence.",
    code: ["lcs(a, b):", "  dp = (len(b)+1) × (len(a)+1) table of 0", "  for i, j over the table:", "    if b[i-1] == a[j-1]: dp[i][j] = 1 + dp[i-1][j-1]", "    else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])", "  return dp[len(b)][len(a)]"],
    en: { title: "DP on strings: longest common subsequence", crumb: "Data Structures & Algorithms › Dynamic programming › DP on strings", codeh: "Pseudocode",
      desc: "A free animated lesson on DP on strings: fill the longest common subsequence table, and see how edit distance uses the same idea.",
      end: "Two strings → a 2D table indexed by prefixes. LCS, edit distance and wildcard matching all follow it.",
      steps: [
        { v: "A subsequence keeps letters in order, but may skip some. What is the longest one shared by A B C D E and A C E?", h: "Shared letters in order", t: "c", b: "<p>A <b>subsequence</b> keeps the order but can skip letters. \"ACE\" is a subsequence of \"ABCDE\". Used in diff tools and DNA matching.</p>", say: "LCS of ABCDE and ACE?" },
        { v: "Each cell is the answer for two prefixes. When the letters match, it is one plus the diagonal cell.", h: "Letters match: 1 + diagonal", t: "k", b: "<p><code>dp[i][j]</code> = LCS of the first i letters of one string and the first j of the other. Match → <code>1 + dp[i−1][j−1]</code>.</p>", say: "A = A → 1." },
        { v: "When they do not match, drop one letter from either string, and take the better of the cell above and the cell to the left.", h: "No match: best of above or left", t: "k", b: "<p>No match → <code>max(dp[i−1][j], dp[i][j−1])</code>: skip a letter from one string or the other.</p>", say: "max(1, 1) = 1." },
        { v: "C matches C. One plus the diagonal, which is one, gives two.", h: "Another match", t: "t", b: "<p>The diagonal holds the LCS of \"A\" and \"AB\" = 1, so this cell is 2.</p>", say: "C = C → 2." },
        { v: "E matches E. The bottom right cell is three: the answer is A C E.", h: "The answer", t: "k", b: "<p>The bottom-right cell holds the answer: <b>3</b>. To print it, walk back from there, taking diagonal steps on matches.</p>", say: "LCS = ACE." },
        { v: "This is O of n times m. Edit distance uses the same table, with insert, delete and replace instead.", h: "Same table, other problems", t: "k", b: "<p><b>O(n × m)</b> time. <b>Edit distance</b> fills a similar table: match → diagonal; else 1 + min(insert, delete, replace).</p>", say: "O(n × m)." }
      ] }
  };
})();
