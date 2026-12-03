// Our own lesson: Playwright test agents (planner, generator, healer), animated. Picture: three agents passing work along, and the healer fixing a broken test.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function pic(o) {
    var n = [
      { k: "pl", s: "box", x: 20, y: 20, w: 130, h: 56, t: "Planner", c: "wide " + (o.on === "pl" ? "hit" : o.done > 0 ? "in" : "") },
      { k: "ge", s: "box", x: 175, y: 20, w: 130, h: 56, t: "Generator", c: "wide " + (o.on === "ge" ? "hit" : o.done > 1 ? "in" : "") },
      { k: "he", s: "box", x: 330, y: 20, w: 130, h: 56, t: "Healer", c: "wide " + (o.on === "he" ? "hit" : o.done > 2 ? "in" : "") }];
    var e = [];
    if (o.done > 0) { n.push({ k: "plan", s: "box", x: 20, y: 104, w: 130, h: 40, t: "plan.md", c: "code sm win" }); e.push({ a: "pl", b: "plan" }); }
    if (o.done > 1) { n.push({ k: "spec", s: "box", x: 175, y: 104, w: 130, h: 40, t: "cart.spec", c: "code sm " + (o.broken ? "bad" : "win") }); e.push({ a: "plan", b: "ge", c: "ok" }, { a: "ge", b: "spec" }); }
    if (o.done > 2 || o.on === "he") { e.push({ a: "spec", b: "he", c: "ok" }); }
    if (o.you) n.push({ k: "you", s: "box", x: 175, y: 168, w: 130, h: 40, t: "You review", c: "wide sm hit" });
    return S({ nodes: n, edges: e }, o.out ? H.out(o.out, { y: o.you ? 222 : 168, h: 30 }) : null, H.note("n", o.you ? 260 : o.out ? 206 : 168, o.note));
  }
  var scenes = [
    pic({ done: 0, note: "Playwright ships three test agents for AI assistants" }),
    pic({ done: 0, on: "pl", note: "Planner explores the app and writes a test plan", out: "Scenario 3: add item, badge shows 1" }),
    pic({ done: 1, on: "ge", note: "Generator writes a test for each scenario", out: "cart.spec: 6 tests" }),
    pic({ done: 2, broken: 1, note: "Later the UI changes and a test fails", out: "✗ locator 'Add to cart' not found" }),
    pic({ done: 2, broken: 1, on: "he", note: "Healer replays it, inspects the page and proposes a fix", out: "button renamed to 'Add to bag'" }),
    pic({ done: 3, note: "Fixed test passes. But was the change a bug?", out: "✓ 6 passed" }),
    pic({ done: 3, you: 1, note: "You decide: update the test, or report a bug", out: "Renamed on purpose? Then keep the fix." })
  ];
  return {
    id: "test-agents", course: "aitest:2:0", topics: { aitest: ["Playwright test agents: planner, generator, healer", "Self-healing locators"] }, scenes: scenes,
    vintro: "Playwright's planner, generator and healer agents, and where you still decide.",
    code: ["npx playwright init-agents --loop=claude    # or: --loop=vscode", "# then ask your assistant:", "#  planner   → \"Plan tests for the cart on saucedemo.com\"", "#  generator → \"Generate tests from specs/cart.md\"", "#  healer    → \"Fix the failing test in cart.spec.ts\""],
    en: { title: "Playwright test agents: planner, generator, healer", crumb: "AI in Testing › Agentic testing with MCP › Playwright test agents", codeh: "Setup",
      desc: "A free animated lesson on Playwright's AI test agents: how the planner, generator and healer work together, and why a tester must review the healer's fixes.",
      end: "Try the three agents on a demo app, then break a locator on purpose and watch what the healer does.",
      steps: [
        { v: "Playwright includes three ready-made agents that an AI assistant can use: a planner, a generator and a healer.", h: "Three agents", t: "c", b: "<p>They run inside Claude Code, VS Code Copilot or another assistant, using Playwright MCP under the hood.</p>", say: "Plan, generate, heal." },
        { v: "The planner opens your app, explores it, and writes a test plan in Markdown, with scenarios and expected results.", h: "Planner", t: "t", b: "<p>Read the plan before you generate anything. A wrong plan produces wrong tests very fast.</p>", say: "A plan you can read." },
        { v: "The generator turns each scenario into a Playwright test. It checks every locator against the live page as it writes.", h: "Generator", t: "k", b: "<p>Because it tries locators on the real page, generated tests usually run first time. They still need a review.</p>", say: "Tests from the plan." },
        { v: "Weeks later, a developer changes the button text, and one test fails.", h: "A test breaks", t: "k", b: "<p>This is normal maintenance work. It is also where most automation time goes.</p>", say: "Locator not found." },
        { v: "The healer replays the failing test, looks at the page, and proposes a fix: the button is now called Add to bag.", h: "Healer", t: "t", b: "<p>Self-healing saves time on renamed buttons and moved elements.</p>", say: "A proposed fix." },
        { v: "The fixed test passes. But a passing test is not the end of the story. Was this change intended?", h: "Green is not the same as right", t: "k", b: "<p>A healer can also hide a real bug by changing the test to match broken behaviour.</p>", say: "Is it a bug?" },
        { v: "You decide. If the rename was planned, keep the fix. If not, report a bug and leave the test failing.", h: "You stay in charge", t: "t", b: "<p>In interviews, say this clearly: AI agents speed up writing and fixing tests, and the tester owns the judgement.</p>", say: "Your call, not the AI's." }
      ] }
  };
})();
