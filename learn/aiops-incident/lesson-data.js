// Our own lesson: AIOps, following one outage (animated). Picture: services sending signals, a noisy pile of alerts
// grouped into one incident, a likely cause, an automatic fix and the on-call person. Written for Skill to Income Academy.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function B(k, x, y, t, c, w, h) { return { k: k, s: "box", x: x, y: y, w: w || 120, h: h || 46, t: t, c: "wide sm " + (c || "in") }; }
  function pic(o) {
    var n = [B("web", 10, 10, "Web app", o.web || "in", 110), B("pay", 10, 66, "Payments", o.pay || "in", 110), B("db", 10, 122, "Database", o.db || "in", 110)];
    if (o.mid) n.push(B("mid", 160, 66, o.mid, o.midc || "hit", 140));
    if (o.right) n.push(B("rt", 340, 66, o.right, o.rc || "hit", 130));
    if (o.alerts) o.alerts.forEach(function (a, i) { n.push(B("a" + i, 160 + (i % 2) * 150, 10 + Math.floor(i / 2) * 50, a, "bad", 140, 40)); });
    var e = (o.e || []).map(function (x) { return { a: x[0], b: x[1], c: x[2] || "hot", t: x[3] }; });
    var y = 186;
    return S({ nodes: n, edges: e }, o.out ? H.out(o.out, { y: y, h: 34 }) : null, H.note("n", y + (o.out ? 40 : 0), o.note));
  }
  var scenes = [
    pic({ mid: "Logs, metrics, traces", e: [["web", "mid", "ok"], ["pay", "mid", "ok"], ["db", "mid", "ok"]], note: "Every system sends signals all the time", out: "Millions of lines every hour" }),
    pic({ mid: "Normal pattern", right: "Learned baseline", e: [["mid", "rt", "ok", "learn"]], note: "AIOps learns what normal looks like", out: "Monday 9 AM busy = normal" }),
    pic({ db: "bad", pay: "bad", web: "bad", alerts: ["DB slow", "Payments 500s", "Web errors", "CPU high", "Queue growing", "Disk 92%"], note: "Something breaks: 6 alerts, then 60, at 2 AM" }),
    pic({ db: "bad", pay: "bad", web: "bad", mid: "1 incident", midc: "bad", e: [["web", "mid", "hot"], ["pay", "mid", "hot"], ["db", "mid", "hot"]], note: "Group related alerts into one incident", out: "60 alerts → 1: checkout failing" }),
    pic({ db: "bad", pay: "bad", web: "bad", mid: "1 incident", midc: "bad", right: "Likely cause: DB disk full", rc: "bad", e: [["mid", "rt", "hot", "root cause"]], note: "Follow the links between services to the likely cause", out: "Database failed first" }),
    pic({ db: "hit", pay: "hit", web: "hit", mid: "Runbook: clean old logs", right: "Fixed in 4 min", e: [["mid", "db", "ok", "auto fix"]], note: "Run a safe, known fix automatically", out: "Disk 92% → 61%, errors normal" }),
    pic({ db: "hit", pay: "hit", web: "hit", mid: "On-call engineer", midc: "in", right: "Review + learn", e: [["mid", "rt", "ok"]], note: "A person stays in charge and reviews what happened", out: "Next time: alert at 80% disk" }),
    pic({ mid: "AIOps loop", right: "Smarter next time", e: [["mid", "rt", "ok"], ["rt", "mid", "ok"]], note: "Every incident teaches the system something", out: "Collect, clean, group, then automate" })
  ];
  scenes[0].line = [1]; scenes[2].line = [2]; scenes[3].line = [3]; scenes[4].line = [4]; scenes[5].line = [5]; scenes[6].line = [6];
  return {
    id: "aiops-incident", course: "devops:6:0",
    topics: { devops: ["Alerts and on-call"], sysdesign: ["Observability"], cloud: ["Observability: logs, metrics and traces"] }, scenes: scenes,
    code: ["collect(logs, metrics, traces)          # 1. signals from every system", "if is_unusual(metric, baseline): alert()  # 2. compare with normal", "incident = group(alerts, by=time+service) # 3. cut the noise", "cause = follow_dependencies(incident)     # 4. likely root cause", "if runbook_is_safe(cause): run(runbook)   # 5. known fix, automatically", "page(on_call); review_after()           # 6. a person stays in charge"],
    en: { title: "AIOps: following one outage, step by step", crumb: "DevOps › Alerts and on-call", codeh: "What an AIOps platform does",
      desc: "A free animated lesson on AIOps: logs, metrics and traces, learning normal behaviour, grouping alerts into one incident, finding the likely cause, safe automatic fixes and the on-call person.",
      end: "AIOps is not magic: it needs clean signals and good runbooks. Most teams start with collecting data, cleaning it and grouping alerts, and add automatic fixes only once they trust the results.",
      steps: [
        { h: "Signals from everything", t: "c", v: "Web servers, payment services and databases send logs, metrics and traces all the time. That is far too much for people to read.", b: "<p><b>Logs</b> say what happened, <b>metrics</b> are numbers over time, <b>traces</b> follow one request across services.</p>", say: "Too much to read." },
        { h: "Learn what normal looks like", t: "k", v: "AIOps means AI for IT operations. It learns the normal pattern, for example that Monday morning is always busy.", b: "<p>An alert should fire when something is unusual, not just when a number is high.</p>", say: "Normal, learned." },
        { h: "A storm of alerts", t: "c", v: "At 2 AM the database disk fills up. Within minutes there are dozens of alerts from every service.", b: "<p>Too many alerts make people ignore them. This is called alert fatigue.</p>", say: "Sixty alerts." },
        { h: "Group them into one incident", t: "k", v: "Alerts that start at the same time on connected services are grouped into one incident: checkout is failing.", b: "<p>One clear incident is much easier to act on than sixty alerts.</p>", say: "One incident." },
        { h: "Find the likely cause", t: "k", v: "By following which service depends on which, and which failed first, AIOps points to the likely cause: the database disk is full.", b: "<p>It says <i>likely</i>: a person still checks before big changes.</p>", say: "Database first." },
        { h: "A safe automatic fix", t: "t", v: "There is a known, safe fix written down in a runbook: clean old log files. It runs automatically and the errors go away.", b: "<p>Only automate fixes that are safe to repeat and easy to undo.</p>", say: "Fixed in minutes." },
        { h: "A person stays in charge", t: "k", v: "The on-call engineer is told what happened and reviews it the next morning. The team adds an earlier alert at 80 percent disk.", b: "<p>A blameless review asks what to change, not who to blame.</p>", say: "Review and learn." },
        { h: "A loop that improves", t: "t", v: "Each incident teaches the system and the team something, so the next one is found sooner and fixed faster.", b: "<p>As a tester, check alerts too: break something on purpose in a test system and see if the right alert fires.</p>", say: "Smarter each time." }
      ] }
  };
})();
