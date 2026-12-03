// Our own lesson: topological sort with Kahn's algorithm (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var P = { Maths: [80, 60], Code: [80, 170], DSA: [250, 115], Web: [400, 60], Job: [400, 170] };
  var E = [["Maths", "DSA"], ["Code", "DSA"], ["Code", "Web"], ["DSA", "Job"], ["Web", "Job"]];
  function g(done, ready, deg, note) { var cls = {}, sub = {}; Object.keys(P).forEach(function (k) { cls[k] = done.indexOf(k) >= 0 ? "out" : ready.indexOf(k) >= 0 ? "hit" : ""; sub[k] = "in: " + deg[k]; });
    var gr = H.graph(P, E, { dir: true, cls: cls, sub: sub }); gr.nodes.forEach(function (n) { n.s = "box"; n.w = 76; n.x = P[n.k.slice(2)][0] - 38; n.c += " sm"; });
    return S(gr, H.row(done, { kp: "o", keys: done, w: 76, gap: 6, y: 248, idx: false, title: "order" }), H.note("n", 340, note)); }
  var scenes = [
    g([], [], { Maths: 0, Code: 0, DSA: 2, Web: 1, Job: 2 }, "Order the courses so every prerequisite comes first"),
    g([], ["Maths", "Code"], { Maths: 0, Code: 0, DSA: 2, Web: 1, Job: 2 }, "Count incoming edges. In-degree 0 → ready (queue)"),
    g(["Maths"], ["Code"], { Maths: 0, Code: 0, DSA: 1, Web: 1, Job: 2 }, "Take Maths; DSA now needs 1 less"),
    g(["Maths", "Code"], ["DSA", "Web"], { Maths: 0, Code: 0, DSA: 0, Web: 0, Job: 2 }, "Take Code → DSA and Web become ready"),
    g(["Maths", "Code", "DSA", "Web", "Job"], [], { Maths: 0, Code: 0, DSA: 0, Web: 0, Job: 0 }, "Keep going. Order: Maths Code DSA Web Job"),
    g([], [], { Maths: 0, Code: 0, DSA: 2, Web: 1, Job: 2 }, "If some nodes never reach 0 → there is a cycle")
  ];
  scenes[1].line = [2, 3]; scenes[2].line = [5, 6, 7, 8]; scenes[3].line = [7, 8]; scenes[5].line = [9];
  return {
    id: "topo-sort", course: "dsa:4:0", topics: { dsa: ["Topological sort"] }, scenes: scenes,
    vintro: "Topological sort, in one minute.",
    code: ["topo(nodes, edges):", "  indeg[v] = number of edges into v", "  queue = all nodes with indeg 0", "  order = []", "  while queue:", "    u = queue.pop_front(); order.append(u)", "    for v in adj[u]:", "      indeg[v] -= 1; if indeg[v] == 0: queue.append(v)", "  if len(order) < len(nodes): there is a cycle"],
    en: { title: "Topological sort: order with dependencies", crumb: "Data Structures & Algorithms › Graph algorithms › Topological sort", codeh: "Pseudocode",
      desc: "A free animated lesson on topological sort with Kahn's algorithm: order tasks so every prerequisite comes first, and detect cycles.",
      end: "Course schedule, build order, task planning: all topological sort. Learn both Kahn's (BFS) and the DFS version.",
      steps: [
        { v: "Some courses need others first. Find an order where every prerequisite comes before the course that needs it.", h: "Order with prerequisites", t: "c", b: "<p>An arrow A → B means \"A before B\". A <b>topological order</b> lists every node after all its prerequisites. Only possible if there is no cycle.</p>", say: "Prerequisites first." },
        { v: "Count the incoming arrows of each node. Nodes with zero are ready to start. Put them in a queue.", h: "In-degree", t: "k", b: "<p>The <b>in-degree</b> is the number of arrows coming in. In-degree 0 = no prerequisites left: ready.</p>", say: "Maths and Code are ready." },
        { v: "Take Maths and add it to the order. Its arrow to D S A is removed, so D S A needs one less.", h: "Take a ready node", t: "t", b: "<p>Remove the node and its outgoing arrows: each neighbour's in-degree drops by 1.</p>", say: "DSA needs 1 more." },
        { v: "Take Code. Now D S A and Web have no prerequisites left. They become ready.", h: "New nodes become ready", t: "t", b: "<p>When a neighbour's in-degree hits 0, add it to the queue.</p>", say: "DSA, Web ready." },
        { v: "Keep going until the queue is empty. The order is Maths, Code, D S A, Web, Job.", h: "The order", t: "k", b: "<p>Maths → Code → DSA → Web → Job. Each node and edge handled once: <b>O(V + E)</b>. There can be more than one valid order.</p>", say: "Done." },
        { v: "If the queue empties but some nodes still have arrows coming in, they are stuck in a cycle. So there is no valid order.", h: "Cycle check for free", t: "k", b: "<p>If <code>order</code> has fewer nodes than the graph, the rest are in a cycle: \"course schedule\" returns false.</p>", say: "Leftovers → cycle." }
      ] }
  };
})();
