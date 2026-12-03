// Our own lesson: BFS and DFS (written for Skill to Income Academy). Picture: a small graph; visited nodes get their visit number.
window.LESSON = (function () {
  "use strict";
  var N = { A: [170, 30], B: [90, 95], C: [250, 95], D: [40, 160], E: [140, 160], F: [250, 160], G: [140, 222] };
  var E = [["A", "B"], ["A", "C"], ["B", "D"], ["B", "E"], ["C", "F"], ["E", "G"]], fig;
  var pics = [
    {},
    { m: "q", seen: "A", cur: "A", box: "B C", line: [2, 3, 4, 5, 6, 7, 8] },
    { m: "q", seen: "ABC", cur: "C", box: "D E F", line: [4, 5, 6, 7, 8] },
    { m: "q", seen: "ABCDEFG", cur: "G", box: "", line: [3] },
    { m: "s", seen: "ABDEG", cur: "G", box: "C", path: "ABEG" },
    { m: "s", seen: "ABDEGCF", cur: "F", box: "" },
    { both: 1 }
  ];
  var W = { en: { q: "Queue (first in, first out)", s: "Waiting to explore later", order: "Visit order", empty: "empty", bfs: "BFS", dfs: "DFS" },
            hi: { q: "Queue (पहले आया, पहले गया)", s: "बाद में खोजने के लिए", order: "देखने का क्रम", empty: "खाली", bfs: "BFS", dfs: "DFS" } };
  function graph(P) {
    var seen = (P.seen || "").split(""), box = (P.box || "").split(" ").filter(Boolean), path = (P.path || "").split("");
    var s = "";
    E.forEach(function (e) {
      var a = N[e[0]], b = N[e[1]], on = path.indexOf(e[0]) >= 0 && path.indexOf(e[1]) >= 0;
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + (on ? "var(--gold)" : "var(--line)") + '" stroke-width="' + (on ? 5 : 3) + '"/>';
    });
    Object.keys(N).forEach(function (k) {
      var p = N[k], i = seen.indexOf(k), wait = box.indexOf(k) >= 0, cur = P.cur === k;
      var fill = i >= 0 ? "var(--c1)" : wait ? "var(--c2)" : "var(--bg)", ink = i >= 0 || wait ? "var(--card)" : "var(--ink)";
      s += (cur ? '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="25" fill="none" stroke="var(--gold)" stroke-width="4"/>' : "") +
        '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="19" fill="' + fill + '" stroke="var(--line)" stroke-width="2"/>' +
        '<text x="' + p[0] + '" y="' + (p[1] + 6) + '" text-anchor="middle" font-size="17" font-weight="700" fill="' + ink + '">' + k + "</text>" +
        (i >= 0 ? '<text x="' + (p[0] + 22) + '" y="' + (p[1] - 14) + '" font-size="13" font-weight="700" fill="var(--c1)">' + (i + 1) + "</text>" : "");
    });
    return '<div class="svgbox"><svg viewBox="0 0 300 250" role="img" aria-label="Graph A to G">' + s + "</svg></div>";
  }
  function update(a) {
    var P = a.P, S = a.S, w = W[a.lang], h = graph(P);
    if (P.m) h += '<div class="kv"><span>' + (P.m === "q" ? w.q : w.s) + ": " + (P.box || w.empty) + "</span><span>" + w.order + ": " + P.seen.split("").join(" ") + "</span></div>";
    if (P.both) h += '<div class="kv"><span>' + w.bfs + ": A B C D E F G</span><span>" + w.dfs + ": A B D E G C F</span></div>";
    fig.innerHTML = h + (S.say ? '<p class="say">' + S.say + "</p>" : "");
  }
  return {
    id: "bfs-dfs", course: "dsa:4:0", topics: {dsa:["Breadth-first search (BFS)","Depth-first search (DFS)"]}, pics: pics,
    code: ["bfs(start):", "  queue = [start], seen = {start}", "  while queue is not empty:", "    node = take from the front of queue", "    visit(node)", "    for each neighbour of node:", "      if neighbour not in seen:", "        add it to seen and to the back of queue", "", "dfs: use a stack (or recursion) instead of the queue"],
    en: { title: "BFS and DFS: two ways to explore a graph", crumb: "Data Structures & Algorithms › Graphs › Breadth-first and depth-first search", codeh: "Pseudocode",
      desc: "A free 7-step visual lesson on BFS and DFS in English and Hindi: explore a graph level by level or path by path, then practise.",
      end: "You now know both ways to walk a graph and when to pick each. Practise them on real questions.",
      steps: [
        { h: "A graph is dots and lines", t: "c", b: "<p>A <b>graph</b> is a set of <b>nodes</b> (dots) joined by <b>edges</b> (lines). Cities and roads, people and friendships, web pages and links: all graphs.</p><p>Most graph questions start with one job: visit every node reachable from a start node. There are two ways to do it.</p>", say: "Start at A and visit everything." },
        { h: "BFS: visit near ones first", t: "t", b: "<p><b>Breadth-first search</b> works like ripples in water. Visit A, then put all of A's neighbours, B and C, in a <b>queue</b>.</p><p>A queue is a line at a ticket counter: first in, first out.</p>", say: "Visited A. Queue: B, C." },
        { h: "Level by level", t: "t", b: "<p>Take B from the front, visit it, add its new neighbours D and E to the back. Take C, visit it, add F.</p><p>All nodes 1 step from A are done before any node 2 steps away.</p>", say: "Level 1 (B, C) done. Queue: D, E, F." },
        { h: "BFS finds the shortest path", t: "k", b: "<p>Order: <b>A B C D E F G</b>. Because BFS goes level by level, the first time it reaches a node is by the <b>fewest edges</b>. G is 3 edges from A.</p><p>Use BFS for \"minimum steps\" questions: shortest path in a maze, fewest moves, rotting oranges.</p>", say: "Visited all 7, in levels." },
        { h: "DFS: go deep first", t: "t", b: "<p><b>Depth-first search</b> walks one path as far as it can, then comes back and tries the next. It uses a <b>stack</b>, or simply recursion.</p><p>From A it goes to B, then D (dead end), back to B, then E and G. C is still waiting.</p>", say: "Path A → B → E → G. C waits." },
        { h: "DFS finishes the other side", t: "t", b: "<p>After G there is nothing new, so DFS backs up all the way to A and goes into C, then F.</p><p>Order: <b>A B D E G C F</b>.</p>", note: "Both visit every node and edge once: O(V + E), where V = nodes and E = edges.", say: "Visited all 7, path by path." },
        { h: "Which one to use?", t: "k", b: "<p><b>BFS</b>: shortest path when every edge costs the same, anything level by level.</p><p><b>DFS</b>: explore all paths, count islands and connected parts, find cycles, topological sort, backtracking.</p><p>Both need a <b>seen</b> set. Without it, a graph with a loop makes your program run forever.</p>", say: "Fewest steps → BFS. All paths or parts → DFS." }
      ] },
    hi: { title: "BFS और DFS: graph घूमने के दो तरीके", crumb: "Data Structures & Algorithms › Graphs › Breadth-first and depth-first search", codeh: "स्यूडोकोड",
      end: "अब आप graph घूमने के दोनों तरीके जानते हैं और कब कौन सा चुनना है। असली सवालों पर अभ्यास करें।",
      steps: [
        { h: "Graph यानी बिंदु और रेखाएँ", t: "c", b: "<p><b>Graph</b> में <b>nodes</b> (बिंदु) होते हैं जो <b>edges</b> (रेखाओं) से जुड़े होते हैं। शहर और सड़कें, लोग और दोस्ती, वेब पेज और लिंक: सब graph हैं।</p><p>ज़्यादातर graph सवाल एक काम से शुरू होते हैं: शुरुआती node से पहुँचने लायक हर node देखना। इसके दो तरीके हैं।</p>", say: "A से शुरू करके सब देखें।" },
        { h: "BFS: पास वाले पहले", t: "t", b: "<p><b>Breadth-first search</b> पानी की लहरों जैसा चलता है। A देखें, फिर A के सारे पड़ोसी B और C को एक <b>queue</b> में डालें।</p><p>Queue टिकट खिड़की की लाइन जैसी है: पहले आया, पहले गया।</p>", say: "A देख लिया। Queue: B, C।" },
        { h: "एक-एक स्तर", t: "t", b: "<p>आगे से B निकालें, देखें, उसके नए पड़ोसी D और E पीछे जोड़ें। C निकालें, देखें, F जोड़ें।</p><p>A से 1 कदम वाले सारे node, 2 कदम वाले किसी भी node से पहले पूरे होते हैं।</p>", say: "स्तर 1 (B, C) पूरा। Queue: D, E, F।" },
        { h: "BFS सबसे छोटा रास्ता ढूँढता है", t: "k", b: "<p>क्रम: <b>A B C D E F G</b>। BFS स्तर-दर-स्तर चलता है, इसलिए किसी node तक पहली बार वह <b>सबसे कम edges</b> से पहुँचता है। G, A से 3 edges दूर है।</p><p>\"कम से कम कदम\" वाले सवालों में BFS लें: भूलभुलैया में छोटा रास्ता, सबसे कम चालें, rotting oranges।</p>", say: "सातों देख लिए, स्तर-दर-स्तर।" },
        { h: "DFS: पहले गहराई में", t: "t", b: "<p><b>Depth-first search</b> एक रास्ते पर जितना हो सके उतना आगे जाता है, फिर लौटकर अगला आज़माता है। यह <b>stack</b> या सीधे recursion इस्तेमाल करता है।</p><p>A से B, फिर D (आगे रास्ता नहीं), वापस B, फिर E और G। C अभी इंतज़ार में है।</p>", say: "रास्ता A → B → E → G। C इंतज़ार में।" },
        { h: "DFS दूसरी तरफ़ पूरा करता है", t: "t", b: "<p>G के बाद कुछ नया नहीं, इसलिए DFS लौटकर A तक आता है और C में जाता है, फिर F।</p><p>क्रम: <b>A B D E G C F</b>।</p>", note: "दोनों हर node और edge को एक बार देखते हैं: O(V + E), जहाँ V = nodes और E = edges।", say: "सातों देख लिए, रास्ता-दर-रास्ता।" },
        { h: "कौन सा इस्तेमाल करें?", t: "k", b: "<p><b>BFS</b>: जब हर edge की कीमत बराबर हो तो सबसे छोटा रास्ता, स्तर-दर-स्तर वाला कोई भी काम।</p><p><b>DFS</b>: सारे रास्ते खोजना, islands और जुड़े हिस्से गिनना, cycle ढूँढना, topological sort, backtracking।</p><p>दोनों को <b>seen</b> set चाहिए। इसके बिना loop वाले graph में प्रोग्राम कभी नहीं रुकेगा।</p>", say: "कम कदम → BFS। सारे रास्ते या हिस्से → DFS।" }
      ] },
    mount: function (el) { fig = el; },
    update: update
  };
})();
