// Our own lesson: design a URL shortener, the classic interview question, step by step (animated). Picture: the
// answer is built up in the order to say it in an interview: needs, numbers, API, short codes, design, redirect, scale.
// Written for Skill to Income Academy.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function B(k, x, y, t, c, w) { return { k: k, s: "box", x: x, y: y, w: w || 110, h: 48, t: t, c: "wide sm " + (c || "in") }; }
  function design(o) {
    var n = [B("u", 4, 20, "User", o.uc, 76), B("lb", 100, 20, o.rl ? "Rate limiter + LB" : "Load balancer", o.rl ? "hit" : "in", 130), B("app", 250, 20, "App servers", "in", 110), B("ca", 250, 110, "Cache", o.cc, 110), B("db", 380, 20, "Database", o.dc, 96)];
    var e = (o.e || [["u", "lb"], ["lb", "app"], ["app", "db"], ["app", "ca"]]).map(function (x) { return { a: x[0], b: x[1], c: x[2] || "ok", t: x[3] === "hit" ? "hit" : undefined }; });
    return { nodes: n, edges: e };
  }
  function pic(o) {
    var parts = [], y = 20;
    if (o.d) { parts.push(design(o.d)); y = 180; }
    (o.lines || []).forEach(function (l, i) { parts.push(H.out(l, { y: y + i * 40, h: 34, k: "o" + i, c: o.tiny ? "tiny" : "" })); });
    y += (o.lines || []).length * 40;
    parts.push(H.note("n", y, o.note));
    return S.apply(null, parts);
  }
  var scenes = [
    pic({ note: "1. Ask what it must do", lines: ["Must: long link → short link", "Must: open short link → go to long one", "Nice: expiry date, click counts"] }),
    pic({ note: "2. Rough numbers", lines: ["New links: 100 M / month ≈ 40 per second", "Clicks: 100× more ≈ 4,000 per second", "5 years ≈ 6 B links × 500 bytes ≈ 3 TB"] }),
    pic({ note: "3. The API", tiny: 1, lines: ["POST /shorten {url}  →  {short: \"sho.rt/21\"}", "GET /21  →  302 redirect to the long link", "Wrong code  →  404"] }),
    pic({ note: "4. Short codes: number → base 62", lines: ["Characters: a-z, A-Z, 0-9 = 62", "id 125 → \"21\"   (2×62 + 1)", "7 characters ≈ 3.5 trillion links"] }),
    pic({ d: {}, note: "5. The design", lines: ["Reads are 100× writes: cache the hot links"] }),
    pic({ d: { uc: "hit", cc: "hit", dc: "ghost", e: [["u", "lb", "hot", "GET /21"], ["lb", "app", "hot"], ["app", "ca", "ok", "hit"]] }, note: "6. A click: cache hit, then redirect", lines: ["302 Location: https://long.example/...", "302 lets you count clicks; 301 is cached"] }),
    pic({ d: { rl: 1, dc: "hit" }, note: "7. Grow safely", lines: ["Limit link creation: 10 per minute per user", "Block bad links; shard the database by code"] }),
    pic({ note: "Interview order, and what a tester checks", lines: ["Needs → numbers → API → data → design → limits", "Test: unknown code → 404, expired link", "Test: same link twice, very long or bad links"] })
  ];
  scenes[2].line = [1, 6]; scenes[3].line = [2, 3]; scenes[5].line = [7, 8, 9, 10, 11]; scenes[6].line = [4];
  return {
    id: "sd-url-shortener", course: "placement:4:0", topics: { sysdesign: ["Design a URL shortener"], placement: ["System design basics"], fullstack: ["System design basics"], aitest: ["System design basics for test engineers"] }, scenes: scenes,
    vintro: "The classic system design interview question, answered step by step in the order interviewers like.",
    code: ["POST /shorten   {\"url\": \"https://long.example/...\"}", "  id   = db.next_id()          # 125", "  code = base62(id)            # \"21\"", "  db.save(code, url)", "  return {\"short\": \"https://sho.rt/\" + code}", "", "GET /{code}", "  url = cache.get(code) or db.find(code)", "  if not url: return 404", "  cache.set(code, url)", "  return 302, Location: url"],
    en: { title: "Design a URL shortener, step by step", crumb: "System design › Case study: URL shortener", codeh: "API (pseudocode)",
      desc: "A free animated walk-through of the classic system design interview question: requirements, rough numbers, API, base-62 short codes, the design, redirects, rate limits and what testers check.",
      end: "Practise saying this out loud in 15 minutes. Then try the next classic questions on our Practice page: rate limiter, chat app and news feed.",
      steps: [
        { v: "Start by asking what the system must do. Make a short link from a long one, send people to the long link when they open it, and maybe expiry dates and click counts.", h: "Requirements first", t: "c", b: "<p>Never start drawing boxes straight away. Interviewers check that you ask questions first.</p>", say: "Ask before you draw." },
        { v: "Next, rough numbers. About forty new links a second, four thousand clicks a second, and about three terabytes in five years.", h: "Back-of-the-envelope numbers", t: "k", b: "<p>A month has about 2.5 million seconds. Rough is fine: the numbers tell you that reads matter most.</p>", say: "Reads win, 100 to 1." },
        { v: "The API is small. A POST makes a short link. A GET on the short code redirects to the long link, or returns 404 if the code is unknown.", h: "The API", t: "k", b: "<p>Writing the API early makes the rest of the design clear.</p>", say: "Two endpoints." },
        { v: "Each new link gets the next number from the database, and the number is written in base 62, using lowercase, uppercase and digits. Seven characters are enough for trillions of links.", h: "Making short codes", t: "k", b: "<p>Another option is a random 7-character code, checked for clashes. Both are fine if you explain the trade-off.</p>", say: "Numbers become short codes." },
        { v: "The design: users reach a load balancer, then app servers, which use a cache for popular links and a database for all links.", h: "The design", t: "k", b: "<p>A simple key-value table is enough: <code>code → long URL, created, expires</code>.</p>", say: "Load balancer, servers, cache, database." },
        { v: "When someone clicks a short link, the app finds it in the cache and replies with a 302 redirect. A 302 lets you count every click; a 301 is cached by browsers.", h: "A click", t: "t", b: "<p>Most clicks never touch the database, because popular links stay in the cache.</p>", say: "Cache, then redirect." },
        { v: "To grow safely, limit how many links one user can create, block harmful links, and split the database by code when it gets too big.", h: "Limits and growth", t: "k", b: "<p>Rate limiting stops one script from filling your database. Our other lessons cover scaling, caching and sharding in detail.</p>", say: "Limit, block, split." },
        { v: "In an interview, follow this order: needs, numbers, API, data, design, then limits. As a tester, check unknown codes, expired links, the same long link twice, very long links and harmful links.", h: "Say it in order, test the edges", t: "t", b: "<p>Testers often get this question as 'how would you test a URL shortener?'. Use the same list.</p>", say: "Order, then edges." }
      ] }
  };
})();
