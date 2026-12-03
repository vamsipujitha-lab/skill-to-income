// Our own lesson: cycle detection in directed graphs (animated colouring).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var P = { A: [60, 60], B: [180, 60], C: [300, 60], D: [180, 170], E: [420, 60] }, E = [["A", "B"], ["B", "C"], ["C", "D"], ["D", "B"], ["C", "E"]];
  function g(cls, ecls, note) { return S(H.graph(P, E, { dir: true, cls: cls, ecls: ecls }), H.text("lg", 20, 215, "grey: new · blue: on the path · green: done", "an-idx", 440), H.note("n", 245, note)); }
  var scenes = [
    g({}, {}, "Course prerequisites: is there a loop?"),
    g({ A: "in" }, {}, "DFS from A: mark A as on the current path"),
    g({ A: "in", B: "in", C: "in" }, { AB: "hot", BC: "hot" }, "Go deeper: B, then C (still on the path)"),
    g({ A: "in", B: "in", C: "in", E: "hit" }, { AB: "hot", BC: "hot" }, "E has no way out → finished (green)"),
    g({ A: "in", B: "bad cur", C: "in", D: "in" }, { AB: "hot", BC: "hot", CD: "hot", DB: "hot" }, "D → B, and B is still on the path → CYCLE"),
    g({}, {}, "Undirected graphs: a neighbour already seen that is not your parent → cycle")
  ];
  scenes[1].line = [2]; scenes[2].line = [3, 4]; scenes[3].line = [6]; scenes[4].line = [4];
  return {
    id: "cycle-detection", course: "dsa:4:0", topics: { dsa: ["Cycle detection"] }, scenes: scenes,
    vintro: "Cycle detection in graphs, in one minute.",
    code: ["dfs(u):", "  state[u] = ON_PATH", "  for v in adj[u]:", "    if state[v] == ON_PATH: return CYCLE", "    if state[v] == NEW and dfs(v) == CYCLE: return CYCLE", "  state[u] = DONE", "  return OK"],
    en: { title: "Cycle detection in graphs", crumb: "Data Structures & Algorithms › Graph algorithms › Cycle detection", codeh: "Pseudocode",
      desc: "A free animated lesson on cycle detection: use DFS with three colours to find a loop in a directed graph.",
      end: "Three states (new, on path, done) catch every cycle. The same DFS gives you topological order.",
      steps: [
        { v: "Courses have prerequisites. If there is a loop, nobody can finish. How do we detect a cycle?", h: "Is there a loop?", t: "c", b: "<p>In a directed graph a <b>cycle</b> means you can follow arrows and come back to where you started, like courses that require each other.</p>", say: "Find a loop." },
        { v: "Run depth first search and give every node a state. Mark A as on the current path.", h: "Three states", t: "k", b: "<p><b>New</b> (grey), <b>on the current path</b> (blue), <b>done</b> (green). Start DFS at A.</p>", say: "A is on the path." },
        { v: "Go deeper, to B and then C. Both are on the current path.", h: "Go deeper", t: "t", b: "<p>The blue nodes are the chain of calls currently on the stack.</p>", say: "A → B → C." },
        { v: "E has no outgoing edges. It is finished, so it turns green.", h: "Finished nodes", t: "t", b: "<p>When all of a node's edges are explored, mark it <b>done</b>. Reaching a done node later is fine: no cycle through it.</p>", say: "E is done." },
        { v: "From D we reach B, and B is still on the current path. That arrow closes a loop. Cycle found.", h: "Back to the path = cycle", t: "k", b: "<p>An edge to a node that is <b>still on the path</b> (a back edge) means a cycle: B → C → D → B. O(V + E).</p>", say: "Cycle: B → C → D → B." },
        { v: "For undirected graphs it is simpler. If you meet a node you have already seen, and it is not the node you came from, there is a cycle. Union find also works.", h: "Undirected graphs", t: "k", b: "<p>DFS with a <code>parent</code>: a seen neighbour that is not your parent means a cycle. Or use union-find: an edge joining two nodes already in the same group is a cycle.</p>", say: "Seen and not parent → cycle." }
      ] }
  };
})();
