// Our own lesson: what C is and where it is used (animated layers).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, L = ["Apps (Python, Java, JS)", "Runtimes and libraries", "Operating system (Linux, Windows)", "Drivers and devices", "Hardware: CPU, memory"];
  function stack(hl, note) { var nodes = L.map(function (t, i) { return { k: "l" + i, s: "box", x: 60, y: 20 + i * 46, w: 360, h: 40, t: t, c: "sm " + (hl.indexOf(i) >= 0 ? "hit" : "") }; });
    return S({ nodes: nodes }, H.note("n", 260, note)); }
  var scenes = [
    stack([], "Layers of software, from apps down to hardware"),
    stack([1, 2, 3], "C is written close to the hardware: OS, drivers, runtimes"),
    stack([0, 1], "Python and Java themselves are written in C / C++"),
    S(H.mem([["a", "x", "42", "0x1000", "hit"], ["b", "y", "7", "0x1004"], ["c", "p", "0x1000", "0x1008", "in"]], { title: "C lets you see and use memory addresses" }), H.note("n", 160, "Fast and powerful, but you manage memory yourself")),
    S(H.text("u1", 40, 30, "Operating systems: Linux kernel, parts of Windows", "an-title", 420), H.text("u2", 40, 64, "Embedded: washing machines, cars, IoT boards", "an-title", 420), H.text("u3", 40, 98, "Databases, games engines, compilers", "an-title", 420), H.text("u4", 40, 132, "Learning C = understanding how computers work", "an-title", 420))
  ];
  return {
    id: "c-intro", course: "c:0:0", topics: { c: ["What C is and where it is used"] }, scenes: scenes,
    vintro: "What is C, and where is it used? In one minute.",
    code: ["#include <stdio.h>", "", "int main(void) {", "    int x = 42;", "    int *p = &x;          // p holds the address of x", "    printf(\"%d\\n\", *p);  // prints 42", "    return 0;", "}"],
    en: { title: "What C is and where it is used", crumb: "C Programming › Setup and first program › What C is", codeh: "C",
      desc: "A free animated lesson on what the C language is, why it sits close to the hardware, and where it is used today.",
      end: "C teaches you how memory and programs really work. Next: set up a compiler and run your first program.",
      steps: [
        { v: "Software is built in layers, from apps at the top, down to the hardware.", h: "Layers of software", t: "c", b: "<p>Apps run on runtimes and libraries, which run on the operating system, which talks to devices and hardware.</p>", say: "Apps → hardware." },
        { v: "C works close to the hardware. Operating systems, drivers and language runtimes are written in C.", h: "Close to the hardware", t: "k", b: "<p>C (1972) compiles to fast machine code with almost no extra layers. That is why kernels, drivers and runtimes use it.</p>", say: "Low level, very fast." },
        { v: "Even Python and Java run on programs written in C and C plus plus.", h: "Under other languages", t: "t", b: "<p>The standard Python interpreter (CPython) is written in C. Java's JVM is C/C++.</p>", say: "Python runs on C." },
        { v: "C lets you work directly with memory addresses, using pointers. That makes it fast and powerful, but you must manage memory yourself.", h: "You control memory", t: "k", b: "<p>A <b>pointer</b> holds an address. There is no garbage collector: you allocate and free memory yourself. Powerful, and easy to get wrong.</p>", line: [4, 5, 6], say: "Pointers and manual memory." },
        { v: "C is used in operating systems, embedded devices, databases and game engines. Learning it teaches how computers really work.", h: "Where C is used", t: "k", b: "<p>Linux, embedded systems (cars, appliances, IoT), databases like SQLite, compilers and game engines. Many core-engineering jobs ask for C.</p>", say: "OS, embedded, databases." }
      ] }
  };
})();
