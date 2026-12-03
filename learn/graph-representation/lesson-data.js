// Our own lesson: graph basics and representation (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var P = { A: [70, 60], B: [190, 40], C: [130, 150], D: [250, 140] }, E = [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"]];
  function g(o) { o = o || {}; return H.graph(P, o.edges || E, { cls: o.cls, ecls: o.ecls, dir: o.dir }); }
  function list(hl) { var rows = [["A", "B C"], ["B", "A D"], ["C", "A D"], ["D", "B C"]]; return { nodes: rows.map(function (r, i) { return { k: "l" + r[0], s: "label", x: 310, y: 30 + i * 34, w: 170, h: 26, t: r[0] + " → " + r[1], c: "an-title " + (hl === r[0] ? "an-hl" : "") }; }) }; }
  var M = [[0, 1, 1, 0], [1, 0, 0, 1], [1, 0, 0, 1], [0, 1, 1, 0]];
  function mat(cls) { return H.grid(M, { x: 330, y: 40, w: 30, cls: cls, colLab: ["A", "B", "C", "D"], rowLab: ["A", "B", "C", "D"], kp: "mx" }); }
  var scenes = [
    S(g(), H.note("n", 200, "Nodes (vertices) joined by edges")),
    S(g({ dir: true }), H.note("n", 200, "Directed: one-way edges (follows, prerequisites)")),
    S(H.graph(P, [["A", "B", 4], ["A", "C", 2], ["B", "D", 5], ["C", "D", 1]], {}), H.note("n", 200, "Weighted: each edge has a cost (distance, time)")),
    S(g({ cls: { A: "cur in" }, ecls: { AB: "hot", AC: "hot" } }), list("A"), H.note("n", 200, "Adjacency list: each node → its neighbours")),
    S(g(), mat({ "0,1": "hit", "0,2": "hit", "1,0": "hit", "2,0": "hit", "1,3": "hit", "3,1": "hit", "2,3": "hit", "3,2": "hit" }), H.note("n", 200, "Adjacency matrix: m[u][v] = 1 if an edge exists")),
    S(H.text("t1", 30, 30, "List: O(V + E) memory · best for sparse graphs", "an-title", 440), H.text("t2", 30, 64, "Matrix: O(V²) memory · edge check in O(1)", "an-title", 440), H.text("t3", 30, 98, "Grids are graphs too: each cell's neighbours", "an-title", 440), H.text("t4", 30, 132, "Interviews: build a list from an edge list first", "an-title", 440))
  ];
  scenes[3].line = [1, 2, 3]; scenes[4].line = [5];
  return {
    id: "graph-representation", course: "dsa:4:0", topics: { dsa: ["Graph basics and representation"] }, scenes: scenes,
    vintro: "Graphs, and how to store them, in one minute.",
    code: ["adj = {node: [] for each node}", "for (u, v) in edges:", "  adj[u].append(v); adj[v].append(u)     # undirected", "", "m = V × V grid of 0s", "for (u, v) in edges: m[u][v] = m[v][u] = 1"],
    en: { title: "Graphs: basics and representation", crumb: "Data Structures & Algorithms › Graph algorithms › Graph basics and representation", codeh: "Pseudocode",
      desc: "A free animated lesson on graphs: nodes and edges, directed and weighted graphs, and adjacency lists vs adjacency matrices.",
      end: "Every graph question starts by building the adjacency list. Make it a habit.",
      steps: [
        { v: "A graph is a set of nodes, joined by edges. Cities and roads, people and friendships.", h: "Nodes and edges", t: "c", b: "<p>A <b>graph</b> has <b>vertices</b> (nodes) and <b>edges</b> (links). Unlike a tree, it can have loops and many paths between two nodes.</p>", say: "4 nodes, 4 edges." },
        { v: "In a directed graph, edges are one way, like follows on social media, or course prerequisites.", h: "Directed graphs", t: "t", b: "<p>A → B does not mean B → A. Examples: Instagram follows, task dependencies, web links.</p>", say: "One-way edges." },
        { v: "In a weighted graph, each edge has a cost, like distance or time.", h: "Weighted graphs", t: "t", b: "<p>Each edge carries a number. Shortest-path and spanning-tree algorithms use these weights.</p>", say: "Edges with costs." },
        { v: "The usual way to store a graph is an adjacency list. Each node keeps a list of its neighbours.", h: "Adjacency list", t: "k", b: "<p>A map (or array) from each node to its neighbours. Memory <b>O(V + E)</b>. Looping over a node's neighbours is fast. This is the default choice.</p>", say: "A → B, C." },
        { v: "An adjacency matrix is a V by V grid. A one at row u, column v means there is an edge.", h: "Adjacency matrix", t: "k", b: "<p>Checking \"is there an edge u–v?\" is O(1), but memory is <b>O(V²)</b> even when there are few edges.</p>", say: "m[u][v] = 1." },
        { v: "Use a list for most graphs. A matrix only for small or very dense graphs. And remember, a grid is a graph too.", h: "Which one?", t: "k", b: "<p>Most real graphs are sparse → adjacency list. Small dense graphs → matrix. A 2D grid is a graph where each cell's neighbours are up, down, left and right.</p>", say: "Default: adjacency list." }
      ] }
  };
})();
