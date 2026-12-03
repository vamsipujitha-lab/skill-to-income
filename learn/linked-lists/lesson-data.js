// Our own lesson: singly and doubly linked lists (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function L(items, o) { o = o || {}; return S(H.list(items, { x: o.x == null ? 20 : o.x, y: 90, w: 52, gap: 34, links: o.links }), o.head !== false ? H.text("head", (items[0].x != null ? items[0].x : (o.x == null ? 20 : o.x)) - 2, 50, "head", "an-ptr", 56) : null, o.note ? H.note("n", 190, o.note) : null, o.extra); }
  var base = [{ k: "a", t: 7 }, { k: "b", t: 3 }, { k: "c", t: 9 }];
  var scenes = [
    L(base, { x: 60, note: "Each node: a value + a pointer to the next node" }),
    L([{ k: "a", t: 7, c: "in" }, { k: "b", t: 3, c: "in" }, { k: "c", t: 9, c: "cur in" }], { x: 60, note: "To reach the 3rd node, follow the pointers: O(n)" }),
    L([{ k: "n", t: 5, c: "hit" }].concat(base), { note: "Insert at the head: new node → old head. O(1)" }),
    L([{ k: "n", t: 5 }, { k: "a", t: 7 }, { k: "x", t: 4, c: "hit", y: 150 }, { k: "b", t: 3 }, { k: "c", t: 9 }], { links: [["n", "a"], ["a", "x", "hot"], ["x", "b", "hot"], ["b", "c"]], note: "Insert after 7: just change two pointers. O(1)" }),
    L([{ k: "n", t: 5 }, { k: "a", t: 7 }, { k: "b", t: 3 }, { k: "c", t: 9 }], { links: [["n", "a"], ["a", "c", "hot"], ["b", "c"]], note: "Delete 3: point 7 straight to 9", extra: null }),
    L([{ k: "n", t: 5 }, { k: "a", t: 7 }, { k: "c", t: 9 }], { x: 60, links: [["n", "a"], ["a", "n"], ["a", "c"], ["c", "a"]], note: "Doubly linked: next and prev pointers" }),
    S(H.text("t1", 40, 30, "Access by index: array O(1) · list O(n)", "an-title", 420), H.text("t2", 40, 64, "Insert/delete at a known node: list O(1)", "an-title", 420), H.text("t3", 40, 98, "Lists use extra memory for pointers", "an-title", 420), H.text("t4", 40, 132, "Tip: a dummy head node avoids special cases", "an-title", 420))
  ];
  scenes[1].line = [4, 5]; scenes[2].line = [8, 9]; scenes[3].line = [11, 12];
  return {
    id: "linked-lists", course: "dsa:2:1", topics: { dsa: ["Singly and doubly linked lists"], c: ["Linked lists"] }, scenes: scenes,
    vintro: "Linked lists, in one minute.",
    code: ["class Node: value, next", "", "walk(head):", "  node = head", "  while node: visit(node); node = node.next", "", "push_front(head, x):", "  n = Node(x); n.next = head", "  return n                        # new head", "", "insert_after(node, x):", "  n = Node(x); n.next = node.next; node.next = n"],
    en: { title: "Linked lists: nodes and pointers", crumb: "Data Structures & Algorithms › Linked lists, stacks and queues › Linked lists", codeh: "Pseudocode",
      desc: "A free animated lesson on singly and doubly linked lists: nodes, pointers, O(1) inserts and deletes, and how they compare with arrays.",
      end: "Draw the boxes and arrows for every linked-list question. Most bugs come from changing pointers in the wrong order.",
      steps: [
        { v: "A linked list is a chain of nodes. Each node holds a value and a pointer to the next node. The last one points to null.", h: "A chain of nodes", t: "c", b: "<p>Each <b>node</b> stores a value and a <b>pointer</b> to the next node. We only keep a pointer to the first node, the <b>head</b>. The last node points to <code>null</code>.</p>", say: "Value + next pointer." },
        { v: "Nodes are scattered in memory, so there is no jumping to index two. You must follow the pointers one by one. That is O of n.", h: "No jumping", t: "t", b: "<p>Unlike an array, nodes are not side by side, so reaching the k-th node means following k pointers: <b>O(n)</b>.</p>", say: "Follow the arrows." },
        { v: "Adding at the front is instant. The new node points to the old head, and becomes the new head.", h: "Insert at the head", t: "k", b: "<p>Make the new node point to the current head, then make it the head. No shifting: <b>O(1)</b>.</p>", say: "O(1) insert." },
        { v: "Inserting in the middle only changes two pointers, once you are at the right node.", h: "Insert in the middle", t: "k", b: "<p>Set <code>new.next = node.next</code> <b>first</b>, then <code>node.next = new</code>. Doing it the other way round loses the rest of the list.</p>", say: "Change 2 pointers." },
        { v: "Deleting is the same idea. Point seven straight to nine, and three is skipped.", h: "Delete", t: "t", b: "<p><code>prev.next = prev.next.next</code>. In C, also <code>free</code> the removed node.</p>", say: "Skip the node." },
        { v: "A doubly linked list also has a pointer back to the previous node. It can walk both ways and delete a node in O of one.", h: "Doubly linked lists", t: "t", b: "<p>Each node also has <code>prev</code>. You can walk backwards and delete a node without searching for its previous one. Used in LRU caches and browser history.</p>", say: "next and prev." },
        { v: "Arrays are best for reading by index. Linked lists are best for inserting and deleting at known places.", h: "Array or linked list?", t: "k", b: "<p>Arrays: fast index access, compact. Linked lists: O(1) insert and delete at a node you already have, but O(n) to find it and extra memory per node.</p>", note: "A dummy (sentinel) node before the head removes the special case for an empty list.", say: "Pick by the operation you need." }
      ] }
  };
})();
