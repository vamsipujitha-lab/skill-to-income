// Our own lesson: ETL vs ELT (animated). Picture: sources on the left, a transform step and a warehouse; in ETL the
// transform sits before the warehouse, in ELT it moves inside it. Written for Skill to Income Academy.
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene;
  function B(k, x, y, t, c, w, h) { return { k: k, s: "box", x: x, y: y, w: w || 120, h: h || 46, t: t, c: "wide sm " + (c || "in") }; }
  var SRC = [B("s1", 10, 10, "App database", "in", 120), B("s2", 10, 66, "Payments API", "in", 120), B("s3", 10, 122, "Website clicks", "in", 120)];
  function pic(o) {
    var n = SRC.slice();
    if (o.tf) n.push(B("tf", o.tfx || 170, o.tfy || 66, o.tf, o.tc || "hit", 120));
    n.push(B("wh", 320, o.whh ? 10 : 66, o.wh || "Warehouse", o.wc || "in", 150, o.whh ? 40 : 46));
    if (o.raw) n.push(B("raw", 320, 66, "raw tables", "bad", 150, 40));
    if (o.cl) n.push(B("cl", 320, 126, "clean tables", "hit", 150, 40));
    if (o.bi) n.push(B("bi", 320, 186, o.bi, "hit", 150));
    var e = (o.e || []).map(function (x) { return { a: x[0], b: x[1], c: x[2] || "hot", t: x[3] }; });
    var y = o.bi ? 246 : 186;
    return S({ nodes: n, edges: e }, o.out ? H.out(o.out, { y: y, h: 34 }) : null, H.note("n", y + (o.out ? 40 : 0), o.note));
  }
  var scenes = [
    pic({ wh: "Excel by hand", wc: "bad", e: [["s1", "wh", "hot"], ["s2", "wh", "hot"], ["s3", "wh", "hot"]], note: "Copying data by hand breaks when it grows", out: "Missing rows, late reports" }),
    pic({ e: [["s1", "wh", "ok", "E"], ["s2", "wh", "ok"], ["s3", "wh", "ok"]], note: "Extract: read the data from each source" }),
    pic({ tf: "Transform", e: [["s1", "tf", "ok"], ["s2", "tf", "ok"], ["s3", "tf", "ok"], ["tf", "wh", "ok", "L"]], note: "ETL: clean it first, then load it", out: "Fix dates, drop duplicates" }),
    pic({ tf: "Transform", tc: "bad", e: [["s1", "tf", "hot"], ["tf", "wh", "hot"]], note: "ETL trouble: a new question needs data you threw away", out: "Raw data lost → extract again" }),
    pic({ whh: 130, wh: "Warehouse", raw: 1, e: [["s1", "raw", "ok", "load raw"], ["s2", "raw", "ok"], ["s3", "raw", "ok"]], note: "ELT: load the raw data first, as it is" }),
    pic({ whh: 130, wh: "Warehouse", raw: 1, cl: 1, e: [["raw", "cl", "ok", "SQL / dbt"]], note: "Then transform inside the warehouse with SQL", out: "SELECT ... FROM raw_orders" }),
    pic({ whh: 130, wh: "Warehouse", raw: 1, cl: 1, bi: "Dashboards", e: [["cl", "bi", "ok"]], note: "Analysts and dashboards read the clean tables" }),
    pic({ tf: "ETL: privacy, small data", tfx: 150, tfy: 122, tc: "in", wh: "ELT: cloud warehouse", wc: "hit", note: "ELT is usual; ETL to clean first", out: "Privacy rules? Mask data first" })
  ];
  scenes[1].line = [1]; scenes[2].line = [1, 2, 3]; scenes[4].line = [5]; scenes[5].line = [6, 7];
  return {
    id: "etl-elt", course: "de:1:0",
    topics: { de: ["ETL vs ELT"] }, scenes: scenes,
    code: ["rows = extract(\"payments_api\")            # E", "rows = clean(rows)                         # ETL: T before L", "load(\"warehouse.orders\", rows)              # L", "", "load(\"warehouse.raw_orders\", extract(...))  # ELT: L first", "-- then T inside the warehouse (SQL or dbt):", "CREATE TABLE clean_orders AS SELECT DISTINCT * FROM raw_orders WHERE amount > 0;"],
    en: { title: "ETL vs ELT: moving data into a warehouse, step by step", crumb: "Data engineering › ETL vs ELT", codeh: "ETL and ELT (Python and SQL style)",
      desc: "A free animated lesson on ETL and ELT: extract, transform and load, why most teams now load raw data first, and how to choose.",
      end: "Tools you will hear about: Airflow to schedule, dbt to transform with SQL, and warehouses such as BigQuery, Snowflake and Redshift. The idea stays the same: E, T and L, and where the T runs.",
      steps: [
        { h: "Copying by hand breaks", t: "c", v: "Data sits in many places: the app database, a payments API and website clicks. Copying it into Excel by hand gets slow and full of mistakes.", b: "<p>A data pipeline does the same job automatically, on a schedule.</p>", say: "Too slow by hand." },
        { h: "Extract", t: "k", v: "Extract means reading data from each source: a database, an API or log files.", b: "<p>Read only new or changed rows when you can; it is faster.</p>", say: "Read it." },
        { h: "ETL: transform, then load", t: "k", v: "In ETL, the data is cleaned and joined before it is loaded into the warehouse.", b: "<p>Think of it as E, T, L in a row. Where the T runs is the only difference between ETL and ELT.</p>", say: "Clean first." },
        { h: "The ETL trap", t: "c", v: "If the transform drops a column, and next month someone needs it, the raw data is gone and you must extract everything again.", b: "<p>ETL was common when warehouses were small and storage was expensive.</p>", say: "Data thrown away." },
        { h: "ELT: load raw first", t: "k", v: "In ELT, the raw data is loaded into the warehouse first, exactly as it came.", b: "<p>Cloud storage is cheap, so keeping raw data is now normal.</p>", say: "Load it as it is." },
        { h: "Transform inside the warehouse", t: "t", v: "Then SQL inside the warehouse turns raw tables into clean tables. Tools like dbt keep these SQL steps tidy and tested.", b: "<p>If a rule was wrong, fix the SQL and rebuild the clean tables; the raw data is still there.</p>", say: "SQL does the T." },
        { h: "Use the clean tables", t: "k", v: "Analysts, dashboards and machine learning read the clean tables, never the raw ones.", b: "<p>Test the data too: row counts, no duplicates, no empty ids.</p>", say: "Dashboards." },
        { h: "Which one to choose", t: "t", v: "ELT is the usual choice with cloud warehouses. ETL still makes sense when personal data must be removed before it is stored, or the target is small.", b: "<p>In interviews say: where the T runs, why, and how you test the data.</p>", say: "Know the trade." }
      ] }
  };
})();
