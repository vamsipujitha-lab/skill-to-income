// Our own lesson: minimum spanning tree with Kruskal (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var P = { A: [60, 60], B: [230, 40], C: [60, 200], D: [230, 190], E: [400, 120] };
  var E = [["A", "B", 3], ["A", "C", 1], ["B", "D", 4], ["C", "D", 2], ["A", "D", 5], ["B", "E", 6], ["D", "E", 7]];
  function g(ok, bad, cur, note) { var ecls = {}; ok.forEach(function (e) { ecls[e] = "ok"; }); bad.forEach(function (e) { ecls[e] = "dim"; }); if (cur) ecls[cur] = (ecls[cur] || "") + " hot";
    return S(H.graph(P, E, { ecls: ecls }), H.note("n", 250, note)); }
  var scenes = [
    g([], [], null, "Connect all 5 cities with the least total cable"),
    g(["AC"], [], "AC", "Kruskal: sort edges by cost. Take the cheapest: A–C (1)"),
    g(["AC", "CD", "AB"], [], "AB", "Take C–D (2), A–B (3): no loops so far"),
    g(["AC", "CD", "AB"], ["BD"], "BD", "B–D (4) would close a loop → skip"),
    g(["AC", "CD", "AB", "BE"], ["BD", "AD"], "BE", "Skip A–D (5) too. Take B–E (6): everything connected"),
    g(["AC", "CD", "AB", "BE"], ["BD", "AD", "DE"], null, "4 edges for 5 nodes. Total 1+2+3+6 = 12")
  ];
  scenes[1].line = [2, 3, 4, 5]; scenes[3].line = [4]; scenes[4].line = [5];
  return {
    id: "mst", course: "dsa:4:0", topics: { dsa: ["Minimum spanning tree"] }, scenes: scenes,
    vintro: "Minimum spanning trees, in one minute, with Kruskal's algorithm.",
    code: ["kruskal(nodes, edges):", "  sort edges by weight", "  for (u, v, w) in edges:", "    if find(u) == find(v): skip       # would make a loop", "    union(u, v); take the edge", "  # stop after V - 1 edges"],
    en: { title: "Minimum spanning tree: Kruskal and Prim", crumb: "Data Structures & Algorithms › Graph algorithms › Minimum spanning tree", codeh: "Pseudocode",
      desc: "A free animated lesson on minimum spanning trees: connect every node at the lowest total cost with Kruskal's greedy algorithm.",
      end: "Kruskal = sort edges + union-find. Prim = grow from one node with a heap. Both give the same total.",
      steps: [
        { v: "Connect all five cities with cables, so every city is reachable, using the least total cost.", h: "Cheapest network", t: "c", b: "<p>A <b>spanning tree</b> connects all V nodes with V − 1 edges and no loops. The <b>minimum</b> one has the smallest total weight.</p>", say: "Connect all, cheapest." },
        { v: "Kruskal's algorithm sorts the edges by cost and takes the cheapest first. A to C costs one.", h: "Cheapest edge first", t: "k", b: "<p>Sort all edges by weight. Go through them from cheapest to most expensive.</p>", say: "Take A–C (1)." },
        { v: "Take C to D, and A to B. No loops so far.", h: "Keep taking", t: "t", b: "<p>C–D (2) and A–B (3) each connect a city that was not yet connected, so both are taken.</p>", say: "C–D, A–B." },
        { v: "B to D would close a loop, because B and D are already connected. Skip it.", h: "Skip loops", t: "k", b: "<p>B and D are already connected through A and C, so this edge adds nothing. <b>Union-find</b> answers \"already connected?\" in almost O(1).</p>", say: "Skip B–D." },
        { v: "A to D also makes a loop. B to E connects the last city.", h: "Connect the last city", t: "t", b: "<p>A–D (5) is skipped too. B–E (6) brings in E. All 5 nodes are connected.</p>", say: "Take B–E." },
        { v: "Four edges for five nodes, total twelve. Prim's algorithm grows the tree from one node instead, and gives the same total.", h: "The result", t: "k", b: "<p>Total cost 12. Kruskal: <b>O(E log E)</b> for sorting. <b>Prim</b> grows from one node, always adding the cheapest edge leaving the tree (with a min-heap).</p>", say: "Total = 12." }
      ] }
  };
})();
