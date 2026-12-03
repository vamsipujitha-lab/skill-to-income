// Our own lesson: shortest paths with Dijkstra (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var P = { A: [60, 120], B: [190, 40], C: [190, 200], D: [330, 120], E: [440, 120] };
  var E = [["A", "B", 4], ["A", "C", 1], ["C", "B", 2], ["B", "D", 1], ["C", "D", 5], ["D", "E", 3]];
  function g(dist, done, cur, ecls, note) { var cls = {}, sub = {}; Object.keys(P).forEach(function (k) { sub[k] = dist[k] == null ? "∞" : String(dist[k]); cls[k] = done.indexOf(k) >= 0 ? "hit" : ""; }); if (cur) cls[cur] += " cur";
    return S(H.graph(P, E, { cls: cls, sub: sub, ecls: ecls }), H.note("n", 250, note)); }
  var scenes = [
    g({ A: 0 }, [], "A", {}, "Shortest distance from A to every node? (numbers above = best so far)"),
    g({ A: 0, B: 4, C: 1 }, ["A"], "A", { AB: "hot", AC: "hot" }, "Finish A. Update neighbours: B = 4, C = 1"),
    g({ A: 0, B: 3, C: 1, D: 6 }, ["A", "C"], "C", { CB: "hot", CD: "hot", AC: "ok" }, "Closest unfinished: C (1). Via C: B = 1+2 = 3 (better), D = 6"),
    g({ A: 0, B: 3, C: 1, D: 4 }, ["A", "C", "B"], "B", { BD: "hot", AC: "ok", CB: "ok" }, "Next closest: B (3). D = 3+1 = 4 (better)"),
    g({ A: 0, B: 3, C: 1, D: 4, E: 7 }, ["A", "C", "B", "D", "E"], "E", { AC: "ok", CB: "ok", BD: "ok", DE: "ok" }, "D (4), then E = 7. Path A→C→B→D→E"),
    g({ A: 0, B: 3, C: 1, D: 4, E: 7 }, ["A", "C", "B", "D", "E"], null, {}, "Min-heap picks the closest: O((V + E) log V). No negative edges!")
  ];
  scenes[1].line = [5, 6, 7]; scenes[2].line = [4, 6, 7]; scenes[3].line = [4, 6, 7];
  return {
    id: "dijkstra", course: "dsa:4:0", topics: { dsa: ["Shortest paths"] }, scenes: scenes,
    vintro: "Shortest paths with Dijkstra's algorithm, in one minute.",
    code: ["dijkstra(src):", "  dist = {all: ∞}; dist[src] = 0", "  heap = [(0, src)]", "  while heap:", "    d, u = pop the smallest; if d > dist[u]: continue", "    for (v, w) in adj[u]:", "      if d + w < dist[v]: dist[v] = d + w; push (dist[v], v)"],
    en: { title: "Shortest paths: Dijkstra's algorithm", crumb: "Data Structures & Algorithms › Graph algorithms › Shortest paths", codeh: "Pseudocode",
      desc: "A free animated lesson on Dijkstra's algorithm: always finish the closest node next, and relax its edges, to get shortest paths.",
      end: "BFS for equal weights, Dijkstra for non-negative weights, Bellman-Ford when weights can be negative.",
      steps: [
        { v: "Find the shortest distance from A to every node. The number above each node is the best distance found so far. At the start, only A is known: zero.", h: "Best distance so far", t: "c", b: "<p>Edges have weights (costs). Start with <code>dist[A] = 0</code> and every other node at ∞ (unknown).</p>", say: "A = 0, rest ∞." },
        { v: "Finish A, and update its neighbours. B can be reached in four, C in one.", h: "Relax the edges", t: "k", b: "<p>For each edge A → v with weight w: if <code>dist[A] + w &lt; dist[v]</code>, improve it. This is called <b>relaxing</b> an edge.</p>", say: "B = 4, C = 1." },
        { v: "Always take the closest unfinished node next. That is C, at one. Going through C, B costs only three, which is better than four.", h: "Closest first", t: "k", b: "<p>Pick the unfinished node with the smallest distance: C. Through C, B becomes 1 + 2 = <b>3</b> (better than 4), D becomes 6.</p>", say: "B improves to 3." },
        { v: "Next closest is B, at three. Through B, D becomes four.", h: "Keep going", t: "t", b: "<p>Finish B (3). D = 3 + 1 = <b>4</b>, better than 6.</p>", say: "D improves to 4." },
        { v: "Then D at four, and E at seven. The shortest path to E goes A, C, B, D, E.", h: "All done", t: "t", b: "<p>Once a node is finished, its distance never changes. Shortest path to E: A → C → B → D → E = 7.</p>", say: "E = 7." },
        { v: "A min heap finds the closest node fast. Dijkstra only works when no edge is negative. For negative edges, use Bellman Ford.", h: "Speed and limits", t: "k", b: "<p>With a min-heap: <b>O((V + E) log V)</b>. Requires <b>non-negative</b> weights. Equal weights → plain BFS. Negative weights → Bellman-Ford, O(V × E).</p>", say: "No negative edges." }
      ] }
  };
})();
