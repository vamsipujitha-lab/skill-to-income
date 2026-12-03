// Our own lesson: disjoint set union / union-find (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function F(pos, links, cls, note, extra) { var nodes = Object.keys(pos).map(function (k) { return { k: "u:" + k, s: "circle", x: pos[k][0] - 21, y: pos[k][1] - 21, w: 42, h: 42, t: k, c: (cls && cls[k]) || "" }; });
    return S({ nodes: nodes, edges: links.map(function (l) { return { a: "u:" + l[0], b: "u:" + l[1], c: l[2] || "" }; }), h: 220 }, extra || null, H.note("n", 240, note)); }
  var row = { 1: [50, 60], 2: [130, 60], 3: [210, 60], 4: [290, 60], 5: [370, 60], 6: [450, 60] };
  var scenes = [
    F(row, [], {}, "6 people, each in their own group (their own leader)"),
    F({ 1: [50, 60], 2: [50, 150], 3: [210, 60], 4: [290, 60], 5: [370, 60], 6: [450, 60] }, [["2", "1"]], { 1: "hit" }, "union(1, 2): 2 now points to leader 1"),
    F({ 1: [50, 60], 2: [50, 150], 3: [210, 60], 4: [210, 150], 5: [370, 60], 6: [370, 150] }, [["2", "1"], ["4", "3"], ["6", "5"]], { 1: "hit", 3: "hit", 5: "hit" }, "union(3, 4), union(5, 6): three groups"),
    F({ 1: [130, 50], 2: [60, 140], 3: [200, 140], 4: [200, 220], 5: [370, 60], 6: [370, 150] }, [["2", "1"], ["3", "1"], ["4", "3"], ["6", "5"]], { 1: "hit", 5: "hit" }, "union(2, 4): join their leaders, 3 → 1"),
    F({ 1: [130, 50], 2: [60, 140], 3: [200, 140], 4: [200, 220], 5: [370, 60], 6: [370, 150] }, [["2", "1"], ["3", "1", "ok"], ["4", "3", "ok"], ["6", "5"]], { 4: "cur in", 1: "hit" }, "find(4): follow pointers up to the leader → 1"),
    F({ 1: [130, 50], 2: [60, 140], 3: [200, 140], 4: [270, 140], 5: [370, 60], 6: [370, 150] }, [["2", "1"], ["3", "1"], ["4", "1", "ok"], ["6", "5"]], { 4: "hit", 1: "hit" }, "Path compression: 4 now points straight to 1"),
    F({ 1: [130, 50], 2: [60, 140], 3: [200, 140], 4: [270, 140], 5: [370, 60], 6: [370, 150] }, [["2", "1"], ["3", "1"], ["4", "1"], ["6", "5"]], {}, "Same group? find(a) == find(b). Almost O(1) each")
  ];
  scenes[1].line = [5, 6]; scenes[3].line = [5, 6]; scenes[4].line = [1, 2, 3]; scenes[5].line = [2];
  return {
    id: "union-find", course: "dsa:4:0", topics: { dsa: ["Disjoint set union"] }, scenes: scenes,
    vintro: "Union find, also called disjoint set union, in one minute.",
    code: ["find(x):", "  if parent[x] != x: parent[x] = find(parent[x])   # path compression", "  return parent[x]", "", "union(a, b):", "  ra, rb = find(a), find(b)", "  if ra != rb: parent[rb] = ra      # (attach the smaller group under the bigger)"],
    en: { title: "Union-find (disjoint set union)", crumb: "Data Structures & Algorithms › Graph algorithms › Disjoint set union", codeh: "Pseudocode",
      desc: "A free animated lesson on union-find: merge groups, find a group's leader, and make it almost O(1) with path compression.",
      end: "Union-find answers \"are these connected?\" as edges keep arriving. Used in Kruskal, friend circles and redundant connections.",
      steps: [
        { v: "Six people start in six separate groups. Each one is the leader of its own group.", h: "Everyone alone", t: "c", b: "<p>Keep an array <code>parent</code>; at first <code>parent[x] = x</code>: everyone leads their own group.</p>", say: "6 groups." },
        { v: "Union one and two. Two now points to one, the leader of the joined group.", h: "union joins two groups", t: "k", b: "<p><code>union(1, 2)</code>: find both leaders and make one point to the other.</p>", say: "2 → 1." },
        { v: "Union three and four, and five and six. Now there are three groups.", h: "More unions", t: "t", b: "<p>Each union merges two groups into one: {1,2}, {3,4}, {5,6}.</p>", say: "3 groups." },
        { v: "Union two and four. We join their leaders: three now points to one.", h: "Join the leaders", t: "k", b: "<p>Always join <b>leaders</b>, not the nodes themselves: find(2) = 1, find(4) = 3, so 3 → 1.</p>", say: "3 → 1." },
        { v: "Find four follows the pointers up until it reaches the leader, one.", h: "find walks up", t: "t", b: "<p>4 → 3 → 1. The leader identifies the group.</p>", say: "find(4) = 1." },
        { v: "Path compression makes four point straight to the leader, so the next find is instant.", h: "Path compression", t: "k", b: "<p>While walking up, point every node directly at the leader. With union by size too, each operation is almost <b>O(1)</b> (inverse Ackermann).</p>", say: "4 → 1 directly." },
        { v: "Two people are in the same group if they have the same leader.", h: "Same group?", t: "k", b: "<p><code>find(a) == find(b)</code>. Used for Kruskal's MST, counting connected parts, \"redundant connection\" and friend circles.</p>", say: "Same leader → same group." }
      ] }
  };
})();
