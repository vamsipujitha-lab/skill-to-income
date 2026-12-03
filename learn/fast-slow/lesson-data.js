// Our own lesson: fast and slow pointers (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var V = [1, 2, 3, 4, 5];
  function mid(s, f, note) { var items = V.map(function (v, i) { return { k: "m" + i, t: v, c: i === s && i === f ? "cur hit" : i === s ? "hit" : i === f ? "bad" : "" }; });
    var p = []; return S(H.list(items, { x: 20, y: 70, w: 52, gap: 30 }), H.text("ps", 20 + s * 82 - 2, 125, "slow", "an-ptr", 56), H.text("pf", 20 + f * 82 - 2, 145, "fast", "an-ptr", 56), H.note("n", 190, note)); }
  // cycle: 1→2→3→4→5→6→3
  var CP = { c1: [40, 110], c2: [120, 110], c3: [200, 110], c4: [290, 60], c5: [380, 110], c6: [290, 160] };
  function cyc(s, f, note, cls) { var nodes = [], edges = [], ks = Object.keys(CP);
    ks.forEach(function (k, i) { nodes.push({ k: k, s: "circle", x: CP[k][0] - 22, y: CP[k][1] - 22, w: 44, h: 44, t: i + 1, c: (cls && cls[k]) || (k === s && k === f ? "cur hit" : k === s ? "hit" : k === f ? "bad" : "") }); });
    [["c1", "c2"], ["c2", "c3"], ["c3", "c4"], ["c4", "c5"], ["c5", "c6"], ["c6", "c3"]].forEach(function (e) { edges.push({ a: e[0], b: e[1] }); });
    nodes.push({ k: "ps", s: "label", x: CP[s][0] - 28, y: CP[s][1] + 24, w: 56, h: 18, t: "slow", c: "an-ptr" });
    nodes.push({ k: "pf", s: "label", x: CP[f][0] - 28, y: CP[f][1] + (s === f ? 42 : 24), w: 56, h: 18, t: "fast", c: "an-ptr" });
    return S({ nodes: nodes, edges: edges, h: 210 }, H.note("n", 220, note)); }
  var scenes = [
    mid(0, 0, "slow moves 1 step, fast moves 2"),
    mid(1, 2, "After 1 move: slow at 2, fast at 3"),
    mid(2, 4, "fast reaches the end → slow is at the middle (3)"),
    cyc("c1", "c1", "Does this list have a loop?"),
    cyc("c2", "c3", "If there is a loop, fast laps slow…"),
    cyc("c4", "c6", "…closing the gap by 1 each move"),
    cyc("c5", "c5", "They meet → there is a cycle", { c5: "cur hit" })
  ];
  scenes[0].line = [2]; scenes[1].line = [4]; scenes[2].line = [5]; scenes[6].line = [5];
  return {
    id: "fast-slow", course: "dsa:2:1", topics: { dsa: ["Fast and slow pointers"] }, scenes: scenes,
    vintro: "Fast and slow pointers, in one minute.",
    code: ["has_cycle(head):", "  slow = fast = head", "  while fast and fast.next:", "    slow = slow.next          # 1 step", "    fast = fast.next.next     # 2 steps", "    if slow == fast: return true", "  return false                # fast fell off the end"],
    en: { title: "Fast and slow pointers", crumb: "Data Structures & Algorithms › Linked lists, stacks and queues › Fast and slow pointers", codeh: "Pseudocode",
      desc: "A free animated lesson on the fast and slow pointer trick: find the middle of a linked list and detect a cycle with O(1) memory.",
      end: "Two pointers at two speeds: middle node, cycle detection, start of a cycle and happy numbers all use it.",
      steps: [
        { v: "Use two pointers. Slow moves one step at a time. Fast moves two.", h: "Two speeds", t: "c", b: "<p>Both start at the head. Each round, <b>slow</b> moves 1 node and <b>fast</b> moves 2.</p>", say: "1 step vs 2 steps." },
        { v: "After one move, slow is at two and fast is at three.", h: "Move together", t: "t", b: "<p>Fast covers twice the distance of slow, so it is always twice as far from the head.</p>", say: "slow 2, fast 3." },
        { v: "When fast reaches the end, slow is exactly in the middle. One pass, no counting.", h: "Find the middle", t: "k", b: "<p>When fast has gone the whole length, slow has gone half of it: the <b>middle node</b>, in one pass and O(1) memory.</p>", say: "Middle = 3." },
        { v: "Now a harder question. Does this list loop back on itself?", h: "Detect a cycle", t: "c", b: "<p>Node 6 points back to node 3, so a simple walk never ends. Remembering every visited node in a set works but uses O(n) memory.</p>", say: "Loop or not?" },
        { v: "If there is a loop, fast goes around it and comes up behind slow.", h: "Fast laps slow", t: "t", b: "<p>Inside the loop, fast gains 1 node on slow every round.</p>", say: "The gap shrinks." },
        { v: "The gap closes by one each move, so fast cannot jump over slow.", h: "Closing the gap", t: "t", b: "<p>Because the gap shrinks by exactly 1, they must land on the same node at some point.</p>", say: "Gap shrinks by 1." },
        { v: "They meet, so there is a cycle. If there were no cycle, fast would simply fall off the end. O of n time, O of one memory.", h: "They meet", t: "k", b: "<p>slow == fast → cycle. fast reaching <code>null</code> → no cycle. <b>O(n)</b> time, <b>O(1)</b> memory (Floyd's algorithm).</p>", note: "To find where the loop starts: move one pointer back to the head and step both by 1; they meet at the start.", say: "Met → cycle." }
      ] }
  };
})();
