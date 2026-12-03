// Our own lesson: the NUnit test lifecycle (animated). Picture: the order NUnit runs each method in, with a console of what printed.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var ROWS = [["ots", "[OneTimeSetUp]  start the browser"], ["su", "[SetUp]  open a new page"], ["t1", "[Test]  Login works"], ["td", "[TearDown]  close the page"], ["su2", "[SetUp]  open a new page"], ["t2", "[Test]  Cart adds item"], ["td2", "[TearDown]  close the page"], ["ott", "[OneTimeTearDown]  close the browser"]];
  function pic(upto, cur, note, out, bad) {
    var n = ROWS.map(function (r, i) { var c = i < upto ? "in" : "ghost"; if (i === cur) c = "hit"; if (bad === i) c = "bad"; return { k: r[0], s: "box", x: 20, y: 10 + i * 34, w: 440, h: 30, t: r[1], c: "code sm " + c }; });
    return S({ nodes: n }, out ? H.out(out, { y: 296, h: 30 }) : null, H.note("n", out ? 334 : 296, note));
  }
  var scenes = [
    pic(0, -1, "Two tests: in which order does NUnit run things?"),
    pic(1, 0, "OneTimeSetUp: once, before every test in the class", "browser started"),
    pic(3, 2, "For each test: SetUp, then the test", "page 1 opened → test 1 ran"),
    pic(4, 3, "TearDown runs after each test, even when it fails", "page 1 closed"),
    pic(7, 6, "The second test gets a fresh SetUp and TearDown", "page 2 opened → test 2 ran → page 2 closed"),
    pic(8, 7, "OneTimeTearDown: once, after the last test", "browser closed"),
    pic(8, -1, "Shared state between tests makes them flaky", null, 5)
  ];
  scenes[1].line = [3, 4]; scenes[2].line = [5, 6, 9, 10]; scenes[3].line = [7, 8]; scenes[5].line = [11, 12];
  return {
    id: "nunit-lifecycle", course: "csqa:1:0", topics: { csqa: ["SetUp, TearDown and OneTimeSetUp", "Base test class and fixtures"] }, scenes: scenes,
    vintro: "The order NUnit runs your setup, tests and cleanup.",
    code: ["[TestFixture]", "public class ShopTests {", "  [OneTimeSetUp]  public void StartBrowser() { /* once per class */ }", "", "  [SetUp]  public void OpenPage() { /* before each test */ }", "", "  [TearDown]  public void ClosePage() { /* after each test */ }", "", "  [Test]  public void LoginWorks() { }", "  [Test]  public void CartAddsItem() { }", "", "  [OneTimeTearDown]  public void CloseBrowser() { }", "}"],
    en: { title: "NUnit lifecycle: SetUp, TearDown and OneTimeSetUp", crumb: "C# Automation Testing › NUnit test framework › SetUp, TearDown and OneTimeSetUp", codeh: "C#",
      desc: "A free animated lesson on the order NUnit runs OneTimeSetUp, SetUp, Test, TearDown and OneTimeTearDown, and why each test needs fresh state.",
      end: "Put slow, shared things (the browser) in OneTimeSetUp, and things each test must own (a fresh page, fresh data) in SetUp.",
      steps: [
        { v: "Here is one NUnit test class with two tests, and four setup and cleanup methods. Let's see the order they run in.", h: "One class, two tests", t: "c", b: "<p>NUnit finds methods by their attributes: <code>[OneTimeSetUp]</code>, <code>[SetUp]</code>, <code>[Test]</code>, <code>[TearDown]</code> and <code>[OneTimeTearDown]</code>.</p>", say: "Which runs first?" },
        { v: "One time set up runs once, before any test in the class. It is a good place to start the browser, because that is slow.", h: "OneTimeSetUp", t: "t", b: "<p>Runs <b>once per class</b>. Use it for slow, shared things: starting a browser, reading config, creating a test user.</p>", say: "Browser started once." },
        { v: "Before each test, set up runs. Here it opens a new page. Then the first test runs.", h: "SetUp, then the test", t: "k", b: "<p><code>[SetUp]</code> runs <b>before every test</b>, so each test starts clean.</p>", say: "Fresh page for test 1." },
        { v: "After each test, tear down runs, even when the test fails. That is where you close the page or take a screenshot.", h: "TearDown always runs", t: "t", b: "<p>Because <code>[TearDown]</code> runs after a failure too, it is the right place to save a screenshot or trace of what went wrong.</p>", say: "Cleanup after every test." },
        { v: "The second test gets its own fresh set up and tear down. It does not see anything the first test left behind.", h: "The next test starts fresh", t: "k", b: "<p>Every test is independent. You can run them in any order, or in parallel, and get the same result.</p>", say: "Test 2 starts clean too." },
        { v: "Finally, one time tear down runs once, after the last test, and closes the browser.", h: "OneTimeTearDown", t: "t", b: "<p>Runs once at the end. Close what <code>[OneTimeSetUp]</code> opened.</p>", say: "Browser closed once." },
        { v: "If test two depends on something test one did, like an item already in the cart, it will fail when run alone or in parallel. Keep tests independent.", h: "Common mistake: shared state", t: "k", b: "<p>A test that needs another test to run first is a flaky test waiting to happen. Create its data in <code>[SetUp]</code> or through the API instead.</p>", say: "Tests must not depend on each other." }
      ] }
  };
})();
