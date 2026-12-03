// Our own lesson: debugging with gdb and Valgrind (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function t(lines, note, cls) { return S({ nodes: lines.map(function (l, i) { return { k: "l" + i, s: "box", x: 20, y: 20 + i * 40, w: 440, h: 36, t: l, c: "console tiny " + ((cls && cls[i]) || "") }; }) }, H.note("n", 30 + lines.length * 40, note)); }
  var scenes = [
    t(["$ gcc -g -Wall prog.c -o prog", "$ ./prog", "Segmentation fault (core dumped)"], "A crash with no line number. Compile with -g for debug info", { 2: "bad" }),
    t(["$ gdb ./prog", "(gdb) run", "Program received SIGSEGV in sum () at prog.c:12", "(gdb) bt"], "gdb: run it, and see the exact line. bt = how we got there", { 2: "bad" }),
    t(["(gdb) break 10", "(gdb) run", "(gdb) next      (gdb) step", "(gdb) print i   → $1 = 5"], "Stop at a line, step through, print variables"),
    t(["$ valgrind --leak-check=full ./prog", "Invalid write of size 4 at prog.c:9", "definitely lost: 400 bytes in 1 blocks"], "Valgrind: finds overflows, use-after-free and leaks", { 1: "bad", 2: "bad" }),
    t(["$ gcc -g -fsanitize=address prog.c -o prog", "$ ./prog", "ERROR: heap-buffer-overflow … prog.c:9"], "AddressSanitizer: fast, built into GCC and Clang", { 2: "bad" }),
    t(["1. Reproduce", "2. Read the first error / the line", "3. Print or break near it", "4. Fix one thing, run again"], "A calm debugging routine")
  ];
  scenes[0].line = [1]; scenes[1].line = [2, 3, 4]; scenes[2].line = [5, 6, 7, 8]; scenes[3].line = [9];
  return {
    id: "c-debugging", course: "c:2:0", topics: { c: ["Debugging with gdb and Valgrind"] }, scenes: scenes,
    vintro: "Debugging C with gdb and Valgrind, in one minute.",
    code: ["gcc -g -Wall prog.c -o prog     # -g = debug info", "gdb ./prog", "(gdb) run                       # run until crash", "(gdb) bt                        # backtrace: the call chain", "(gdb) break 10                  # stop at line 10", "(gdb) next / step               # one line / into a call", "(gdb) print i                   # see a value", "(gdb) watch total               # stop when it changes", "valgrind --leak-check=full ./prog"],
    en: { title: "Debugging with gdb and Valgrind", crumb: "C Programming › Arrays, strings, pointers › Debugging with gdb and Valgrind", codeh: "Terminal",
      desc: "A free animated lesson on debugging C: find crashes with gdb, find memory bugs and leaks with Valgrind and AddressSanitizer.",
      end: "Learn five gdb commands (run, bt, break, next, print) and run Valgrind before every submission.",
      steps: [
        { v: "Segmentation fault means the program touched memory it should not. Compile with dash g so the debugger can show line numbers.", h: "Segmentation fault", t: "c", b: "<p>A segfault gives no line number. <code>-g</code> adds debug information so tools can point to your source.</p>", say: "Compile with -g." },
        { v: "Run the program inside gdb. When it crashes, gdb shows the exact line. bt shows the chain of calls that led there.", h: "gdb: find the line", t: "k", b: "<p><code>gdb ./prog</code>, <code>run</code>, then <code>bt</code> (backtrace) after the crash.</p>", say: "Crash at prog.c:12." },
        { v: "Set a breakpoint, step line by line, and print variables to see where values go wrong.", h: "Step and inspect", t: "k", b: "<p><code>break</code>, <code>next</code> (run one line), <code>step</code> (go into a function), <code>print</code>, <code>watch</code>.</p>", say: "break, next, print." },
        { v: "Valgrind watches every memory access. It reports invalid reads and writes, and memory leaks, with line numbers.", h: "Valgrind", t: "k", b: "<p>\"Invalid write\" = overflow or use-after-free. \"definitely lost\" = a leak. Linux and WSL; slow but thorough.</p>", say: "Finds memory bugs." },
        { v: "AddressSanitizer does a similar job, much faster. Add dash f sanitize equals address when compiling.", h: "AddressSanitizer", t: "t", b: "<p>Built into GCC and Clang, works on more systems, and runs at near-normal speed.</p>", say: "-fsanitize=address." },
        { v: "Reproduce the bug, read the first error, look near that line, change one thing, and run again.", h: "A routine", t: "k", b: "<p>Change one thing at a time, and keep a small input that shows the bug.</p>", say: "One change at a time." }
      ] }
  };
})();
