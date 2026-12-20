// Our own lesson: caching (cache-aside) step by step (animated). Picture: app, cache and database; the request path
// lights up for a miss, a fill, a hit, an update and an eviction, then a CDN near the user. Written for Skill to Income Academy.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function B(k, x, y, t, c, w) { return { k: k, s: "box", x: x, y: y, w: w || 140, h: 48, t: t, c: "wide sm " + (c || "in") }; }
  function pic(o) {
    var n = [B("u", 10, 100, o.cdn ? "User (Pune)" : "User", "in", 110), B("app", 160, 100, "App server", o.app || "in", 120),
      B("ca", 330, 30, o.cache || "Cache (Redis)", o.cc || "in", 140), B("db", 330, 170, o.dbt || "Database", o.dc || "in", 140)];
    if (o.cdn) n.push(B("cdn", 10, 10, "CDN (Mumbai)", "hit", 110));
    var e = (o.e || []).map(function (x) { return { a: x[0], b: x[1], c: x[2] || "hot" }; });
    return S({ nodes: n, edges: e }, o.out ? H.out(o.out, { y: 236, h: 34 }) : null, o.out2 ? H.out(o.out2, { y: 276, h: 34, k: "o2" }) : null, H.note("n", o.out2 ? 316 : o.out ? 276 : 236, o.note));
  }
  var scenes = [
    pic({ e: [["u", "app", "hot", "GET /product/42"]], app: "hit", note: "The same product is asked for 10,000 times a minute" }),
    pic({ e: [["u", "app"], ["app", "ca", "hot", "get p:42"]], cc: "bad", cache: "Cache: miss", note: "First time: the cache is empty (a miss)", out: "cache.get(\"p:42\") → nothing" }),
    pic({ e: [["u", "app"], ["app", "db", "hot", "SELECT"]], dc: "hit", note: "So the app asks the database", out: "Database answer: 40 ms" }),
    pic({ e: [["app", "ca", "ok", "set, 300 s"], ["app", "u", "ok"]], cc: "hit", cache: "Cache: p:42 saved", note: "It saves the answer with an expiry time (TTL)", out: "cache.set(\"p:42\", data, ttl=300)" }),
    pic({ e: [["u", "app"], ["app", "ca", "ok", "get p:42"]], cc: "hit", cache: "Cache: hit", dc: "ghost", note: "Next 9,999 times: a hit, the database rests", out: "Cache answer: 1 ms (40× faster)" }),
    pic({ e: [["app", "db", "hot", "UPDATE price"], ["app", "ca", "hot", "delete p:42"]], cc: "bad", cache: "Cache: p:42 deleted", dc: "hit", note: "Price changed: delete the old copy", out: "Else users see the old price for 5 min" }),
    pic({ e: [["app", "ca", "hot", "set p:9001"]], cc: "bad", cache: "Full: drop oldest", note: "Cache memory is small: least recently used goes", out: "Eviction policy: LRU (see our LRU lesson)" }),
    pic({ cdn: 1, e: [["u", "cdn", "ok", "images, CSS, JS"], ["u", "app", "dim"]], note: "A CDN keeps files close to the user", out: "Image from Mumbai: 15 ms, not 200 ms" }),
    pic({ e: [["app", "ca", "hot"], ["app", "db", "hot"]], cc: "bad", cache: "Cache down?", note: "What a tester checks", out: "Change data: is the old value still shown?", out2: "Stop the cache: does the app still work?" })
  ];
  scenes[1].line = [1, 2]; scenes[2].line = [5]; scenes[3].line = [6, 7]; scenes[4].line = [3, 4]; scenes[5].line = [9, 10, 11];
  return {
    id: "sd-caching", course: "fullstack:4:0", topics: { sysdesign: ["Caching patterns"], fullstack: ["Caching"], ai: ["Caching with Redis"] }, scenes: scenes,
    vintro: "Why a busy site keeps a copy of answers close by: cache hits, misses, expiry, updates and CDNs.",
    code: ["def get_product(id):", "    data = cache.get(f\"p:{id}\")", "    if data:                          # hit", "        return data", "    data = db.query(\"SELECT * FROM products WHERE id=%s\", id)  # miss", "    cache.set(f\"p:{id}\", data, ttl=300)  # keep 5 minutes", "    return data", "", "def update_price(id, price):", "    db.execute(\"UPDATE products SET price=%s WHERE id=%s\", price, id)", "    cache.delete(f\"p:{id}\")          # remove the old copy"],
    en: { title: "Caching: hits, misses and expiry, step by step", crumb: "System design › Caching", codeh: "cache-aside (Python style)",
      desc: "A free animated lesson on caching: cache-aside with Redis, misses and hits, TTL, deleting stale data, LRU eviction, CDNs and what testers check.",
      end: "Remember the trade: a cache makes reads fast but can show old data. In interviews, always say when the cached copy is removed.",
      steps: [
        { v: "Thousands of people open the same product page every minute. Asking the database every time is slow and costly.", h: "The same question, again and again", t: "c", b: "<p>Most apps read the same data far more often than they change it. That is what a cache is for.</p>", say: "Same question, many times." },
        { v: "The app first asks the cache, a fast in-memory store such as Redis. The first time, the cache has nothing. This is a miss.", h: "A cache miss", t: "k", b: "<p>This pattern is called <b>cache-aside</b>: the app checks the cache itself, before the database.</p>", say: "Miss." },
        { v: "On a miss, the app asks the database, which takes about 40 milliseconds.", h: "Ask the database", t: "c", b: "<p>The database is the source of truth. The cache is only a copy.</p>", say: "40 milliseconds." },
        { v: "The app saves the answer in the cache with a time to live, here 300 seconds, and replies to the user.", h: "Fill the cache with a TTL", t: "k", b: "<p>The TTL (time to live) makes the copy expire by itself, so it can never be wrong for long.</p>", say: "Save it for 5 minutes." },
        { v: "The next requests find the answer in the cache in about 1 millisecond. The database is not touched at all.", h: "A cache hit", t: "k", b: "<p>A good cache answers 90% or more of reads. That is called the <b>hit rate</b>.</p>", say: "Hit, 40 times faster." },
        { v: "When the price changes, the app updates the database and deletes the cached copy. Otherwise users would see the old price until the TTL ends.", h: "Remove stale data", t: "k", b: "<p>Stale data is the most common caching bug. Delete (or update) the cache in the same code that writes the database.</p>", say: "Change data, drop the copy." },
        { v: "Cache memory is small. When it is full, the least recently used item is thrown out to make room.", h: "Eviction", t: "c", b: "<p>LRU (least recently used) is the usual rule. Our LRU cache lesson shows how it works inside.</p>", say: "Full? Drop the oldest." },
        { v: "Images, CSS and JavaScript are cached on a CDN, a network of servers near users, so a user in Pune gets files from Mumbai, not from another country.", h: "CDN: a cache near the user", t: "t", b: "<p>Browsers cache files too. Together they make pages load fast everywhere.</p>", say: "Files from nearby." },
        { v: "As a tester, change data and check the page shows the new value, and stop the cache to check the app still works, just more slowly.", h: "What to test", t: "t", b: "<p>Also check: the very first request (cold cache), what happens at TTL expiry, and that private data is never cached for the wrong user.</p>", say: "Check stale data and cache down." }
      ] }
  };
})();
