// Our own lesson: strings in C (animated char array with '\0').
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function st(chars, o) { o = o || {}; return S(H.row(chars, { w: 44, gap: 6, cls: o.cls, ptr: o.ptr, title: o.title }), o.extra || null, H.note("n", 160, o.note)); }
  var scenes = [
    st(["R", "a", "v", "i", "\\0"], { title: "char name[] = \"Ravi\";", cls: { 4: "win" }, note: "A string is a char array ending with '\\0' (the null character)" }),
    st(["R", "a", "v", "i", "\\0"], { title: "strlen(name) = 4", cls: { 0: "in", 1: "in", 2: "in", 3: "in", 4: "win" }, ptr: { stop: 4 }, note: "Functions walk until '\\0' → strlen is O(n)" }),
    st(["R", "a", "v", "i", "\\0", "?", "?", "?"], { title: "char name[8];  (room for 7 letters + '\\0')", cls: { 5: "ghost", 6: "ghost", 7: "ghost" }, note: "Always leave one box for '\\0'" }),
    st(["S", "u", "b", "r", "a", "m", "a", "n", "i"], { title: "strcpy(name, \"Subramani\") into name[8]", cls: { 8: "bad" }, note: "Too long → writes past the array: buffer overflow!" }),
    st(["S", "u", "b", "r", "a", "m", "a", "\\0"], { title: "snprintf(name, sizeof name, \"%s\", src);", cls: { 7: "win" }, note: "Bounded copy: cut to fit, always ends with '\\0'" }),
    S(H.text("t1", 30, 30, "Compare: strcmp(a, b) == 0   (not a == b)", "an-title", 440), H.text("t2", 30, 64, "Join: strncat · copy: strncpy / snprintf", "an-title", 440), H.text("t3", 30, 98, "Read a line: fgets(buf, sizeof buf, stdin)", "an-title", 440), H.text("t4", 30, 132, "Never use gets(): no length limit", "an-title", 440))
  ];
  scenes[0].line = [1]; scenes[1].line = [2]; scenes[3].line = [4]; scenes[4].line = [5]; scenes[5].line = [6, 7];
  return {
    id: "c-strings", course: "c:2:0", topics: { c: ["Strings"] }, scenes: scenes,
    vintro: "Strings in C, in one minute. Character arrays and the null character.",
    code: ["char name[8] = \"Ravi\";              // R a v i \\0 + 3 spare", "size_t n = strlen(name);            // 4 (stops at \\0)", "", "strcpy(name, \"Subramani\");          // BUG: 10 bytes into 8", "snprintf(name, sizeof name, \"%s\", src);   // safe", "if (strcmp(a, b) == 0) { }          // equal strings", "fgets(line, sizeof line, stdin);    // read a line safely"],
    en: { title: "Strings in C: char arrays and '\\0'", crumb: "C Programming › Arrays, strings, pointers › Strings", codeh: "C",
      desc: "A free animated lesson on C strings: char arrays ending in '\\0', strlen, buffer overflows, and the safe string functions.",
      end: "Every C string bug comes back to two things: room for '\\0', and checking lengths.",
      steps: [
        { v: "In C, a string is an array of characters ending with a special zero character, written backslash zero.", h: "Characters + '\\0'", t: "c", b: "<p><code>\"Ravi\"</code> takes <b>5</b> bytes: R, a, v, i and the terminating <code>'\\0'</code>. There is no separate length stored.</p>", say: "4 letters, 5 bytes." },
        { v: "String functions walk through the letters until they hit the zero. So strlen is O of n.", h: "Walk until '\\0'", t: "k", b: "<p><code>strlen</code> counts letters until <code>'\\0'</code>: 4. Calling it inside a loop condition makes the loop O(n²).</p>", say: "strlen = 4." },
        { v: "An array of eight characters can hold at most seven letters, plus the zero.", h: "Leave room", t: "t", b: "<p>Size the array for the longest text you expect, plus 1 for the <code>'\\0'</code>.</p>", say: "Room for 7 + '\\0'." },
        { v: "Copying a longer string with strcpy writes past the end of the array. That is a buffer overflow: a crash, or a security hole.", h: "Buffer overflow", t: "k", b: "<p><code>strcpy</code> does not know the array size. Writing past the end corrupts other memory: one of the most common security bugs in history.</p>", say: "Writes past the end!" },
        { v: "Use bounded functions, like snprintf, which cut the text to fit and always add the zero.", h: "Bounded copies", t: "k", b: "<p><code>snprintf(dst, sizeof dst, \"%s\", src)</code> never writes more than the size and always terminates. (<code>strncpy</code> may leave no <code>'\\0'</code> if the text is too long.)</p>", say: "Cut to fit." },
        { v: "Compare strings with strcmp, not double equals. Read a line with fgets. Never use gets.", h: "Everyday string rules", t: "k", b: "<p><code>a == b</code> compares <b>addresses</b>, not text. Use <code>strcmp</code>. <code>fgets</code> limits the length; <code>gets</code> was removed from C because it cannot.</p>", say: "strcmp, fgets." }
      ] }
  };
})();
