// Our own lesson: compiler setup and compiling/running (animated pipeline).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, ST = [["src", "hello.c"], ["pre", "preprocess"], ["cmp", "compile"], ["obj", "hello.o"], ["lnk", "link"], ["exe", "hello (.exe)"]];
  function pipe(n, note, extra) { var nodes = ST.map(function (s, i) { return { k: s[0], s: "box", x: 15 + (i % 3) * 155, y: 40 + Math.floor(i / 3) * 90, w: 140, h: 48, t: s[1], c: "sm " + (i < n ? "hit" : i === n ? "cur in" : "") }; });
    var edges = []; for (var i = 1; i < 6; i++) edges.push({ a: ST[i - 1][0], b: ST[i][0], c: i <= n ? "ok" : "" });
    return S({ nodes: nodes, edges: edges, h: 200 }, extra || null, H.note("n", 220, note)); }
  var scenes = [
    S(H.text("s1", 40, 30, "1. Install a compiler: GCC (MinGW / WSL on Windows),", "an-title", 430), H.text("s2", 40, 58, "   or Clang on macOS (xcode-select --install)", "an-title", 430), H.text("s3", 40, 96, "2. Editor: VS Code + the C/C++ extension", "an-title", 430), H.text("s4", 40, 134, "3. Check: gcc --version in a terminal", "an-title", 430)),
    pipe(0, "You write source code in hello.c"),
    pipe(1, "Preprocessor: pastes #include files, expands #define"),
    pipe(3, "Compiler: C → machine code in an object file"),
    pipe(5, "Linker: joins your code with library code (printf) → a program"),
    pipe(6, "Run it: ./hello", H.out("$ gcc hello.c -o hello && ./hello\nHello, world!", { y: 260, h: 60 }))
  ];
  scenes[1].line = [1]; scenes[2].line = [2]; scenes[3].line = [3]; scenes[4].line = [4]; scenes[5].line = [5, 6];
  return {
    id: "c-compile", course: "c:0:0", topics: { c: ["Compiler and IDE setup", "Compiling and running"] }, scenes: scenes,
    vintro: "How a C program is built and run, in one minute.",
    code: ["gcc -E hello.c          # 1. preprocess only (see what #include did)", "gcc -S hello.c          # 2. compile to assembly", "gcc -c hello.c          # 3. object file hello.o", "gcc hello.o -o hello    # 4. link into a program", "gcc -Wall hello.c -o hello   # all steps at once, with warnings", "./hello                 # run (hello.exe on Windows)"],
    en: { title: "Compiling and running C", crumb: "C Programming › Setup and first program › Compiling and running", codeh: "Terminal",
      desc: "A free animated lesson on setting up a C compiler and how source code becomes a running program: preprocess, compile, link, run.",
      end: "Always compile with -Wall: warnings catch many bugs before you run anything.",
      steps: [
        { v: "Install a compiler, like G C C or Clang, and an editor like V S Code. Check it with gcc dash dash version.", h: "Set up", t: "c", b: "<p>Windows: GCC through <b>MinGW-w64</b> or <b>WSL</b>. macOS: Clang via <code>xcode-select --install</code>. Linux: <code>sudo apt install gcc</code>. Editor: VS Code with the C/C++ extension.</p>", say: "gcc --version." },
        { v: "You write source code, a text file ending in dot c.", h: "Source code", t: "t", b: "<p><code>hello.c</code> is plain text that people can read. The computer cannot run it directly.</p>", say: "hello.c." },
        { v: "First the preprocessor runs. It pastes in the files you include, and replaces defined names.", h: "1. Preprocessor", t: "t", b: "<p>Lines starting with <code>#</code> are handled first: <code>#include</code> copies a header in, <code>#define</code> replaces text.</p>", say: "Handles # lines." },
        { v: "The compiler turns the C code into machine code, in an object file.", h: "2. Compiler", t: "k", b: "<p>The compiler checks your code (syntax and type errors appear here) and produces machine code in <code>hello.o</code>.</p>", say: "C → machine code." },
        { v: "The linker joins your code with library code, such as printf, and makes the final program.", h: "3. Linker", t: "k", b: "<p>\"undefined reference\" errors come from this step: a function was declared but its code was not found.</p>", say: "Joins with libraries." },
        { v: "Run the program. Use gcc with dash Wall, to see warnings, and dash o to name the output.", h: "Run it", t: "k", b: "<p><code>gcc -Wall hello.c -o hello</code> then <code>./hello</code>. <code>-Wall</code> turns on useful warnings; <code>-g</code> adds debug info for gdb.</p>", say: "gcc -Wall, then run." }
      ] }
  };
})();
