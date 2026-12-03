// Our own lesson: auto-waiting and flaky tests (animated). Picture: a timeline; the button appears at a different moment on each run.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, X0 = 60, PX = 0.12;
  function t(ms) { return X0 + ms * PX; }
  function pic(o) {
    var n = [{ k: "ax", s: "box", x: X0, y: 128, w: 3000 * PX, h: 4, t: "", c: "ghost" }];
    [0, 1000, 2000, 3000].forEach(function (m) { n.push({ k: "tk" + m, s: "label", x: t(m) - 20, y: 136, w: 40, h: 18, t: m / 1000 + "s", c: "an-idx" }); });
    n.push({ k: "lb", s: "label", x: 0, y: 20, w: 60, h: 20, t: "Run " + o.run, c: "an-title" });
    n.push({ k: "btn", s: "box", x: t(o.ready) - 45, y: 50, w: 90, h: 40, t: "Pay", c: "wide hit" }, { k: "bl", s: "label", x: t(o.ready) - 60, y: 94, w: 120, h: 18, t: "ready at " + (o.ready / 1000) + "s", c: "an-idx" });
    if (o.click != null) n.push({ k: "ck", s: "circle", x: t(o.click) - 16, y: 112, w: 32, h: 32, t: "▶", c: o.ok ? "win" : "bad" }, { k: "ckl", s: "label", x: t(o.click) - 70, y: 160, w: 140, h: 18, t: o.cl, c: "an-center" });
    if (o.wait) n.push({ k: "wt", s: "box", x: t(0), y: 122, w: (o.ready) * PX, h: 14, t: "", c: "in" });
    return S({ nodes: n }, o.out ? H.out(o.out, { y: 196, h: 30 }) : null, H.note("n", o.out ? 234 : 196, o.note));
  }
  var scenes = [
    pic({ run: 1, ready: 800, note: "The Pay button appears after the page loads data" }),
    pic({ run: 1, ready: 800, click: 1500, ok: 1, cl: "Thread.Sleep(1500)", note: "A fixed sleep works… on your fast laptop", out: "PASSED" }),
    pic({ run: 2, ready: 2200, click: 1500, ok: 0, cl: "Thread.Sleep(1500)", note: "In CI the server is slower: the click comes too early", out: "FAILED: element not found" }),
    pic({ run: 2, ready: 2200, click: 2200, ok: 1, wait: 1, cl: "ClickAsync() waits", note: "Playwright waits until the button is ready, then clicks", out: "PASSED" }),
    pic({ run: 3, ready: 300, click: 300, ok: 1, wait: 1, cl: "no time wasted", note: "And when the page is fast, it does not wait at all", out: "PASSED" }),
    pic({ run: 3, ready: 1200, click: 1200, ok: 1, wait: 1, cl: "Expect(...).ToBeVisibleAsync()", note: "Web-first assertions retry too, up to the timeout", out: "PASSED" })
  ];
  scenes[1].line = [1]; scenes[2].line = [1]; scenes[3].line = [3]; scenes[5].line = [4];
  return {
    id: "auto-wait", course: "csqa:2:0", topics: { csqa: ["Web-first assertions and auto-waiting", "Flaky tests: causes and fixes"], testing: ["Auto-waiting", "Retries and flaky tests"] }, scenes: scenes,
    vintro: "Why fixed sleeps make tests flaky, and how Playwright waits for you.",
    code: ["Thread.Sleep(1500);                       // ✗ guess", "await Page.ClickAsync(\"#pay\");", "await Page.GetByRole(AriaRole.Button, new() { Name = \"Pay\" }).ClickAsync(); // ✓ waits", "await Expect(Page.GetByText(\"Payment done\")).ToBeVisibleAsync();          // ✓ retries"],
    en: { title: "Auto-waiting: why sleeps make tests flaky", crumb: "C# Automation Testing › Playwright for .NET › Web-first assertions and auto-waiting", codeh: "C#",
      desc: "A free animated lesson on flaky tests: why Thread.Sleep fails in CI, and how Playwright's auto-waiting and web-first assertions wait just long enough.",
      end: "Delete every Thread.Sleep in your tests. Use actions that auto-wait and Expect assertions that retry.",
      steps: [
        { v: "On this page the Pay button only appears after the app loads some data. On run one, that takes 0.8 seconds.", h: "The button is not there at once", t: "c", b: "<p>Modern pages load data after the first paint. Buttons and text appear a moment later, and that moment changes every time.</p>", say: "Ready at 0.8 seconds." },
        { v: "A beginner adds a sleep of 1.5 seconds before clicking. On a fast laptop, the test passes.", h: "A fixed sleep", t: "k", b: "<p><code>Thread.Sleep(1500)</code> is a guess. It wastes time when the page is fast…</p>", say: "Passes on your laptop." },
        { v: "In the CI server the page is slower and the button appears at 2.2 seconds. The click happens too early and the test fails. Nothing is wrong with the app.", h: "Flaky in CI", t: "k", b: "<p>…and fails when the page is slow. A test that passes and fails on the same code is called <b>flaky</b>. Timing is the top cause.</p>", say: "Same code, different result." },
        { v: "Playwright actions wait on their own. Click waits until the button is visible, enabled and not moving, then clicks.", h: "Auto-waiting", t: "t", b: "<p>Every Playwright action runs these checks before acting, up to the timeout (30 seconds by default).</p>", say: "Waits exactly as long as needed." },
        { v: "When the page is fast, it clicks at once. No time is wasted.", h: "Fast when the page is fast", t: "t", b: "<p>Auto-waiting is both faster and more reliable than a sleep.</p>", say: "No wasted seconds." },
        { v: "Assertions written with Expect also retry until they pass or the timeout ends. Use them instead of reading text once and comparing.", h: "Web-first assertions", t: "t", b: "<p><code>Expect(locator).ToBeVisibleAsync()</code>, <code>ToHaveTextAsync()</code> and friends keep checking. A plain <code>Assert.That(await x.TextContentAsync(), …)</code> checks only once.</p>", say: "Assertions that wait." }
      ] }
  };
})();
