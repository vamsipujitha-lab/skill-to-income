// Our own lesson: Huffman coding (animated tree building).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function N(k, x, y, t, c, sub) { return { k: k, s: "circle", x: x - 24, y: y - 24, w: 48, h: 48, t: t, c: c || "", sub: sub }; }
  function sc(nodes, edges, note) { return S({ nodes: nodes, edges: edges.map(function (e) { return { a: e[0], b: e[1], t: e[2], dir: false }; }), h: 250 }, H.note("n", 262, note)); }
  var scenes = [
    sc([N("a", 60, 60, 5, "", "a"), N("b", 160, 60, 2, "", "b"), N("c", 260, 60, 1, "", "c"), N("d", 360, 60, 1, "", "d")], [], "Letter counts: a 5 · b 2 · c 1 · d 1"),
    sc([N("a", 60, 60, 5, "", "a"), N("b", 160, 60, 2, "", "b"), N("c", 280, 200, 1, "", "c"), N("d", 380, 200, 1, "", "d"), N("cd", 330, 120, 2, "hit")], [["cd", "c", "0"], ["cd", "d", "1"]], "Join the two smallest (c, d) → 2"),
    sc([N("a", 60, 60, 5, "", "a"), N("b", 200, 160, 2, "", "b"), N("c", 280, 230, 1, "", "c"), N("d", 380, 230, 1, "", "d"), N("cd", 330, 160, 2), N("bcd", 270, 90, 4, "hit")], [["bcd", "b", "0"], ["bcd", "cd", "1"], ["cd", "c", "0"], ["cd", "d", "1"]], "Join the two smallest again (b, 2) → 4"),
    sc([N("a", 130, 100, 5, "", "a"), N("b", 220, 160, 2, "", "b"), N("c", 280, 230, 1, "", "c"), N("d", 380, 230, 1, "", "d"), N("cd", 330, 160, 2), N("bcd", 270, 100, 4), N("root", 200, 35, 9, "hit")], [["root", "a", "0"], ["root", "bcd", "1"], ["bcd", "b", "0"], ["bcd", "cd", "1"], ["cd", "c", "0"], ["cd", "d", "1"]], "Join a and 4 → 9: the tree is done"),
    sc([N("a", 130, 100, 5, "hit", "a"), N("b", 220, 160, 2, "hit", "b"), N("c", 280, 230, 1, "hit", "c"), N("d", 380, 230, 1, "hit", "d"), N("cd", 330, 160, 2), N("bcd", 270, 100, 4), N("root", 200, 35, 9)], [["root", "a", "0"], ["root", "bcd", "1"], ["bcd", "b", "0"], ["bcd", "cd", "1"], ["cd", "c", "0"], ["cd", "d", "1"]], "a = 0 · b = 10 · c = 110 · d = 111"),
    sc([N("a", 130, 100, 5, "hit", "a"), N("b", 220, 160, 2, "hit", "b"), N("c", 280, 230, 1, "hit", "c"), N("d", 380, 230, 1, "hit", "d"), N("cd", 330, 160, 2), N("bcd", 270, 100, 4), N("root", 200, 35, 9)], [["root", "a", "0"], ["root", "bcd", "1"], ["bcd", "b", "0"], ["bcd", "cd", "1"], ["cd", "c", "0"], ["cd", "d", "1"]], "5×1 + 2×2 + 1×3 + 1×3 = 15 bits (not 18)")
  ];
  scenes[1].line = [3, 4]; scenes[3].line = [5]; scenes[4].line = [6];
  return {
    id: "huffman", course: "dsa:3:1", topics: { dsa: ["Huffman coding"] }, scenes: scenes,
    vintro: "Huffman coding, in one minute. A classic greedy algorithm.",
    code: ["huffman(counts):", "  heap = one node per letter, by count", "  while more than one node:", "    x = pop smallest; y = pop smallest", "    push a new node (count x + y) with children x, y", "  root = the last node", "  code of a letter = path from root (left 0, right 1)"],
    en: { title: "Huffman coding", crumb: "Data Structures & Algorithms › Heaps and greedy › Huffman coding", codeh: "Pseudocode",
      desc: "A free animated lesson on Huffman coding: build the tree by joining the two rarest items, and give frequent letters short codes.",
      end: "Huffman is a heap plus a greedy choice. It is still used inside ZIP, JPEG and MP3.",
      steps: [
        { v: "Count how often each letter appears. A appears five times, b twice, c and d once.", h: "Count the letters", t: "c", b: "<p>Text \"aaaaabbcd\": a 5, b 2, c 1, d 1. With fixed 2-bit codes it needs 9 × 2 = 18 bits.</p>", say: "a 5, b 2, c 1, d 1." },
        { v: "Take the two rarest, c and d, and join them under a new node with count two.", h: "Join the two smallest", t: "k", b: "<p>Use a min-heap. Pop the two smallest (1 and 1), make a parent with count 2, push it back.</p>", say: "c + d → 2." },
        { v: "Again, join the two smallest: b and the new node. Count four.", h: "Repeat", t: "t", b: "<p>The two smallest now are 2 (b) and 2 (the c+d node). Join them into a node with count 4.</p>", say: "b + 2 → 4." },
        { v: "Finally join a and four. The root has count nine, the total.", h: "One tree left", t: "t", b: "<p>5 + 4 = 9. When only one node is left, it is the root.</p>", say: "Root = 9." },
        { v: "Each letter's code is its path from the root: left is zero, right is one. A gets zero, b gets one zero. Frequent letters get short codes.", h: "Read the codes", t: "k", b: "<p>a = 0, b = 10, c = 110, d = 111. No code is the start of another (a <b>prefix code</b>), so decoding is unambiguous.</p>", say: "Short codes for common letters." },
        { v: "The text now takes fifteen bits instead of eighteen. Joining the two smallest is a greedy choice that is proven to be optimal.", h: "Fewer bits", t: "k", b: "<p>5×1 + 2×2 + 1×3 + 1×3 = <b>15 bits</b> instead of 18. Greedy (always join the two smallest) gives the best possible prefix code.</p>", say: "15 bits vs 18." }
      ] }
  };
})();
