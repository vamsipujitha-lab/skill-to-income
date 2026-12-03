// Our own lesson: backtracking with 4-Queens (animated board).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function B(q, o) { o = o || {}; var m = [], cls = {};
    for (var r = 0; r < 4; r++) { m.push([]); for (var c = 0; c < 4; c++) { m[r].push(q[r] === c ? "♛" : ""); if (q[r] === c) cls[r + "," + c] = "hit"; } }
    (o.bad || []).forEach(function (p) { cls[p] = "bad"; m[+p[0]][+p[2]] = "♛"; });
    return S(H.grid(m, { x: H.cx(4, 52, 4), y: 40, w: 52, cls: cls, colLab: ["c0", "c1", "c2", "c3"], rowLab: ["r0", "r1", "r2", "r3"] }), o.note ? H.note("n", 270, o.note) : null); }
  var scenes = [
    B([], { note: "Place 4 queens so none attack each other" }),
    B([0], { note: "Row 0: try column 0" }),
    B([0, 2], { note: "Row 1: c0, c1 are attacked → column 2" }),
    B([0, 2], { bad: ["2,0", "2,1", "2,2", "2,3"], note: "Row 2: every column attacked → dead end" }),
    B([0, 3, 1], { note: "Backtrack: move row 1 to column 3, row 2 → column 1" }),
    B([1, 3, 0, 2], { note: "…more backtracking → solution: 1 3 0 2" }),
    B([1, 3, 0, 2], { note: "Try → check → undo. Prune early, save huge time" })
  ];
  scenes[1].line = [3, 4, 5]; scenes[2].line = [4]; scenes[3].line = [4]; scenes[4].line = [7]; scenes[5].line = [2];
  return {
    id: "backtracking", course: "dsa:2:0", topics: { dsa: ["Backtracking"] }, scenes: scenes,
    vintro: "Backtracking, in one minute, with the four queens puzzle.",
    code: ["solve(row):", "  if row == n: save the board; return", "  for col from 0 to n - 1:", "    if safe(row, col):", "      place a queen at (row, col)", "      solve(row + 1)", "      remove the queen               # backtrack"],
    en: { title: "Backtracking: try, check, undo", crumb: "Data Structures & Algorithms › Recursion and backtracking › Backtracking", codeh: "Pseudocode",
      desc: "A free animated lesson on backtracking with the 4-Queens puzzle: place, hit a dead end, undo, and try the next option.",
      end: "N-Queens, Sudoku and word search all use this try-check-undo loop. Practise one of each.",
      steps: [
        { v: "Place four queens on a four by four board, so that no two share a row, a column or a diagonal.", h: "The puzzle", t: "c", b: "<p>Queens attack along rows, columns and diagonals. Put one queen in each row so that none attack each other.</p>", say: "4 queens, no attacks." },
        { v: "Go row by row. In row zero, try the first column.", h: "Try the first option", t: "t", b: "<p>Place a queen at row 0, column 0, then move to the next row.</p>", say: "Row 0 → column 0." },
        { v: "In row one, columns zero and one are attacked. Column two is safe.", h: "Check before placing", t: "t", b: "<p><code>safe(row, col)</code> checks the column and both diagonals. Columns 0 and 1 fail, column 2 works.</p>", say: "Row 1 → column 2." },
        { v: "In row two, every column is attacked. This is a dead end.", h: "A dead end", t: "k", b: "<p>No safe column in row 2. There is no point going deeper: this choice of earlier queens cannot work.</p>", say: "Dead end." },
        { v: "So go back one step, and undo. Move the row one queen to the next safe column, and try again.", h: "Backtrack", t: "k", b: "<p>Remove the queen from row 1 and try its next option, column 3. This <b>undo and try the next</b> step is backtracking.</p>", say: "Undo, try the next column." },
        { v: "After a little more backtracking, we find a solution: columns one, three, zero, two.", h: "A solution", t: "t", b: "<p>Eventually row 0 moves to column 1, and everything fits: 1, 3, 0, 2.</p>", say: "Solved." },
        { v: "Backtracking is try, check, undo. Checking early cuts off whole branches, which is called pruning.", h: "The pattern", t: "k", b: "<p><b>Choose → check → recurse → undo.</b> Checking before going deeper (<b>pruning</b>) skips huge parts of the search. Same loop for Sudoku, word search and combination sum.</p>", say: "Try, check, undo." }
      ] }
  };
})();
