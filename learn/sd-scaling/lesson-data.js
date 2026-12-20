// Our own lesson: scaling a web app with a load balancer (animated). Picture: users, a load balancer and servers;
// boxes light up as traffic moves, a server fails, new servers join. Idea of step-by-step system design pictures
// inspired by interactive system design courses; every word and picture here is our own.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function B(k, x, y, t, c, w, h) { return { k: k, s: "box", x: x, y: y, w: w || 130, h: h || 48, t: t, c: "wide sm " + (c || "in") }; }
  function pic(o) {
    var n = [B("u", 175, 10, "Users", "in")], e = [];
    if (o.lb) { n.push(B("lb", 175, 90, "Load balancer", o.lbc || "hit")); e.push({ a: "u", b: "lb", c: "hot" }); }
    (o.sv || []).forEach(function (s, i) { var x = (o.sv.length === 4 ? 4 + i * 119 : 20 + i * 155), w = o.sv.length === 4 ? 112 : 130;
      n.push(B(s[0], s[3] != null ? s[3] : x, 180, s[1], s[2], s[4] || w)); if (s[2] !== "bad" || !o.lb) e.push({ a: o.lb ? "lb" : "u", b: s[0], c: o.lb ? "ok" : "hot", t: s[5] }); });
    if (o.store) { n.push(B("st", 175, 268, "Shared session store", "hit")); (o.sv || []).forEach(function (s) { if (s[2] !== "bad") e.push({ a: s[0], b: "st", c: "dim", dir: false }); }); }
    var y = o.store ? 336 : 256;
    return S({ nodes: n, edges: e }, o.out ? H.out(o.out, { y: y, h: 34 }) : null, o.out2 ? H.out(o.out2, { y: y + 40, h: 34, k: "o2" }) : null, H.note("n", y + (o.out ? (o.out2 ? 80 : 40) : 0), o.note));
  }
  var scenes = [
    pic({ sv: [["s1", "Server · CPU 95%", "bad", 175]], note: "One server, too many users: pages get slow", out: "Average page time: 4.2 s" }),
    pic({ sv: [["s1", "Bigger server (32 cores)", "hit", 120, 240]], note: "Scale up: a bigger machine. Quick, but it has a limit", out: "One machine: if it dies, the site is down" }),
    pic({ lb: 1, sv: [["s1", "Server 1"], ["s2", "Server 2"], ["s3", "Server 3"]], note: "Scale out: many small servers behind a load balancer", out: "Average page time: 0.4 s" }),
    pic({ lb: 1, sv: [["s1", "Server 1", "in", null, null, "1, 4"], ["s2", "Server 2", "in", null, null, "2, 5"], ["s3", "Server 3", "in", null, null, "3, 6"]], note: "Round robin: requests go to each server in turn", out: "Or least connections: the least busy one" }),
    pic({ lb: 1, sv: [["s1", "Server 1"], ["s2", "Server 2 ✗", "bad"], ["s3", "Server 3"]], note: "Health checks: a dead server stops getting traffic", out: "GET /health → no reply 3 times → removed" }),
    pic({ lb: 1, sv: [["s1", "Server 1"], ["s2", "Server 2"], ["s3", "Server 3"], ["s4", "Server 4 (new)", "hit"]], note: "Auto scaling adds and removes servers by rules", out: "Rule: CPU above 70% for 5 min → add 1 server" }),
    pic({ lb: 1, store: 1, sv: [["s1", "Server 1"], ["s2", "Server 2"], ["s3", "Server 3"]], note: "Keep servers stateless: any server can answer anyone", out: "Sessions live in Redis, not in one server" }),
    pic({ lb: 1, sv: [["s1", "Server 1"], ["s2", "Server 2 ✗", "bad"], ["s3", "Server 3"]], note: "What a tester checks", out: "Stop a server during a test: no errors?", out2: "Load test at 2× the busiest hour" })
  ];
  scenes[2].line = [1, 3, 4, 5]; scenes[3].line = [2]; scenes[4].line = [5, 11]; scenes[6].line = [9]; scenes[7].line = [11];
  return {
    id: "sd-scaling", course: "devops:0:1", topics: { sysdesign: ["Vertical vs horizontal scaling", "Load balancers"], devops: ["Load balancers and proxies", "Scaling and health checks"], cloud: ["Load balancing and auto scaling"] }, scenes: scenes,
    vintro: "How a website stays fast when thousands of people arrive: scale up, scale out, load balancers and health checks.",
    code: ["upstream app {", "  least_conn;                  # default is round robin", "  server 10.0.0.11:8080;", "  server 10.0.0.12:8080;", "  server 10.0.0.13:8080 max_fails=3 fail_timeout=10s;", "}", "server {", "  listen 443 ssl;", "  location / { proxy_pass http://app; }   # sessions: Redis", "}", "# each server answers GET /health with 200 when it is fine"],
    en: { title: "Scaling a website: load balancers, step by step", crumb: "System design › Scaling and load balancing", codeh: "nginx.conf (a simple load balancer)",
      desc: "A free animated lesson on scaling a web app: scale up vs scale out, load balancers, round robin, health checks, auto scaling, stateless servers and what testers check.",
      end: "Next: caching, the cheapest way to make a busy site fast. In interviews, always say what happens when one server dies.",
      steps: [
        { v: "A site runs on one server. On a busy day the CPU sits at 95 percent and every page takes four seconds.", h: "One server is not enough", t: "c", b: "<p>Slow pages lose users. The first question in any design is: what happens when traffic grows 10 times?</p>", say: "One busy server." },
        { v: "The quickest fix is a bigger machine. This is called scaling up. It works, but there is always a biggest machine, and it is still one point of failure.", h: "Scale up", t: "k", b: "<p><b>Scale up</b> (vertical): more CPU and memory on the same machine. Simple, no code changes, but limited and risky.</p>", say: "Bigger, but still one." },
        { v: "Scaling out means many small servers with a load balancer in front. Users talk to the load balancer, and it shares the work.", h: "Scale out", t: "k", b: "<p><b>Scale out</b> (horizontal): add more machines. Almost every large site works this way.</p>", say: "Many servers, one front door." },
        { v: "Round robin sends request one to server one, request two to server two, and so on. Least connections picks the server with the fewest open requests.", h: "How the load balancer chooses", t: "t", b: "<p>Round robin is the default. Use <code>least_conn</code> when some requests are much slower than others.</p>", say: "Take turns, or pick the least busy." },
        { v: "Every few seconds the load balancer calls a health URL on each server. When server two stops answering, it gets no more traffic.", h: "Health checks", t: "k", b: "<p>Users never see the dead server. This is why your service should have a cheap <code>/health</code> endpoint.</p>", say: "Dead server, no traffic." },
        { v: "With auto scaling, the cloud adds a server when CPU stays high and removes it when traffic drops, so you pay only for what you use.", h: "Auto scaling", t: "t", b: "<p>A typical rule: CPU above 70% for 5 minutes adds one server; below 30% for 15 minutes removes one.</p>", say: "Grow and shrink by rules." },
        { v: "For this to work, servers must not keep user data in their own memory. Logins and carts go to a shared store such as Redis, so any server can answer anyone.", h: "Stateless servers", t: "k", b: "<p>If a session lives in one server's memory, the user is logged out when the load balancer sends them elsewhere.</p>", say: "Sessions in a shared store." },
        { v: "As a tester, stop one server in the middle of a test run, log in and continue on another server, and run a load test at twice the busiest hour.", h: "What to test", t: "t", b: "<p>Also check: response time while a new server starts, and that <code>/health</code> really fails when the database is down.</p>", say: "Break it on purpose." }
      ] }
  };
})();
