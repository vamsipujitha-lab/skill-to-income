// Our own lesson: growing a database: indexes, read replicas and shards (animated). Picture: the app and its
// database boxes; a slow scan, an index jump, copies for reading, and data split into shards. Written for Skill to Income Academy.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function B(k, x, y, t, c, w) { return { k: k, s: "box", x: x, y: y, w: w || 140, h: 48, t: t, c: "wide sm " + (c || "in") }; }
  function pic(o) {
    var n = [B("app", 170, 10, "App", "in", 140)], e = [];
    if (o.one) { n.push(B("db", 150, 100, o.one, o.dc || "in", 180)); e.push({ a: "app", b: "db", c: o.ec || "hot", t: o.et }); }
    if (o.rep) { n.push(B("p", 20, 100, "Primary (writes)", o.pc || "hit", 140), B("r1", 170, 100, o.r1 || "Replica 1", o.r1c || "in", 140), B("r2", 320, 100, "Replica 2", "in", 140));
      e.push({ a: "app", b: "p", c: "hot", t: "write" }, { a: "app", b: "r1", c: "ok", t: "read" }, { a: "app", b: "r2", c: "ok" }, { a: "p", b: "r1", c: "dim" }); }
    if (o.sh) { n.push(B("s1", 40, 100, o.sh[0], o.s1c || "in", 180), B("s2", 260, 100, o.sh[1], "in", 180)); e.push({ a: "app", b: "s1", c: o.s1c === "bad" ? "hot" : "ok" }, { a: "app", b: "s2", c: "ok" }); }
    return S({ nodes: n, edges: e }, o.out ? H.out(o.out, { y: 170, h: 34 }) : null, o.out2 ? H.out(o.out2, { y: 210, h: 34, k: "o2" }) : null, H.note("n", o.out2 ? 250 : o.out ? 210 : 170, o.note));
  }
  var scenes = [
    pic({ one: "orders: 10 million rows", dc: "bad", et: "user_id = 981", note: "No index: the database reads every row", out: "Seq Scan on orders: 2,300 ms" }),
    pic({ one: "orders + index on user_id", dc: "hit", ec: "ok", et: "user_id = 981", note: "With an index it jumps straight to the rows", out: "Index Scan using idx_orders_user: 3 ms" }),
    pic({ one: "6 indexes on orders", dc: "bad", et: "INSERT", note: "Each index slows writes a little and uses space", out: "Index what you search often, not everything" }),
    pic({ rep: 1, note: "Most apps read far more than they write", out: "Writes → primary; reads → copies (replicas)" }),
    pic({ rep: 1, r1: "Replica 1: PENDING", r1c: "bad", note: "Copies are a moment behind (replication lag)", out: "Primary: PAID · replica: PENDING (0.5 s)", out2: "Read your own writes from the primary" }),
    pic({ sh: ["Shard 1: user_id even", "Shard 2: user_id odd"], note: "Too big for one machine: split rows by a key", out: "shard = user_id % 2" }),
    pic({ sh: ["Shard 1: very busy", "Shard 2: quiet"], s1c: "bad", note: "A bad key overloads one shard (a hot spot)", out: "Sharding by country: most users in India!" }),
    pic({ one: "Database", dc: "in", note: "What a tester checks", out: "EXPLAIN slow queries: index used?", out2: "Read right after write: new value shown?" })
  ];
  scenes[0].line = [1, 2]; scenes[1].line = [4, 6, 7, 8]; scenes[5].line = [10, 11];
  return {
    id: "sd-database", course: "sql:3:0", topics: { sysdesign: ["SQL schema design and indexes"], sql: ["Indexes and query plans"], placement: ["Indexing"] }, scenes: scenes,
    vintro: "How a database keeps up as data grows: indexes, read replicas, replication lag and sharding.",
    code: ["-- slow: reads every row", "SELECT * FROM orders WHERE user_id = 981;", "", "CREATE INDEX idx_orders_user ON orders(user_id);", "", "EXPLAIN ANALYZE", "SELECT * FROM orders WHERE user_id = 981;", "-- Index Scan using idx_orders_user  (3 ms)", "", "-- sharding rule, in the app:", "-- shard = user_id % 2  → orders_0 or orders_1"],
    en: { title: "Growing a database: indexes, replicas and shards", crumb: "System design › Databases at scale", codeh: "SQL (PostgreSQL)",
      desc: "A free animated lesson on scaling a database: indexes and query plans, the cost of indexes, read replicas, replication lag, sharding, hot spots and what testers check.",
      end: "Order to try in real life: first add the right index, then a cache, then read replicas, and shard only when nothing else is enough.",
      steps: [
        { v: "The orders table has ten million rows. To find one user's orders, the database reads every single row. It takes over two seconds.", h: "A full table scan", t: "c", b: "<p><code>EXPLAIN</code> shows a <b>Seq Scan</b>: reading the table from top to bottom.</p>", say: "Every row, every time." },
        { v: "An index on user_id works like the index at the back of a book. The database jumps straight to the right rows in about three milliseconds.", h: "Add an index", t: "k", b: "<p>Indexes are sorted trees (B-trees), so a lookup takes a few steps even for millions of rows.</p>", say: "Jump to the page." },
        { v: "Every index must be updated on each insert and update, and it takes disk space. Too many indexes slow down writes.", h: "Indexes have a cost", t: "k", b: "<p>Index the columns you filter, join and sort on often. Remove indexes nobody uses.</p>", say: "Not everything." },
        { v: "Most apps read much more than they write. Read replicas are copies of the database: writes go to the primary, reads are shared across the copies.", h: "Read replicas", t: "k", b: "<p>Replicas also help if the primary fails: one copy can be promoted to primary.</p>", say: "Copies for reading." },
        { v: "Copies are a moment behind. Right after paying, a replica may still say pending. Read your own recent changes from the primary.", h: "Replication lag", t: "c", b: "<p>This is a classic bug: 'I paid, but the page says unpaid'. Testers find it by reading immediately after writing.</p>", say: "A moment behind." },
        { v: "When the data is too big for one machine, split the rows across several databases called shards, using a key such as user_id.", h: "Sharding", t: "k", b: "<p>Each shard holds part of the data. The app (or a router) uses the key to find the right shard.</p>", say: "Split by a key." },
        { v: "A bad key puts most of the traffic on one shard. Sharding by country would overload the India shard. Pick a key that spreads data evenly.", h: "Hot spots", t: "t", b: "<p>Changing the shard key later is very hard, so interviewers ask why you chose it.</p>", say: "Spread it evenly." },
        { v: "As a tester, run EXPLAIN on slow screens to see if an index is used, read data right after writing it, and test users whose data lives on different shards.", h: "What to test", t: "t", b: "<p>Also test with realistic data sizes: a query that is fast with 100 rows can be slow with 10 million.</p>", say: "Explain, re-read, use real sizes." }
      ] }
  };
})();
