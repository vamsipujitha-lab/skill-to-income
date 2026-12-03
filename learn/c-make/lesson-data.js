// Our own lesson: Makefiles (animated dependency graph).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var P = { prog: [240, 40], mo: [120, 130], xo: [360, 130], mc: [60, 230], mh: [240, 230], xc: [420, 230] };
  var T = { prog: "program", mo: "main.o", xo: "maths.o", mc: "main.c", mh: "maths.h", xc: "maths.c" };
  var E = [["mo", "prog"], ["xo", "prog"], ["mc", "mo"], ["mh", "mo"], ["mh", "xo"], ["xc", "xo"]];
  function g(cls, ecls, note) { var nodes = Object.keys(P).map(function (k) { return { k: k, s: "box", x: P[k][0] - 55, y: P[k][1] - 20, w: 110, h: 40, t: T[k], c: "sm " + ((cls && cls[k]) || "") }; });
    return S({ nodes: nodes, edges: E.map(function (e) { return { a: e[0], b: e[1], c: (ecls && ecls[e[0] + e[1]]) || "" }; }), h: 260 }, H.note("n", 270, note)); }
  var scenes = [
    g({}, {}, "A Makefile lists what each file is built from"),
    g({ prog: "hit", mo: "hit", xo: "hit" }, { moprog: "ok", xoprog: "ok", mcmo: "ok", mhmo: "ok", mhxo: "ok", xcxo: "ok" }, "make: build everything the first time"),
    g({ xc: "bad", xo: "cur in", prog: "cur in" }, { xcxo: "hot", xoprog: "hot" }, "Edit maths.c → make rebuilds ONLY maths.o and program"),
    g({ mh: "bad", mo: "cur in", xo: "cur in", prog: "cur in" }, { mhmo: "hot", mhxo: "hot", moprog: "hot", xoprog: "hot" }, "Edit maths.h → both .o files depend on it"),
    S(H.out("program: main.o maths.o\n\tgcc main.o maths.o -o program", { y: 30, h: 70 }), H.note("n", 120, "target: what it needs  ·  next line (a TAB!): the command"), H.note("n2", 160, "make compares file times to decide what is out of date"))
  ];
  scenes[0].line = [1, 2, 3]; scenes[2].line = [4, 5]; scenes[4].line = [1, 2];
  return {
    id: "c-make", course: "c:3:0", topics: { c: ["Makefiles"] }, scenes: scenes,
    vintro: "Makefiles, in one minute. Build only what changed.",
    code: ["program: main.o maths.o", "\tgcc main.o maths.o -o program", "main.o: main.c maths.h", "\tgcc -c -Wall main.c", "maths.o: maths.c maths.h", "\tgcc -c -Wall maths.c", "clean:", "\trm -f *.o program"],
    en: { title: "Makefiles: build with one command", crumb: "C Programming › Structs and files › Makefiles", codeh: "Makefile",
      desc: "A free animated lesson on Makefiles: targets, dependencies and commands, and how make rebuilds only what changed.",
      end: "Write a small Makefile for every multi-file project, with a clean target. Indent commands with a tab.",
      steps: [
        { v: "A Makefile lists each file, what it is built from, and the command that builds it.", h: "A recipe for building", t: "c", b: "<p>Each rule: <b>target</b>: <b>dependencies</b>, then the <b>command</b> on the next line, indented with a <b>tab</b>.</p>", say: "Targets and dependencies." },
        { v: "Type make, and everything is built in the right order.", h: "make builds it all", t: "t", b: "<p>make reads the graph from the bottom up: .c → .o → program.</p>", say: "First build: everything." },
        { v: "Edit maths dot c, and make rebuilds only maths dot o and the program. main dot o is reused.", h: "Only what changed", t: "k", b: "<p>make compares <b>modification times</b>: if a dependency is newer than the target, the target is rebuilt.</p>", say: "Only 2 steps re-run." },
        { v: "Edit the header, and both object files rebuild, because both depend on it.", h: "Headers matter", t: "k", b: "<p>List headers as dependencies, or changes to them will be missed.</p>", say: "Both rebuild." },
        { v: "Each command line must start with a tab, not spaces. A clean target deletes built files.", h: "The tab rule", t: "k", b: "<p>\"missing separator\" means spaces instead of a tab. <code>make clean</code> removes built files for a fresh build. Big projects use CMake to generate Makefiles.</p>", say: "Commands need a TAB." }
      ] }
  };
})();
