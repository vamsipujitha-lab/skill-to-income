// Our own lesson: Page Object Model in C# (animated). Picture: tests on the left, a LoginPage class in the middle, the web page on the right.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function B(k, x, y, w, h, t, c) { return { k: k, s: "box", x: x, y: y, w: w, h: h, t: t, c: c || "wide" }; }
  function L(k, x, y, t, c, w) { return { k: k, s: "label", x: x, y: y, w: w || 140, h: 20, t: t, c: c || "" }; }
  function pic(o) {
    var n = [L("lt", 10, 6, "Tests"), L("lp", 330, 6, "Web page")], e = [];
    var tests = o.tests || ["Login works", "Wrong password", "Locked user"];
    tests.forEach(function (t, i) { n.push(B("t" + i, 10, 32 + i * 58, 150, 46, t, "wide sm " + (o.tc || ""))); });
    n.push(B("ui1", 330, 32, 140, 40, "#user", "code sm " + (o.ui || "")), B("ui2", 330, 80, 140, 40, "#pass", "code sm " + (o.ui || "")), B("ui3", 330, 128, 140, 40, "#login", "code sm " + (o.ui || "")));
    if (o.page) { n.push(B("pg", 190, 32, 120, 136, "", o.page), L("pgt", 190, 36, "LoginPage", "an-title an-center", 120), L("pgm", 192, 70, "LoginAs()", "an-center", 116), L("pgl", 192, 100, "3 locators", "an-center", 116));
      tests.forEach(function (t, i) { e.push({ a: "t" + i, b: "pg" }); }); e.push({ a: "pg", b: "ui1", c: "ok" }, { a: "pg", b: "ui2", c: "ok" }, { a: "pg", b: "ui3", c: "ok" }); }
    else tests.forEach(function (t, i) { [1, 2, 3].forEach(function (u) { e.push({ a: "t" + i, b: "ui" + u, c: o.ec || "" }); }); });
    if (o.change) n.push(B("chg", 330, 128, 140, 40, o.change, "code sm bad"));
    return S({ nodes: n, edges: e }, H.note("n", 196, o.note));
  }
  var scenes = [
    pic({ note: "Without page objects: every test finds every element itself" }),
    pic({ note: "The developer renames #login to #signin…", change: "#signin", ec: "dim", tc: "bad" }),
    pic({ note: "…and all three tests break. Three files to fix.", change: "#signin", tc: "bad" }),
    pic({ page: "hit", note: "Page object: one class knows the page's locators" }),
    pic({ page: "hit", change: "#signin", note: "Locator changes? Fix it once, in LoginPage" }),
    pic({ page: "in", tc: "win", note: "Tests read like steps: page.LoginAs(user, pass)" })
  ];
  scenes[3].line = [1, 2, 3, 4, 5]; scenes[4].line = [5]; scenes[5].line = [7, 8, 9];
  return {
    id: "pom-csharp", course: "csqa:3:0", topics: { csqa: ["Page Object Model in C#", "Page Object Model with Selenium"], testing: ["Page Object Model and Page Factory"] }, scenes: scenes,
    vintro: "Why every automation framework uses page objects, in six pictures.",
    code: ["public class LoginPage(IPage page) {", "    ILocator User  => page.Locator(\"#user\");", "    ILocator Pass  => page.Locator(\"#pass\");", "    ILocator Login => page.Locator(\"#signin\");", "    public async Task LoginAs(string u, string p) { await User.FillAsync(u); await Pass.FillAsync(p); await Login.ClickAsync(); }", "}", "// in the test:", "var login = new LoginPage(Page);", "await login.LoginAs(\"standard_user\", \"secret_sauce\");"],
    en: { title: "Page Object Model in C#: fix a locator once", crumb: "C# Automation Testing › Framework design › Page Object Model in C#", codeh: "C#",
      desc: "A free animated lesson on the Page Object Model with Playwright and C#: why tests break when locators are copied, and how one page class fixes it.",
      end: "Make one page class per screen in your framework. Tests call methods; only page classes know locators.",
      steps: [
        { v: "Here are three login tests. Without page objects, each test finds the username box, the password box and the login button by itself.", h: "Tests that find elements themselves", t: "c", b: "<p>Each test has its own copy of <code>#user</code>, <code>#pass</code> and <code>#login</code>. It works, until the page changes.</p>", say: "Three tests, nine copies of locators." },
        { v: "Now the developer renames the login button from login to sign in.", h: "The page changes", t: "k", b: "<p>Pages change all the time: new ids, new text, a redesign. A locator copied into many tests becomes a problem.</p>", say: "#login is now #signin." },
        { v: "All three tests fail. You must find and fix the same locator in three places. In a real project it could be fifty.", h: "Every test breaks", t: "k", b: "<p>This is the main reason teams give up on automation: fixing tests takes longer than writing them.</p>", say: "Three files to fix." },
        { v: "A page object is one class for one page. It holds the page's locators and gives tests simple methods like LoginAs.", h: "One class per page", t: "t", b: "<p><code>LoginPage</code> keeps the three locators and one method. Tests no longer know about <code>#user</code> or <code>#pass</code>.</p>", say: "Tests talk to LoginPage only." },
        { v: "When the button changes again, you fix one line inside LoginPage, and every test works again.", h: "Fix it once", t: "c", b: "<p>One change, in one file. This is what interviewers want to hear when they ask why you use page objects.</p>", say: "One line fixed." },
        { v: "Your tests now read like steps a person would follow. Keep assertions in the tests, and keep locators in the page classes.", h: "Tests read like steps", t: "t", b: "<p>Rule of thumb: page classes know <b>how</b> to do things on the page; tests decide <b>what</b> to check. Do not put asserts inside page classes.</p>", say: "Readable, and easy to fix." }
      ] }
  };
})();
