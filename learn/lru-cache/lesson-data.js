// Our own lesson: LRU cache = hash map + doubly linked list (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function C(order, o) { o = o || {}; var items = order.map(function (k) { return { k: k, t: k.toUpperCase(), c: (o.cls && o.cls[k]) || "" }; });
    var parts = [H.list(items, { x: 40, y: 80, w: 56, gap: 50, nullEnd: false }), H.text("mru", 30, 140, "most recent", "an-idx", 90), H.text("lru", 40 + (Math.max(order.length, 1) - 1) * 106 - 10, 140, "least recent", "an-idx", 100), H.note("t", 20, o.title || "LRU cache, capacity 3")];
    if (o.out) parts.push(H.box("n:" + o.out, 400, 170, o.out.toUpperCase(), { w: 56, h: 40, c: "bad" }));
    if (o.note) parts.push(H.note("n", 220, o.note));
    return S.apply(null, parts); }
  var scenes = [
    C(["c", "b", "a"], { note: "Newest on the left, oldest on the right" }),
    C(["a", "c", "b"], { cls: { a: "hit" }, note: "get(A): found → move A to the front" }),
    C(["d", "a", "c"], { cls: { d: "hit" }, out: "b", note: "put(D): full → evict B, the least recently used" }),
    C(["d", "a", "c"], { cls: { c: "cur in" }, title: "How is this O(1)?", note: "Map: key → node (find it instantly)" }),
    C(["d", "a", "c"], { title: "How is this O(1)?", note: "Doubly linked list: unlink and move to front instantly" }),
    S(H.text("t1", 30, 30, "get: map lookup + move to front  → O(1)", "an-title", 440), H.text("t2", 30, 64, "put: add at front; if full, drop the tail  → O(1)", "an-title", 440), H.text("t3", 30, 98, "Python: OrderedDict · Java: LinkedHashMap", "an-title", 440))
  ];
  scenes[1].line = [3, 4]; scenes[2].line = [6, 7, 8]; scenes[3].line = [1]; scenes[4].line = [2];
  return {
    id: "lru-cache", course: "dsa:2:1", topics: { dsa: ["LRU cache"] }, scenes: scenes,
    vintro: "The LRU cache, in one minute.",
    code: ["map = {}                  # key → node", "list = doubly linked list   # front = most recent", "get(key):", "  if key not in map: return -1", "  move map[key] to the front; return its value", "put(key, value):", "  if key in map: update it and move it to the front", "  else: if full, remove the tail node and its key", "        add a new node at the front"],
    en: { title: "LRU cache: a map plus a linked list", crumb: "Data Structures & Algorithms › Linked lists, stacks and queues › LRU cache", codeh: "Pseudocode",
      desc: "A free animated lesson on the LRU cache: keep the most recently used items and evict the oldest, with O(1) get and put.",
      end: "The LRU cache is a design favourite in interviews because it combines two data structures. Build it once yourself.",
      steps: [
        { v: "A cache keeps a few items close for speed. When it is full, an LRU cache throws out the least recently used item.", h: "Keep the recent, drop the old", t: "c", b: "<p>A cache has limited space. <b>LRU</b> (least recently used) evicts the item that has not been used for the longest time.</p>", say: "Capacity 3." },
        { v: "Getting A counts as a use. A moves to the front, as the most recent.", h: "get moves it to the front", t: "t", b: "<p>Every <code>get</code> or <code>put</code> is a use, so that item becomes the most recent.</p>", say: "A is now newest." },
        { v: "Putting D into a full cache evicts B, the item at the back, which was used least recently.", h: "put evicts the oldest", t: "k", b: "<p>The cache is full, so the item at the back (B) is removed before D is added at the front.</p>", say: "B is evicted." },
        { v: "How do we find an item in O of one? A hash map from key to node.", h: "Find in O(1): a map", t: "k", b: "<p>A hash map stores <b>key → node</b>, so we jump straight to C without searching the list.</p>", say: "map[key] → node." },
        { v: "How do we move it in O of one? A doubly linked list. A node can unlink itself, because it knows both neighbours.", h: "Move in O(1): a doubly linked list", t: "k", b: "<p>With <code>prev</code> and <code>next</code>, a node can be unlinked and re-inserted at the front in O(1). The tail is always the least recent.</p>", say: "Unlink, insert at front." },
        { v: "Together, get and put are both O of one. Python's ordered dict and Java's linked hash map already do this.", h: "Both operations O(1)", t: "k", b: "<p>Map + doubly linked list → <b>O(1)</b> get and put. In real code: <code>OrderedDict</code> (Python), <code>LinkedHashMap</code> (Java). Interviews usually want you to build it.</p>", say: "O(1) get and put." }
      ] }
  };
})();
