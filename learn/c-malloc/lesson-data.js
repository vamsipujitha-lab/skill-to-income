// Our own lesson: dynamic memory with malloc and free (animated stack vs heap).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function sc(heap, p, note, o) { o = o || {}; var parts = [H.box("sz", 20, 20, "", { w: 130, h: 200, c: "ghost" }), H.text("sl", 30, 24, "stack", "an-title", 100), H.box("hz", 170, 20, "", { w: 290, h: 200, c: "ghost" }), H.text("hl", 180, 24, "heap", "an-title", 100)];
    if (p) parts.push(H.box("m:p", 40, 70, p, { w: 90, h: 40, c: "wide " + (o.pc || "in"), sub: "p" }));
    if (heap) parts.push(H.row(heap, { kp: "hp", x: 190, y: 80, w: 44, gap: 6, idx: false, cls: o.hc }));
    var s = S.apply(null, parts.concat([H.note("n", 240, note)]));
    if (p && heap && p !== "NULL" && !o.noarrow) s.edges.push({ a: "m:p", b: "hp:0", c: o.ec || "hot" });
    return s; }
  var scenes = [
    sc(null, null, "Locals live on the stack and vanish on return"),
    sc(["?", "?", "?", "?", "?"], "0x5a0", "malloc(5 * sizeof(int)): 5 ints on the heap", { hc: { 0: "ghost", 1: "ghost", 2: "ghost", 3: "ghost", 4: "ghost" } }),
    sc([1, 2, 3, 4, 5], "0x5a0", "Use it like an array: p[i]. It stays until YOU free it", { hc: { 0: "hit", 1: "hit", 2: "hit", 3: "hit", 4: "hit" } }),
    sc([1, 2, 3, 4, 5, 0, 0, 0, 0, 0].slice(0, 8), "0x7c0", "realloc: grow it (may move!) → use the returned pointer", { hc: { 5: "in", 6: "in", 7: "in" } }),
    sc(null, "NULL", "free(p); p = NULL;  → memory returned, no dangling pointer", { pc: "win" }),
    S(H.text("t1", 30, 30, "malloc: uninitialised · calloc: zero-filled", "an-title", 440), H.text("t2", 30, 64, "Always check: if (p == NULL) → out of memory", "an-title", 440), H.text("t3", 30, 98, "Every malloc needs exactly one free", "an-title", 440))
  ];
  scenes[1].line = [1, 2]; scenes[2].line = [3]; scenes[3].line = [4, 5]; scenes[4].line = [6];
  return {
    id: "c-malloc", course: "c:2:0", topics: { c: ["Dynamic memory"] }, scenes: scenes,
    vintro: "Dynamic memory in C, malloc and free, in one minute.",
    code: ["int *p = malloc(5 * sizeof *p);      // 5 ints on the heap", "if (p == NULL) { /* out of memory */ }", "for (int i = 0; i < 5; i++) p[i] = i + 1;", "int *q = realloc(p, 8 * sizeof *p);  // grow (may move)", "if (q != NULL) p = q;", "free(p); p = NULL;                   // give it back"],
    en: { title: "Dynamic memory: malloc, realloc and free", crumb: "C Programming › Arrays, strings, pointers › Dynamic memory", codeh: "C",
      desc: "A free animated lesson on dynamic memory in C: the stack and the heap, malloc, calloc, realloc and free.",
      end: "Allocate, check for NULL, use, free once, set to NULL. Say it every time.",
      steps: [
        { v: "Local variables live on the stack, and vanish when their function returns. Their size must be known in advance.", h: "Stack and heap", t: "c", b: "<p>The <b>stack</b> is fast and automatic but small and short-lived. The <b>heap</b> is a big pool you manage yourself.</p>", say: "Stack vs heap." },
        { v: "malloc asks the heap for memory, and returns a pointer to it. Here, room for five ints.", h: "malloc", t: "k", b: "<p><code>malloc(5 * sizeof *p)</code> returns the address of a new block, or <code>NULL</code> if there is no memory. The contents are garbage until you set them.</p>", say: "5 ints on the heap." },
        { v: "Use it like an array. It stays alive after the function returns, until you free it.", h: "Use it", t: "t", b: "<p><code>p[i]</code> works because of pointer arithmetic. Heap memory survives function returns, so functions can return it.</p>", say: "Lives until free." },
        { v: "realloc grows the block. It may move it to a new place, so always use the pointer it returns.", h: "realloc", t: "k", b: "<p>Assign the result to a temporary first: if realloc fails it returns NULL and the old block is still yours.</p>", say: "May move: use the new pointer." },
        { v: "free gives the memory back. Then set the pointer to NULL, so you do not use it by mistake.", h: "free", t: "k", b: "<p>Every <code>malloc</code> needs exactly <b>one</b> <code>free</code>. After freeing, the pointer is <b>dangling</b>: setting it to NULL makes mistakes easier to catch.</p>", say: "free, then NULL." },
        { v: "calloc gives zero filled memory. Always check for NULL. And every malloc needs exactly one free.", h: "The rules", t: "k", b: "<p>Missing free → memory leak. Freeing twice → crash. Using after free → corruption. Next lesson: these memory bugs.</p>", say: "One malloc, one free." }
      ] }
  };
})();
