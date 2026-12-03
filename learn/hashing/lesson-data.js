// Our own lesson: hashing with maps and sets (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function buckets(items, o) { o = o || {}; var parts = [H.row(["", "", "", "", ""], { kp: "b", y: 150, w: 70, gap: 10, cls: { 0: "ghost", 1: "ghost", 2: "ghost", 3: "ghost", 4: "ghost" }, title: "5 buckets" })];
    var used = {}; items.forEach(function (it) { var b = it[1], n = used[b] = (used[b] || 0) + 1; parts.push(H.box("i:" + it[0], H.cellX(b, { x: H.cx(5, 70, 10), w: 70, gap: 10 }) + 4, 150 + (n - 1) * 46 + 4, it[0], { w: 62, h: 40, c: "wide " + (it[2] || "") })); });
    if (o.key) parts.push(H.box("key", 190, 30, o.key, { w: 100, h: 40, c: "wide cur in" }));
    if (o.hash) parts.push(H.note("h", 80, o.hash));
    if (o.note) parts.push(H.note("n", o.ny || 300, o.note));
    return S.apply(null, parts); }
  var scenes = [
    buckets([], { key: "\"mango\"", hash: "Goal: find a key without checking every item", ny: 260 }),
    buckets([], { key: "\"mango\"", hash: "hash(\"mango\") = 3", ny: 260, note: "A hash function turns a key into a bucket number" }),
    buckets([["mango", 3, "hit"]], { hash: "Store \"mango\" in bucket 3", ny: 260 }),
    buckets([["mango", 3], ["apple", 0], ["kiwi", 1], ["fig", 4, "hit"]], { hash: "Each key goes straight to its bucket", ny: 260 }),
    buckets([["mango", 3], ["apple", 0], ["kiwi", 1], ["fig", 4], ["plum", 3, "bad"]], { hash: "hash(\"plum\") = 3 too: a collision", ny: 300, note: "Both live in bucket 3 (a short list)" }),
    buckets([["mango", 3, "hit cur"], ["apple", 0], ["kiwi", 1], ["fig", 4], ["plum", 3]], { key: "\"mango\"?", hash: "Look up: hash → bucket 3 → found", ny: 300, note: "O(1) on average" }),
    S(H.text("t1", 30, 30, "Set: is x present?   x in seen   → O(1)", "an-title", 440), H.text("t2", 30, 64, "Map: key → value    count[x] += 1 → O(1)", "an-title", 440), H.text("t3", 30, 98, "Two Sum: is (target − x) already in the map?", "an-title", 440), H.text("t4", 30, 132, "No order kept; worst case O(n) if all collide", "an-title", 440))
  ];
  scenes[1].line = [2]; scenes[2].line = [2]; scenes[5].line = [3]; scenes[6].line = [5, 6, 7, 8, 9];
  return {
    id: "hashing", course: "dsa:1:0", topics: { dsa: ["Hashing with maps and sets"], c: ["Hash tables"] }, scenes: scenes,
    vintro: "Hash maps and sets, in one minute. Find anything in about one step.",
    code: ["count = {}                     # a hash map", "count[\"mango\"] = 5            # store: O(1) on average", "print(count[\"mango\"])         # look up: O(1) on average", "", "two_sum(a, target):", "  seen = {}                    # value → index", "  for i, x in enumerate(a):", "    if target - x in seen: return (seen[target - x], i)", "    seen[x] = i"],
    en: { title: "Hashing: maps and sets in O(1)", crumb: "Data Structures & Algorithms › Arrays and strings › Hashing with maps and sets", codeh: "Pseudocode",
      desc: "A free animated lesson on hashing: how a hash function picks a bucket, what a collision is, and why lookups are O(1) on average.",
      end: "Hash maps turn many O(n²) answers into O(n). Reach for one whenever you need \"have I seen this before?\".",
      steps: [
        { v: "Searching a list checks item after item. A hash table finds a key in about one step.", h: "Finding without searching", t: "c", b: "<p>To find \"mango\" in a list you check one item after another: O(n). A <b>hash table</b> jumps straight to the right place.</p>", say: "Goal: find a key in one step." },
        { v: "A hash function turns the key into a bucket number. Mango goes to bucket three. The same key always gives the same number.", h: "The hash function", t: "k", b: "<p>A <b>hash function</b> turns any key into a number, then <code>% buckets</code> picks a bucket. The same key always gives the same bucket.</p>", say: "hash(\"mango\") → 3." },
        { v: "Store mango in bucket three.", h: "Store the key", t: "t", b: "<p>The key (and its value, in a map) is stored in that bucket.</p>", say: "Stored in bucket 3." },
        { v: "Every key goes straight to its own bucket. No searching needed.", h: "Every key has a bucket", t: "t", b: "<p>apple, kiwi and fig each go to their own buckets. Adding is O(1) on average.</p>", say: "Straight to the bucket." },
        { v: "Sometimes two keys land in the same bucket. That is a collision. The bucket simply holds a short list.", h: "Collisions", t: "t", b: "<p>\"plum\" also hashes to 3: a <b>collision</b>. The bucket keeps a short list (chaining). When the table gets too full, it grows and re-hashes everything, like a dynamic array.</p>", say: "Two keys, one bucket." },
        { v: "To look up mango, hash it, go to bucket three, and check the few items there. O of one on average.", h: "Look up", t: "k", b: "<p>Hash the key, go to the bucket, check its few items. <b>O(1) on average</b>. If a bad hash put everything in one bucket, it would be O(n).</p>", say: "Found in O(1)." },
        { v: "A set answers: have I seen this? A map stores a value for each key. Two Sum asks: is target minus x already in the map?", h: "Sets, maps and Two Sum", t: "k", b: "<p><b>Set</b>: is x present? <b>Map</b>: key → value (counts, indexes). <b>Two Sum</b>: for each x, check if <code>target − x</code> is already in the map: one pass, O(n).</p>", note: "Python: set and dict. Java: HashSet and HashMap. C++: unordered_set and unordered_map.", say: "Seen before? → hash set." }
      ] }
  };
})();
