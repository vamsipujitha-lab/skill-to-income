// Our own lesson: matrix problems (animated): rotate and spiral.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var M = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
  function G(m, o) { o = o || {}; var keys = {}, nodes = [];
    m.forEach(function (row, r) { row.forEach(function (v, c) { nodes.push({ k: "v" + v, s: "box", x: H.cx(3, 56) + c * 60, y: 50 + r * 60, w: 56, h: 56, t: v, c: (o.cls && o.cls[v]) || "" }); }); });
    var parts = [{ nodes: nodes }];
    if (o.title) parts.push(H.note("t", 14, o.title));
    if (o.note) parts.push(H.note("n", 240, o.note));
    if (o.lab !== false) { for (var i = 0; i < 3; i++) { parts.push(H.text("cl" + i, H.cx(3, 56) + i * 60, 30, "c" + i, "an-idx", 56)); parts.push(H.text("rl" + i, H.cx(3, 56) - 34, 66 + i * 60, "r" + i, "an-idx", 30)); } }
    return S.apply(null, parts); }
  var T = [[1, 4, 7], [2, 5, 8], [3, 6, 9]], ROT = [[7, 4, 1], [8, 5, 2], [9, 6, 3]];
  var sp = [1, 2, 3, 6, 9, 8, 7, 4, 5];
  function spiral(n) { var c = {}; sp.forEach(function (v, i) { c[v] = i < n ? (i === n - 1 ? "hit cur" : "hit") : ""; }); return c; }
  var scenes = [
    G(M, { title: "A matrix: rows and columns", note: "m[r][c]: row first, then column", cls: { 6: "cur in" } }),
    G(T, { title: "Step 1: transpose (swap m[r][c] and m[c][r])", note: "Rows become columns", cls: { 1: "hit", 5: "hit", 9: "hit" } }),
    G(ROT, { title: "Step 2: reverse each row", note: "Rotated 90° clockwise, in place" }),
    G(M, { title: "Spiral order", cls: spiral(3), note: "Top row, left to right" }),
    G(M, { title: "Spiral order", cls: spiral(5), note: "Then down the right column" }),
    G(M, { title: "Spiral order", cls: spiral(9), note: "Bottom, up the left, then the middle: 1 2 3 6 9 8 7 4 5" }),
    G(M, { title: "Search a sorted matrix", cls: { 3: "cur in", 2: "out", 1: "out" }, note: "Start top-right: too big → left, too small → down" })
  ];
  scenes[0].line = [1]; scenes[1].line = [3, 4, 5]; scenes[2].line = [6, 7];
  return {
    id: "matrix", course: "dsa:1:0", topics: { dsa: ["Matrix problems"] }, scenes: scenes,
    vintro: "Matrix problems, in one minute. Rotate and spiral.",
    code: ["x = m[1][2]                # row 1, column 2 → 6", "rotate(m):", "  for r from 0 to n - 1:", "    for c from r + 1 to n - 1:", "      swap m[r][c] and m[c][r]   # transpose", "  for each row in m:", "    reverse(row)"],
    en: { title: "Matrix problems: rotate, spiral and search", crumb: "Data Structures & Algorithms › Arrays and strings › Matrix problems", codeh: "Pseudocode",
      desc: "A free animated lesson on matrix problems: rotate a matrix 90° in place, read it in spiral order, and search a sorted matrix.",
      end: "You know the three matrix tricks interviewers ask most. Practise them on real questions.",
      steps: [
        { v: "A matrix is a grid of rows and columns. m of r, c means row r, then column c.", h: "Rows, then columns", t: "c", b: "<p>A <b>matrix</b> (2D array) is a grid. <code>m[1][2]</code> is <b>row 1, column 2</b>: the value 6. An n × n matrix has n² cells.</p>", say: "m[1][2] = 6." },
        { v: "To rotate ninety degrees clockwise, first transpose: swap each cell with its mirror across the diagonal. Rows become columns.", h: "Rotate, step 1: transpose", t: "t", b: "<p>Swap <code>m[r][c]</code> with <code>m[c][r]</code> for every cell above the diagonal. The diagonal (1, 5, 9) stays put.</p>", say: "Rows become columns." },
        { v: "Then reverse each row. The matrix is now rotated, using no extra grid.", h: "Rotate, step 2: reverse each row", t: "k", b: "<p>Reversing each row finishes the rotation. No second matrix needed: <b>O(n²) time, O(1) extra memory</b>.</p>", note: "For anti-clockwise: transpose, then reverse each column.", say: "Rotated 90° clockwise." },
        { v: "Spiral order walks around the edge. First the top row, left to right.", h: "Spiral: the top row", t: "t", b: "<p>Keep four borders: <b>top, bottom, left, right</b>. Walk the top row, then move the top border down.</p>", say: "1 2 3." },
        { v: "Then down the right column.", h: "Spiral: the right column", t: "t", b: "<p>Walk down the right column, then move the right border in.</p>", say: "6 9." },
        { v: "Then the bottom row right to left, up the left column, and finally the middle.", h: "Spiral: around and in", t: "t", b: "<p>Bottom row right to left, left column upwards, then repeat with the smaller borders until they cross.</p>", say: "1 2 3 6 9 8 7 4 5." },
        { v: "If each row and column is sorted, start at the top right corner. Too big? Move left. Too small? Move down. That is O of rows plus columns.", h: "Search a sorted matrix", t: "k", b: "<p>When rows and columns are sorted, start at the <b>top-right</b>. If the value is too big, the whole column below is bigger too: move left. Too small: move down. <b>O(rows + columns)</b>.</p>", say: "Top-right: left or down." }
      ] }
  };
})();
