// Our own lesson: how an AI agent uses MCP to drive a browser (animated). Picture: you, the AI, the MCP server and the browser, with the message moving between them.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  var P = { you: [20, 20, "You"], ai: [180, 20, "AI assistant"], mcp: [180, 130, "Playwright MCP"], web: [340, 130, "Browser"] };
  function pic(o) {
    var n = Object.keys(P).map(function (k) { var p = P[k]; return { k: k, s: "box", x: p[0], y: p[1], w: 130, h: 56, t: p[2], c: "wide sm " + (o.on === k ? "hit" : o.lit && o.lit.indexOf(k) >= 0 ? "in" : "") }; });
    var e = (o.e || []).map(function (x) { return { a: x[0], b: x[1], c: "ok", t: x[2] }; });
    return S({ nodes: n, edges: e }, H.out(o.msg, { y: 206, h: 30 }), H.note("n", 244, o.note));
  }
  var scenes = [
    pic({ on: "you", msg: "Test that a user can add a T-shirt to the cart", note: "You ask in plain English" }),
    pic({ on: "ai", lit: ["you"], e: [["you", "ai"]], msg: "tools: navigate · snapshot · click · type · …", note: "The AI sees the tools the MCP server offers" }),
    pic({ on: "web", lit: ["ai", "mcp"], e: [["ai", "mcp", "navigate"], ["mcp", "web"]], msg: "browser_navigate(\"https://www.saucedemo.com\")", note: "It calls a tool; the MCP server drives the real browser" }),
    pic({ on: "ai", lit: ["mcp", "web"], e: [["web", "mcp"], ["mcp", "ai", "snapshot"]], msg: "button \"Add to cart\" [ref=e21]", note: "It reads the page as an accessibility snapshot, not pixels" }),
    pic({ on: "web", lit: ["ai", "mcp"], e: [["ai", "mcp", "click e21"], ["mcp", "web"]], msg: "browser_click(ref: \"e21\") → cart badge: 1", note: "It acts, looks again, and repeats until the goal is met" }),
    pic({ on: "you", lit: ["ai"], e: [["ai", "you"]], msg: "CartTests.cs written · 1 test · passed", note: "It writes a normal Playwright test you can review and keep" }),
    pic({ on: "you", msg: "Check locators, waits, asserts and test data", note: "You review it: the AI can be confidently wrong" })
  ];
  return {
    id: "mcp-agent", course: "aitest:2:0", topics: { aitest: ["What MCP is", "Playwright MCP: AI drives the browser", "Exploratory testing with an AI agent"] }, scenes: scenes,
    vintro: "How an AI assistant uses MCP to open a browser, look at the page and write a test.",
    code: ["// .vscode/mcp.json (or your assistant's MCP settings)", "{ \"servers\": { \"playwright\": {", "    \"command\": \"npx\", \"args\": [\"@playwright/mcp@latest\"] } } }"],
    en: { title: "MCP: how an AI agent drives the browser", crumb: "AI in Testing › Agentic testing with MCP › Playwright MCP", codeh: "MCP config",
      desc: "A free animated lesson on the Model Context Protocol for testers: how Claude or Copilot uses Playwright MCP to open pages, read snapshots, click and write tests.",
      end: "Connect Playwright MCP to your assistant and ask it to explore a demo shop. Then review every line it writes.",
      steps: [
        { v: "You ask your AI assistant in plain English: test that a user can add a T-shirt to the cart.", h: "You give a goal", t: "c", b: "<p>A good goal names the page, the user and what success looks like. Vague goals give vague tests.</p>", say: "A plain-English goal." },
        { v: "MCP, the Model Context Protocol, is a standard way to give an AI tools. The Playwright MCP server offers browser tools: navigate, snapshot, click, type and more.", h: "MCP gives the AI tools", t: "t", b: "<p>Think of MCP as a USB port for AI: any assistant that speaks MCP can use any MCP server, such as Playwright, a database or a mobile device.</p>", say: "Tools, not magic." },
        { v: "The AI calls the navigate tool. The MCP server opens a real browser and goes to the page.", h: "It calls a tool", t: "k", b: "<p>The browser is real Chromium, so what the agent sees is what your users see.</p>", say: "A real browser opens." },
        { v: "Instead of a screenshot, it reads an accessibility snapshot: a text list of the page's buttons, links and fields, each with a reference.", h: "It reads the page", t: "t", b: "<p>The snapshot is like what a screen reader hears. It is fast and exact, and it is why good roles and labels help AI testing too.</p>", say: "Text, not pixels." },
        { v: "It clicks the Add to cart button by its reference, takes a new snapshot, and checks the cart badge. It repeats this loop until the goal is met.", h: "Act, look, repeat", t: "k", b: "<p>This act-and-observe loop is what makes it an <b>agent</b> rather than a chatbot.</p>", say: "Loop until done." },
        { v: "At the end, it writes a normal Playwright test file that you can run without the AI.", h: "It writes a real test", t: "t", b: "<p>The output is ordinary code in your framework, so it runs in CI like any other test.</p>", say: "Plain Playwright code." },
        { v: "You review the test like a senior engineer. Check locators, waits, assertions and test data. The AI can be confident and still wrong.", h: "You stay in charge", t: "k", b: "<p>Never paste company secrets into a public AI tool, and never merge AI code you have not read.</p>", say: "Review before you keep it." }
      ] }
  };
})();
