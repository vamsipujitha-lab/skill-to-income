// Our own lesson: message queues and background jobs (animated). Picture: user, API, a queue with waiting messages,
// and workers that take jobs, fail, retry and send bad jobs to a dead-letter queue. Written for Skill to Income Academy.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function B(k, x, y, t, c, w) { return { k: k, s: "box", x: x, y: y, w: w || 120, h: 48, t: t, c: "wide sm " + (c || "in") }; }
  function pic(o) {
    var n = [B("u", 10, 20, "User", "in", 90), B("api", 130, 20, "Order API", o.api || "in", 110)];
    if (o.q != null) n.push(B("q", 280, 20, "Queue: " + o.q + " waiting", o.qc || "hit", 190));
    (o.w || []).forEach(function (w, i) { n.push(B(w[0], 280 + (i % 2) * 100, 110 + Math.floor(i / 2) * 64, w[1], w[2], 92)); });
    if (o.work) n.push(B("wk", 130, 110, o.work, o.workc || "bad", 120));
    if (o.dlq) n.push(B("dlq", 60, 180, "Dead-letter queue: 1", "bad", 200));
    var e = (o.e || []).map(function (x) { return { a: x[0], b: x[1], c: x[2] || "hot" }; });
    var y = o.dlq ? 244 : (o.w && o.w.length > 2) ? 244 : 180;
    return S({ nodes: n, edges: e }, o.out ? H.out(o.out, { y: y, h: 34 }) : null, o.out2 ? H.out(o.out2, { y: y + 40, h: 34, k: "o2" }) : null, H.note("n", y + (o.out ? (o.out2 ? 80 : 40) : 0), o.note));
  }
  var scenes = [
    pic({ api: "bad", work: "Email, invoice, SMS", e: [["u", "api", "hot", "order"], ["api", "wk", "hot"]], note: "Without a queue, the user waits for slow work", out: "Order reply: 6 s" }),
    pic({ q: 1, e: [["u", "api", "ok", "order"], ["api", "q", "ok", "publish"]], api: "hit", note: "With a queue: save the order, drop a message", out: "Order reply: 120 ms" }),
    pic({ q: 0, w: [["w1", "Worker 1", "hit"]], e: [["q", "w1", "ok", "take"]], note: "A worker takes the message and does the slow work", out: "Email sent, invoice made" }),
    pic({ q: "5,000", qc: "bad", w: [["w1", "Worker 1", "hit"]], e: [["u", "api", "hot", "sale!"], ["api", "q", "hot"], ["q", "w1", "ok"]], note: "Big sale at 12 PM: the queue soaks up the spike", out: "Nothing is lost; orders still save fast" }),
    pic({ q: "800", w: [["w1", "Worker 1", "hit"], ["w2", "Worker 2", "hit"], ["w3", "Worker 3", "hit"], ["w4", "Worker 4", "hit"]], e: [["q", "w1", "ok"], ["q", "w2", "ok"], ["q", "w3", "ok"], ["q", "w4", "ok"]], note: "Add workers to empty the queue faster" }),
    pic({ q: 1, w: [["w1", "Worker 1 ✗", "bad"]], e: [["w1", "q", "hot", "retry 1 of 3"]], note: "A job fails: it goes back for a retry", out: "Email server busy → try again in 30 s" }),
    pic({ q: 0, dlq: 1, w: [["w1", "Worker 1", "in"]], e: [["w1", "dlq", "hot", "3 failures"]], note: "After 3 failures: the dead-letter queue", out: "A person looks at it later; others keep flowing" }),
    pic({ q: 1, w: [["w1", "Worker 1", "hit"]], e: [["q", "w1", "ok", "same message again"]], note: "A message can arrive twice: make jobs safe to repeat", out: "send_invoice(981): already sent → skip" }),
    pic({ q: 3, w: [["w1", "Worker 1 (stopped)", "bad"]], note: "What a tester checks", out: "Stop the workers: do orders still save?", out2: "Send the same message twice: one invoice?" })
  ];
  scenes[1].line = [2, 3, 4, 5]; scenes[2].line = [8, 10]; scenes[5].line = [11]; scenes[6].line = [11]; scenes[7].line = [9];
  return {
    id: "sd-queues", course: "ai:6:3", topics: { sysdesign: ["Message queues and pub/sub"], ai: ["Queues and background jobs"] }, scenes: scenes,
    vintro: "Why apps hand slow work to a queue: fast replies, surviving spikes, retries and dead-letter queues.",
    code: ["# Order API: reply fast", "def place_order(order):", "    db.save(order)", "    queue.publish(\"order_placed\", {\"id\": order.id})", "    return 201                        # about 120 ms", "", "# Worker: slow work in the background", "def on_order_placed(msg):", "    if already_done(msg[\"id\"]): return  # safe to repeat", "    send_email(msg[\"id\"]); make_invoice(msg[\"id\"])", "# on error: retry 3 times, then the dead-letter queue"],
    en: { title: "Message queues and background jobs, step by step", crumb: "System design › Queues and background jobs", codeh: "API and worker (Python style)",
      desc: "A free animated lesson on message queues: fast replies, workers, traffic spikes, scaling workers, retries, dead-letter queues, duplicate messages and what testers check.",
      end: "Tools you will hear about: RabbitMQ, Amazon SQS, Azure Service Bus and Kafka. The ideas in this lesson are the same in all of them.",
      steps: [
        { v: "When a user places an order, the app also sends an email, makes an invoice and sends an SMS. Doing it all before replying makes the user wait six seconds.", h: "Slow work makes users wait", t: "c", b: "<p>If the email server is down, the order itself fails. Slow, optional work should not block the main action.</p>", say: "Six seconds." },
        { v: "With a queue, the API only saves the order and drops a small message into the queue. The user gets a reply in about 120 milliseconds.", h: "Put the work in a queue", t: "k", b: "<p>The message is tiny: just the order id. Whoever handles it can look up the rest.</p>", say: "Reply fast." },
        { v: "A worker, a separate program, takes the message from the queue and does the slow work in the background.", h: "Workers do the slow part", t: "k", b: "<p>The API and the workers can be scaled, deployed and restarted separately.</p>", say: "Work in the background." },
        { v: "During a big sale, thousands of orders arrive at once. The queue holds them, so orders still save fast and nothing is lost.", h: "Surviving a spike", t: "k", b: "<p>The queue works like a buffer: work arrives fast, and is done at a steady speed.</p>", say: "The queue soaks it up." },
        { v: "To catch up, add more workers. Each one takes a different message, so the queue empties faster.", h: "Scale the workers", t: "t", b: "<p>Watch the queue length: if it keeps growing, you need more workers.</p>", say: "More workers, faster." },
        { v: "If a job fails, for example because the email server is busy, the message goes back to the queue and is retried after a short wait.", h: "Retries", t: "k", b: "<p>Wait a little longer after each failure (30 seconds, then 2 minutes) so a struggling service can recover.</p>", say: "Try again later." },
        { v: "After three failures, the message moves to a dead-letter queue, so one bad job does not block the rest. Someone looks at it later.", h: "Dead-letter queue", t: "k", b: "<p>Alerts on the dead-letter queue tell the team something is broken.</p>", say: "Park the bad job." },
        { v: "Sometimes the same message arrives twice. Jobs must be safe to repeat, for example by checking whether the invoice was already sent.", h: "Duplicates and idempotency", t: "c", b: "<p><b>Idempotent</b> means doing it twice has the same effect as doing it once. Most queues promise 'at least once', not 'exactly once'.</p>", say: "Safe to repeat." },
        { v: "As a tester, stop the workers and check orders still save, send the same message twice and check there is only one invoice, and send a broken message to check it reaches the dead-letter queue.", h: "What to test", t: "t", b: "<p>Also check what the user sees while work is still waiting, for example 'Invoice on its way'.</p>", say: "Stop, repeat, break." }
      ] }
  };
})();
