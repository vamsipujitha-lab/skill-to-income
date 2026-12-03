// Our own lesson: 2D and grid DP, unique paths (animated table filling).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, D = [[1, 1, 1, 1], [1, 2, 3, 4], [1, 3, 6, 10]];
  function g(n, cur, note) { var m = D.map(function (row, r) { return row.map(function (v, c) { return r * 4 + c < n ? v : ""; }); }), cls = {};
    D.forEach(function (row, r) { row.forEach(function (v, c) { cls[r + "," + c] = r * 4 + c < n ? "hit" : "ghost"; }); });
    if (cur) { cls[cur[0] + "," + cur[1]] = "hit cur"; if (cur[0] > 0) cls[(cur[0] - 1) + "," + cur[1]] = "in"; if (cur[1] > 0) cls[cur[0] + "," + (cur[1] - 1)] = "in"; }
    return S(H.grid(m, { x: H.cx(4, 60, 4), y: 40, w: 60, cls: cls }), H.text("s", H.cx(4, 60, 4) - 8, 236, "start ↖", "an-ptr", 80), H.text("e", H.cx(4, 60, 4) + 200, 236, "↘ end", "an-ptr", 80), H.note("n", 268, note)); }
  var scenes = [
    g(0, null, "Robot moves only right or down. How many paths to the end?"),
    g(4, null, "Top row: only one way (keep going right) → all 1"),
    g(5, [1, 0], "Left column: only one way (keep going down) → 1"),
    g(6, [1, 1], "Every other cell: from above + from the left = 1 + 1 = 2"),
    g(9, [2, 0], "Fill row by row, so the cells needed are already done"),
    g(12, [2, 3], "End cell: 4 + 6 = 10 paths"),
    g(12, null, "O(rows × cols). Keep just one row → O(cols) memory")
  ];
  scenes[1].line = [2]; scenes[2].line = [2]; scenes[3].line = [5]; scenes[5].line = [5, 6];
  return {
    id: "grid-dp", course: "dsa:5:0", topics: { dsa: ["2D and grid DP"] }, scenes: scenes,
    vintro: "Grid dynamic programming, in one minute. Counting paths.",
    code: ["paths(rows, cols):", "  dp = grid filled with 1     # first row and column", "  for r from 1 to rows - 1:", "    for c from 1 to cols - 1:", "      dp[r][c] = dp[r-1][c] + dp[r][c-1]", "  return dp[rows-1][cols-1]"],
    en: { title: "Grid DP: counting paths", crumb: "Data Structures & Algorithms › Dynamic programming › 2D and grid DP", codeh: "Pseudocode",
      desc: "A free animated lesson on 2D dynamic programming: fill a grid where each cell adds the cells above and to the left.",
      end: "Unique paths, minimum path sum, paths with obstacles: same table, small changes.",
      steps: [
        { v: "A robot starts at the top left and can only move right or down. How many different paths reach the bottom right?", h: "Count the paths", t: "c", b: "<p>A 3 × 4 grid. Moves: right or down only. Trying every path takes exponential time; a table takes O(rows × cols).</p>", say: "Only right or down." },
        { v: "Every cell in the top row can be reached in only one way: by moving right all the time.", h: "Base case: top row", t: "t", b: "<p>The first row and first column are base cases: exactly 1 way each.</p>", say: "Top row = 1." },
        { v: "The left column is the same: only straight down.", h: "Base case: left column", t: "t", b: "<p>To reach any cell in column 0, the robot must only move down.</p>", say: "Left column = 1." },
        { v: "Any other cell can only be entered from above or from the left. So its count is the cell above plus the cell to the left.", h: "Above + left", t: "k", b: "<p>The last move into a cell is either down (from above) or right (from the left). So <code>dp[r][c] = dp[r−1][c] + dp[r][c−1]</code>.</p>", say: "1 + 1 = 2." },
        { v: "Fill the table row by row, left to right, so the cells you need are always ready.", h: "Fill in order", t: "t", b: "<p>Row by row guarantees the cell above and the cell to the left are already filled.</p>", say: "Row by row." },
        { v: "The end cell is four plus six: ten paths.", h: "The answer", t: "k", b: "<p>The end cell adds the cell above (4) and the cell to the left (6): <code>dp[2][3] = 10</code>.</p>", say: "10 paths." },
        { v: "This is O of rows times columns. Since each row only needs the row above, one row of memory is enough.", h: "Cost and memory trick", t: "k", b: "<p><b>O(rows × cols)</b> time. Each row only reads the row above, so one array of size cols is enough. With obstacles, set blocked cells to 0. For minimum path sum, use <code>min</code> instead of <code>+</code>.</p>", say: "O(rows × cols)." }
      ] }
  };
})();
