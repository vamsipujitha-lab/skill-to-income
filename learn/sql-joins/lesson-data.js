// Our own lesson: SQL joins (written for Skill to Income Academy). Picture: two small tables and the result of each join.
window.LESSON = (function () {
  "use strict";
  var ST = [[1, "Asha"], [2, "Ravi"], [3, "Meena"]], MK = [[1, 82], [3, 75], [4, 60]], fig;
  var R = {
    inner: [["Asha", 82], ["Meena", 75]],
    left: [["Asha", 82], ["Ravi", null], ["Meena", 75]],
    right: [["Asha", 82], ["Meena", 75], [null, 60]],
    full: [["Asha", 82], ["Ravi", null], ["Meena", 75], [null, 60]]
  };
  var pics = [
    {},
    { match: 1, line: [4] },
    { res: "inner", line: [1, 2, 3, 4] },
    { res: "left", line: [5] },
    { res: "right", line: [6] },
    { res: "full", line: [7] },
    { cross: 1 }
  ];
  var W = { en: { st: "students", mk: "marks", res: "Result", rows: "rows" }, hi: { st: "students", mk: "marks", res: "नतीजा", rows: "rows" } };
  function tbl(name, head, rows, hit, cls) {
    var e = window.DRAW.esc;
    return '<div><p class="figh">' + e(name) + '</p><table class="mini"><tr>' + head.map(function (h) { return "<th>" + e(h) + "</th>"; }).join("") + "</tr>" +
      rows.map(function (r, i) { return '<tr class="' + (hit && hit(r, i) ? "hit" : "") + '">' + r.map(function (c) { return c == null ? '<td class="nul">NULL</td>' : "<td>" + e(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table></div>";
  }
  function update(a) {
    var P = a.P, S = a.S, w = W[a.lang], m = P.match || P.res;
    var h = '<div class="tables">' + tbl(w.st, ["id", "name"], ST, m && function (r) { return r[0] !== 2 || P.res === "left" || P.res === "full"; }) +
      tbl(w.mk, ["student_id", "score"], MK, m && function (r) { return r[0] !== 4 || P.res === "right" || P.res === "full"; }) + "</div>";
    if (P.res) h += '<div class="tables">' + tbl(w.res + " · " + R[P.res].length + " " + w.rows, ["name", "score"], R[P.res]) + "</div>";
    if (P.cross) h += '<div class="kv"><span>3 × 3 = 9 rows</span></div>';
    fig.innerHTML = h + (S.say ? '<p class="say">' + S.say + "</p>" : "");
  }
  return {
    id: "sql-joins", course: "sql:1:0", topics: {sql:["INNER JOIN","LEFT and RIGHT JOIN","FULL OUTER and CROSS JOIN"],data:["JOINs"],ds:["Joins"]}, pics: pics,
    code: ["SELECT s.name, m.score", "FROM students s", "INNER JOIN marks m", "  ON s.id = m.student_id;", "-- LEFT JOIN: every student, score or NULL", "-- RIGHT JOIN: every mark, name or NULL", "-- FULL OUTER JOIN: everything from both sides"],
    en: { title: "SQL joins: matching rows from two tables", crumb: "SQL › Joins › INNER, LEFT, RIGHT and FULL JOIN", codeh: "SQL",
      desc: "A free 7-step visual lesson on SQL joins in English and Hindi: INNER, LEFT, RIGHT and FULL OUTER JOIN on two tiny tables, then practise.",
      end: "You can now pick the right join by asking: which rows must never be lost? Practise on real queries.",
      steps: [
        { h: "Data lives in separate tables", t: "c", b: "<p>A college keeps <b>students</b> in one table and <b>marks</b> in another. They are linked by a shared value: <code>students.id</code> = <code>marks.student_id</code>.</p><p>A <b>JOIN</b> puts matching rows side by side in one result.</p>", say: "Two tables, one shared column." },
        { h: "Find the matches", t: "t", b: "<p>The <code>ON</code> line says how rows match. Asha (1) and Meena (3) have marks. <b>Ravi (2)</b> has no marks yet. Mark row <b>4</b> belongs to a student who is not in the students table.</p>", say: "Highlighted rows have a partner on the other side." },
        { h: "INNER JOIN: only matches", t: "k", b: "<p><code>INNER JOIN</code> keeps only rows that have a partner on <b>both</b> sides. Ravi and the score 60 disappear.</p><p>Writing just <code>JOIN</code> means INNER JOIN.</p>", say: "2 rows: only the matches." },
        { h: "LEFT JOIN: keep every left row", t: "k", b: "<p><code>LEFT JOIN</code> keeps <b>every row of the first (left) table</b>. Where there is no partner, the right side is <b>NULL</b>.</p><p>Use it for questions like \"all students, and their marks if any\" or \"students with no marks\" (add <code>WHERE m.score IS NULL</code>).</p>", say: "Ravi stays, with NULL." },
        { h: "RIGHT JOIN: keep every right row", t: "t", b: "<p><code>RIGHT JOIN</code> is the mirror: every row of the <b>marks</b> table stays. The score 60 shows up with no name.</p><p>Most people swap the table order and write a LEFT JOIN instead, which reads more easily.</p>", say: "Score 60 stays, with NULL." },
        { h: "FULL OUTER JOIN: keep everything", t: "t", b: "<p><code>FULL OUTER JOIN</code> keeps all rows from both tables and fills the gaps with NULL.</p>", note: "MySQL has no FULL OUTER JOIN. Write a LEFT JOIN, then UNION, then a RIGHT JOIN.", say: "4 rows: everything from both sides." },
        { h: "Three common mistakes", t: "k", b: "<p><b>1. Forgetting ON</b> pairs every row with every row: 3 × 3 = 9 rows (a CROSS JOIN).</p><p><b>2.</b> In a LEFT JOIN, a <code>WHERE</code> on the right table (like <code>WHERE m.score &gt; 70</code>) throws away the NULL rows. Put that condition in <code>ON</code> if you want to keep them.</p><p><b>3.</b> If one student has 2 marks rows, the student appears twice. Check row counts after every join.</p>", say: "Always check the row count." }
      ] },
    hi: { title: "SQL joins: दो तालिकाओं की rows मिलाना", crumb: "SQL › Joins › INNER, LEFT, RIGHT and FULL JOIN", codeh: "SQL",
      end: "अब आप यह पूछकर सही join चुन सकते हैं: कौन सी rows कभी नहीं खोनी चाहिए? असली queries पर अभ्यास करें।",
      steps: [
        { h: "डेटा अलग-अलग तालिकाओं में रहता है", t: "c", b: "<p>कॉलेज <b>students</b> को एक तालिका में और <b>marks</b> को दूसरी में रखता है। दोनों एक साझा मान से जुड़ी हैं: <code>students.id</code> = <code>marks.student_id</code>।</p><p><b>JOIN</b> मिलती-जुलती rows को एक नतीजे में साथ-साथ रखता है।</p>", say: "दो तालिकाएँ, एक साझा column।" },
        { h: "मिलान ढूँढें", t: "t", b: "<p><code>ON</code> वाली लाइन बताती है कि rows कैसे मिलती हैं। Asha (1) और Meena (3) के marks हैं। <b>Ravi (2)</b> के अभी marks नहीं हैं। Marks की row <b>4</b> ऐसे student की है जो students तालिका में नहीं है।</p>", say: "हाइलाइट वाली rows का दूसरी तरफ़ साथी है।" },
        { h: "INNER JOIN: सिर्फ़ मिलान", t: "k", b: "<p><code>INNER JOIN</code> सिर्फ़ वे rows रखता है जिनका <b>दोनों</b> तरफ़ साथी हो। Ravi और 60 गायब हो जाते हैं।</p><p>सिर्फ़ <code>JOIN</code> लिखने का मतलब INNER JOIN है।</p>", say: "2 rows: सिर्फ़ मिलान।" },
        { h: "LEFT JOIN: बाईं तालिका की हर row", t: "k", b: "<p><code>LEFT JOIN</code> <b>पहली (बाईं) तालिका की हर row</b> रखता है। जहाँ साथी नहीं, वहाँ दाईं तरफ़ <b>NULL</b> आता है।</p><p>\"सारे students, और marks हों तो वो भी\" या \"जिन students के marks नहीं हैं\" (<code>WHERE m.score IS NULL</code> जोड़ें) जैसे सवालों में इसे लें।</p>", say: "Ravi रहता है, NULL के साथ।" },
        { h: "RIGHT JOIN: दाईं तालिका की हर row", t: "t", b: "<p><code>RIGHT JOIN</code> उल्टा है: <b>marks</b> तालिका की हर row रहती है। 60 बिना नाम के दिखता है।</p><p>ज़्यादातर लोग तालिकाओं का क्रम बदलकर LEFT JOIN लिखते हैं, जो पढ़ने में आसान है।</p>", say: "60 रहता है, NULL के साथ।" },
        { h: "FULL OUTER JOIN: सब कुछ रखें", t: "t", b: "<p><code>FULL OUTER JOIN</code> दोनों तालिकाओं की सारी rows रखता है और खाली जगह NULL से भरता है।</p>", note: "MySQL में FULL OUTER JOIN नहीं है। LEFT JOIN, फिर UNION, फिर RIGHT JOIN लिखें।", say: "4 rows: दोनों तरफ़ का सब कुछ।" },
        { h: "तीन आम गलतियाँ", t: "k", b: "<p><b>1. ON भूलना</b> हर row को हर row से जोड़ देता है: 3 × 3 = 9 rows (CROSS JOIN)।</p><p><b>2.</b> LEFT JOIN में दाईं तालिका पर <code>WHERE</code> (जैसे <code>WHERE m.score &gt; 70</code>) NULL वाली rows हटा देता है। उन्हें रखना है तो शर्त <code>ON</code> में लिखें।</p><p><b>3.</b> किसी student की marks में 2 rows हों तो वह दो बार दिखेगा। हर join के बाद rows की गिनती जाँचें।</p>", say: "Rows की गिनती हमेशा जाँचें।" }
      ] },
    mount: function (el) { fig = el; },
    update: update
  };
})();
