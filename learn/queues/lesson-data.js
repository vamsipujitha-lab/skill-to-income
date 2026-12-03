// Our own lesson: queues and deques (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function Q(keys, o) { o = o || {}; var p = {}; if (keys.length) { p.front = 0; p.back = keys.length - 1; }
    return S(H.row(keys.map(function (k) { return k.toUpperCase(); }), { keys: keys, kp: "q", w: 52, idx: false, cls: o.cls, ptr: o.ptr === false ? {} : p, title: o.title || "Queue: join at the back, leave from the front" }), o.out ? H.box("q:" + o.out, 400, 150, o.out.toUpperCase(), { w: 52, h: 52, c: "out" }) : null, o.note ? H.note("n", 200, o.note) : null); }
  var scenes = [
    Q(["a", "b", "c"], { note: "Like a ticket line: first in, first out (FIFO)" }),
    Q(["a", "b", "c", "d"], { cls: { 3: "hit" }, note: "enqueue(D): joins at the back. O(1)" }),
    Q(["b", "c", "d"], { out: "a", note: "dequeue(): A leaves from the front. O(1)" }),
    Q(["b", "c", "d"], { cls: { 0: "cur in" }, note: "BFS, printers, task queues all work this way" }),
    Q(["z", "b", "c", "d", "e"], { cls: { 0: "hit", 4: "hit" }, title: "Deque: add or remove at both ends", ptr: false, note: "Double-ended queue: O(1) at both ends" }),
    S(H.text("t1", 30, 30, "Python: collections.deque  (not list.pop(0): O(n))", "an-title", 440), H.text("t2", 30, 64, "Java: ArrayDeque   ·   C++: std::queue, std::deque", "an-title", 440), H.text("t3", 30, 98, "Sliding window maximum uses a deque", "an-title", 440))
  ];
  scenes[1].line = [2]; scenes[2].line = [3]; scenes[4].line = [5, 6];
  return {
    id: "queues", course: "dsa:2:1", topics: { dsa: ["Queues and deques"] }, scenes: scenes,
    vintro: "Queues and deques, in one minute.",
    code: ["q = deque()", "q.append(x)        # enqueue at the back: O(1)", "x = q.popleft()    # dequeue from the front: O(1)", "", "d.appendleft(x)    # deque: add at the front", "d.pop()            # deque: remove from the back"],
    en: { title: "Queues and deques: first in, first out", crumb: "Data Structures & Algorithms › Linked lists, stacks and queues › Queues and deques", codeh: "Pseudocode (Python style)",
      desc: "A free animated lesson on queues and deques: enqueue at the back, dequeue from the front, and use both ends with a deque.",
      end: "Queues power BFS and task scheduling; deques power sliding-window maximum. Practise both.",
      steps: [
        { v: "A queue is like a ticket line. The first person to join is the first to leave.", h: "A line of people", t: "c", b: "<p>A <b>queue</b> is first in, first out (<b>FIFO</b>): the opposite of a stack.</p>", say: "First in, first out." },
        { v: "Enqueue adds a new item at the back.", h: "Enqueue at the back", t: "t", b: "<p><code>enqueue(D)</code> adds D behind C, at the back of the line. O(1).</p>", say: "D joins at the back." },
        { v: "Dequeue removes the item at the front. A leaves first, because it came first.", h: "Dequeue from the front", t: "k", b: "<p><code>dequeue()</code> removes and returns the front item. O(1) with the right structure.</p>", say: "A leaves." },
        { v: "Breadth first search, printers and task queues all serve items in the order they arrive.", h: "Where queues are used", t: "c", b: "<p>BFS, printer jobs, message queues, CPU scheduling: anything served <b>in arrival order</b>.</p>", say: "Serve in arrival order." },
        { v: "A deque, a double ended queue, can add and remove at both ends in O of one.", h: "Deque: both ends", t: "k", b: "<p>A <b>deque</b> supports push and pop at the front and the back, all O(1). It can act as a stack or a queue.</p>", say: "Both ends, O(1)." },
        { v: "In Python use collections dot deque. Popping from the front of a normal list is O of n, because everything shifts.", h: "Use the right type", t: "k", b: "<p>Python: <code>collections.deque</code>. <code>list.pop(0)</code> shifts every item: O(n). Java: <code>ArrayDeque</code>. C++: <code>std::queue</code> / <code>std::deque</code>.</p>", say: "deque, not list.pop(0)." }
      ] }
  };
})();
