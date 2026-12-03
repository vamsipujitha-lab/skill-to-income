// Our own lesson: structures and unions (animated memory layout).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function box(fields, title, note, o) { o = o || {}; return S(H.box("outer", 40, 50, "", { w: 400, h: 90, c: "ghost" }), H.text("on", 50, 54, title, "an-title", 300), H.mem(fields, { x: 60, y: 82, w: o.w || 100, gap: 16, h: 40 }), H.note("n", 200, note)); }
  var scenes = [
    box([["id", "id (int)", 101], ["name", "name[20]", "\"Asha\""], ["m", "marks (float)", 88.5]], "struct Student s;", "A struct groups related values into one variable"),
    box([["id", "id (int)", 101], ["name", "name[20]", "\"Asha\""], ["m", "marks (float)", 92, "", "hit"]], "s.marks = 92;", "Use . to reach a field"),
    box([["id", "id (int)", 101], ["name", "name[20]", "\"Asha\""], ["m", "marks (float)", 92, "", "hit cur"]], "struct Student *p = &s;  p->marks", "With a pointer use ->   (p->marks = (*p).marks)"),
    S(H.row(["c", "pad", "pad", "pad", "i", "i", "i", "i"], { title: "struct { char c; int i; }  → 8 bytes, not 5", cls: { 1: "ghost", 2: "ghost", 3: "ghost", 0: "in", 4: "hit", 5: "hit", 6: "hit", 7: "hit" }, w: 46, gap: 4 }), H.note("n", 150, "Padding aligns fields. Check with sizeof")),
    S(H.row(["i / f / c", "", "", ""], { title: "union { int i; float f; char c; }  → 4 bytes", cls: { 0: "win" }, w: 90, gap: 4, idx: false }), H.note("n", 150, "A union's fields SHARE the same bytes: use one at a time")),
    S(H.text("t1", 30, 30, "Pass big structs by pointer (no copying)", "an-title", 440), H.text("t2", 30, 64, "Arrays of structs: struct Student cls[60];", "an-title", 440), H.text("t3", 30, 98, "Linked lists: struct Node { int v; struct Node *next; };", "an-title", 440))
  ];
  scenes[0].line = [1, 2, 3, 4, 5]; scenes[1].line = [6]; scenes[2].line = [7, 8]; scenes[4].line = [9];
  return {
    id: "c-structs", course: "c:3:0", topics: { c: ["Structures and unions"] }, scenes: scenes,
    vintro: "Structures and unions in C, in one minute.",
    code: ["struct Student {", "    int id;", "    char name[20];", "    float marks;", "};", "struct Student s = {101, \"Asha\", 88.5f}; s.marks = 92;", "struct Student *p = &s;", "p->marks += 1;                 // same as (*p).marks", "union Value { int i; float f; char c; };   // shared bytes"],
    en: { title: "Structures and unions", crumb: "C Programming › Structs and files › Structures and unions", codeh: "C",
      desc: "A free animated lesson on C structs and unions: grouping fields, the . and -> operators, padding, and shared memory in unions.",
      end: "Structs are how C builds records, linked lists and trees. Use -> whenever you hold a pointer.",
      steps: [
        { v: "A struct groups related values, like a student's id, name and marks, into one variable.", h: "Group related data", t: "c", b: "<p>Instead of three separate arrays, one <code>struct Student</code> keeps each student's data together.</p>", say: "One record." },
        { v: "Use a dot to reach a field: s dot marks.", h: "The . operator", t: "t", b: "<p><code>s.marks = 92;</code> changes just that field; the id and name stay the same.</p>", say: "s.marks = 92." },
        { v: "With a pointer to a struct, use the arrow: p arrow marks. It means the same as star p, dot marks.", h: "The -> operator", t: "k", b: "<p><code>p-&gt;marks</code> is short for <code>(*p).marks</code>. You will see it everywhere in linked lists and trees.</p>", say: "p->marks." },
        { v: "The compiler may add padding between fields, so they line up in memory. A char and an int can take eight bytes, not five.", h: "Padding", t: "k", b: "<p>Fields are aligned for speed, so <code>sizeof</code> can be bigger than the sum. Ordering fields from largest to smallest often saves space.</p>", say: "sizeof may surprise you." },
        { v: "In a union, all fields share the same bytes. Its size is the size of the biggest field. Use one field at a time.", h: "Unions share memory", t: "k", b: "<p>Writing <code>f</code> overwrites <code>i</code>. Used to save memory or to read the raw bytes of a value, often with a tag saying which field is valid.</p>", say: "Same bytes, one at a time." },
        { v: "Pass large structs by pointer to avoid copying. Arrays of structs and linked list nodes are everyday uses.", h: "Everyday use", t: "k", b: "<p>A struct is copied when passed by value. Pass <code>const struct Student *</code> for reading, <code>struct Student *</code> for changing.</p>", say: "Pass by pointer." }
      ] }
  };
})();
