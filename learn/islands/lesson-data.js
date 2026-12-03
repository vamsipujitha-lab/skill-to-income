// Our own lesson: connected components and number of islands (animated flood fill).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var G = [[1, 1, 0, 0, 0], [1, 1, 0, 1, 0], [0, 0, 0, 1, 0], [0, 0, 0, 0, 1]];
  var ISL = { "0,0": 1, "0,1": 1, "1,0": 1, "1,1": 1, "1,3": 2, "2,3": 2, "3,4": 3 };
  function grid(done, cur, count, note) { var cls = {};
    G.forEach(function (row, r) { row.forEach(function (v, c) { var k = r + "," + c; cls[k] = v ? (ISL[k] <= done ? ["", "hit", "in", "win"][ISL[k]] : "") : "out"; if (cur && cur.indexOf(k) >= 0) cls[k] += " cur"; }); });
    var m = G.map(function (row, r) { return row.map(function (v, c) { var k = r + "," + c; return v ? (ISL[k] <= done ? "#" + ISL[k] : "1") : "0"; }); });
    return S(H.grid(m, { x: H.cx(5, 48, 4), y: 40, w: 48, cls: cls }), H.text("cnt", 30, 245, "islands found: " + count, "an-title", 300), H.note("n", 275, note)); }
  var scenes = [
    grid(0, null, 0, "1 = land, 0 = water. How many islands?"),
    grid(0, ["0,0"], 0, "Scan cells. Unvisited land → a new island"),
    grid(1, ["0,0", "0,1", "1,0", "1,1"], 1, "Flood it with DFS/BFS: mark every connected land cell"),
    grid(2, ["1,3", "2,3"], 2, "Keep scanning: next unvisited land → island 2"),
    grid(3, ["3,4"], 3, "Diagonals do not connect → island 3"),
    grid(3, null, 3, "Each cell visited once → O(rows × cols)")
  ];
  scenes[1].line = [3, 4]; scenes[2].line = [5, 8, 9, 10]; scenes[3].line = [4, 5]; scenes[4].line = [10];
  return {
    id: "islands", course: "dsa:4:0", topics: { dsa: ["Connected components and islands"] }, scenes: scenes,
    vintro: "Connected components and number of islands, in one minute.",
    code: ["count_islands(grid):", "  count = 0", "  for every cell (r, c):", "    if grid[r][c] == 1:              # land not yet visited", "      count += 1; flood(r, c)", "  return count", "", "flood(r, c):", "  if out of the grid or grid[r][c] != 1: return", "  grid[r][c] = 2                      # mark visited", "  flood(r+1, c); flood(r-1, c); flood(r, c+1); flood(r, c-1)"],
    en: { title: "Connected components and islands", crumb: "Data Structures & Algorithms › Graph algorithms › Connected components and islands", codeh: "Pseudocode",
      desc: "A free animated lesson on connected components: count islands in a grid by flooding each one with DFS or BFS.",
      end: "Scan + flood counts any kind of group: islands, friend circles, connected networks.",
      steps: [
        { v: "In this grid, one means land and zero means water. An island is a group of land cells joined up, down, left or right.", h: "Count the islands", t: "c", b: "<p>A grid is a graph: each cell is a node, joined to its 4 neighbours. An island is a <b>connected component</b> of land.</p>", say: "How many islands?" },
        { v: "Scan the cells one by one. The first land cell you have not visited starts a new island.", h: "Scan for land", t: "t", b: "<p>Go row by row. Unvisited land = a new island: add 1 to the count.</p>", say: "New island found." },
        { v: "Now flood it. Use depth first or breadth first search to mark every land cell connected to it, so you never count it again.", h: "Flood fill", t: "k", b: "<p>DFS (or BFS) from that cell marks every connected land cell as visited. The whole island is now done.</p>", say: "Mark the whole island." },
        { v: "Keep scanning. The next unvisited land cell starts island two.", h: "Next island", t: "t", b: "<p>Visited cells are skipped, so each island is counted exactly once.</p>", say: "Island 2." },
        { v: "The last cell is only touching the others diagonally, so it is a separate island. Three in total.", h: "Diagonals don't count", t: "t", b: "<p>Only up, down, left and right connect (unless the question says 8 directions).</p>", say: "3 islands." },
        { v: "Every cell is looked at a constant number of times, so this is O of rows times columns.", h: "Cost", t: "k", b: "<p><b>O(rows × cols)</b>. For general graphs: loop over nodes, start a DFS from each unvisited node, and count the starts. Union-find also works.</p>", note: "Recursion on a huge grid can overflow the stack; use BFS with a queue instead.", say: "O(rows × cols)." }
      ] }
  };
})();
