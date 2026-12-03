// Our own Big-O lesson (written for Skill to Income Academy, not copied). Picture: four small programs counting their steps as n grows.
window.LESSON = (function () {
  "use strict";
  var F = [function () { return 1; }, function (n) { return Math.max(1, Math.ceil(Math.log2(n))); }, function (n) { return n; }, function (n) { return n * n; }];
  var COL = ["--c1", "--c2", "--c3", "--c4"], TAG = ["O(1)", "O(log n)", "O(n)", "O(n²)"], MAX = 32, n = 2, fig, A;
  var W = {
    en: { nlab: "Items", names: ["Pick the first", "Guess the half", "Add them all", "Compare every pair"], steps: "steps" },
    hi: { nlab: "आइटम", names: ["पहला आइटम लें", "आधा-आधा खोजें", "सब जोड़ें", "हर जोड़ी मिलाएँ"], steps: "कदम" }
  };
  function lanes() {
    var w = W[A.lang], on = A.S.on;
    fig.querySelector("#nlab").textContent = w.nlab;
    fig.querySelector("#nval").textContent = "n = " + n; fig.querySelector("#n").value = n;
    fig.querySelector("#lanes").innerHTML = F.map(function (f, i) {
      var c = f(n), show = Math.min(c, 48);
      return '<div class="lane ' + (on === undefined ? "" : on === i ? "on" : "dim") + '" style="--lc:var(' + COL[i] + ')"><div class="lab">' + TAG[i] + "<small>" + w.names[i] +
        '</small></div><div class="tiles" aria-hidden="true">' + new Array(show + 1).join("<i></i>") + (c > show ? '<span class="more">+' + (c - show) + "</span>" : "") +
        '</div><div class="cnt" aria-label="' + c + " " + w.steps + '">' + c + "</div></div>";
    }).join("");
    chart();
  }
  function chart() {
    var el = fig.querySelector("#chart"), Wd = el.clientWidth || 600, H = el.clientHeight || 180, m = { l: 36, r: 76, t: 10, b: 24 }, ymax = MAX * MAX, on = A.S.on;
    function x(v) { return m.l + (v - 1) / (MAX - 1) * (Wd - m.l - m.r); }
    function y(v) { return H - m.b - Math.min(v, ymax) / ymax * (H - m.t - m.b); }
    var s = '<line x1="' + m.l + '" y1="' + (H - m.b) + '" x2="' + (Wd - m.r) + '" y2="' + (H - m.b) + '" stroke="var(--line)"/><line x1="' + m.l + '" y1="' + m.t + '" x2="' + m.l + '" y2="' + (H - m.b) + '" stroke="var(--line)"/>';
    F.forEach(function (f, i) {
      var pts = []; for (var v = 1; v <= MAX; v++) pts.push(x(v).toFixed(1) + "," + y(f(v)).toFixed(1));
      s += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="var(' + COL[i] + ')" stroke-width="' + (on === i ? 4 : 2.5) + '" opacity="' + (on === undefined || on === i ? 1 : 0.25) + '"/>';
    });
    // labels at the right end, pushed apart so they never overlap
    var lab = F.map(function (f, i) { return { i: i, y: Math.max(m.t + 10, y(f(MAX))) + 4 }; }).sort(function (a, b) { return b.y - a.y; });
    for (var j = 1; j < lab.length; j++) if (lab[j - 1].y - lab[j].y < 15) lab[j].y = lab[j - 1].y - 15;
    lab.forEach(function (l) { s += '<text x="' + (Wd - m.r + 6) + '" y="' + l.y + '" fill="var(' + COL[l.i] + ')" font-size="13" opacity="' + (on === undefined || on === l.i ? 1 : 0.3) + '" font-family="JetBrains Mono,monospace">' + TAG[l.i] + "</text>"; });
    s += '<line x1="' + x(n) + '" y1="' + m.t + '" x2="' + x(n) + '" y2="' + (H - m.b) + '" stroke="var(--gold)" stroke-width="2" stroke-dasharray="4 4"/><text x="' + x(n) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="12" fill="var(--soft)">n=' + n + "</text>";
    el.innerHTML = '<svg viewBox="0 0 ' + Wd + " " + H + '" aria-hidden="true">' + s + "</svg>";
  }
  return {
    id: "big-o", course: "dsa:0:0", topics: {dsa:["Time complexity and Big-O"],c:["Big-O notation"],cpp:["Complexity analysis"],java:["Big-O"]},
    code: ["first(a):", "  return a[0]", "", "search(a, x):", "  look at the middle, keep one half, repeat", "", "total(a):", "  for each item in a:", "    add it to the sum", "", "any_pair(a):", "  for each item in a:", "    for each other item in a:", "      compare the two"],
    en: { title: "Big-O: how work grows", crumb: "Data Structures & Algorithms › Basics › Time complexity and Big-O", codeh: "Pseudocode",
      desc: "A free 7-step visual lesson on Big-O (time complexity) in English and Hindi: count steps, see O(1), O(log n), O(n) and O(n²) grow, then practise.",
      end: "You finished the lesson. Now practise the same idea on real questions.",
      steps: [
        {h:"Count the steps, not the seconds",t:"c",n:2,b:"<p>A program's speed in seconds depends on the computer. So we count <b>steps</b> instead, and ask: how does the number of steps change when the input size <b>n</b> grows?</p><p>Here are four small programs, each working on <b>2 items</b>. Every square is one step. Right now they all look cheap.</p>",note:"Small inputs hide the difference. Watch what happens as n grows."},
         {h:"Make the input twice as big",t:"t",n:4,b:"<p>Now <b>n = 4</b>. Look at each lane. One did not change at all, one grew by a single step, one doubled, and one became <b>four times</b> bigger.</p>",note:"Drag the slider yourself and watch the counts."},
         {h:"Double it again",t:"t",n:8,b:"<p>At <b>n = 8</b> the bottom lane needs 64 steps while the top lane still needs 1. The gap is no longer small.</p><p>Big-O is the name for this <b>pattern of growth</b>, not for an exact count.</p>"},
         {h:"O(1): always the same",t:"k",n:8,on:0,line:[1,2],b:"<p>Returning the first item takes <b>one step</b> whether the list has 2 items or 2 million. That is <b>constant time</b>, written <b>O(1)</b>.</p><p>Examples: reading <code>a[i]</code>, pushing onto a stack, looking up a key in a hash map (on average).</p>"},
         {h:"O(log n): halve every time",t:"k",n:16,on:1,line:[4,5],b:"<p>Binary search looks at the middle and throws away half. 16 items need about <b>4</b> steps, 1,000 need about <b>10</b>, a million need about <b>20</b>.</p><p>Doubling n adds just <b>one</b> step. That is <b>logarithmic time</b>, <b>O(log n)</b>.</p>"},
         {h:"O(n): one look at each item",t:"k",n:16,on:2,line:[7,8,9],b:"<p>Adding every number visits each item once, so the steps grow <b>in step with n</b>. Twice the data, twice the work: <b>linear time</b>, <b>O(n)</b>.</p><p>Most single loops over an array are O(n).</p>"},
         {h:"O(n²): every pair",t:"k",n:16,on:3,line:[11,12,13,14],b:"<p>Comparing every item with every other item puts one loop inside another: n × n steps. Twice the data means <b>four times</b> the work. That is <b>quadratic time</b>, <b>O(n²)</b>.</p><p>When an interviewer asks you to improve a solution, they usually want to turn an O(n²) into O(n log n) or O(n).</p>",note:"Rule of thumb: about 10⁸ simple steps run in one second. With n = 10⁵, O(n²) is 10¹⁰ steps, far too slow."}
      ] },
    hi: { title: "Big-O: काम कैसे बढ़ता है", crumb: "Data Structures & Algorithms › Basics › Time complexity and Big-O", codeh: "स्यूडोकोड",
      end: "पाठ पूरा हुआ। अब यही बात असली सवालों पर अभ्यास करें।",
      steps: [
        {h:"सेकंड नहीं, कदम गिनें",t:"c",n:2,b:"<p>प्रोग्राम कितने सेकंड लेता है, यह कंप्यूटर पर निर्भर करता है। इसलिए हम <b>कदम (steps)</b> गिनते हैं और पूछते हैं: इनपुट का आकार <b>n</b> बढ़ने पर कदम कैसे बढ़ते हैं?</p><p>यहाँ चार छोटे प्रोग्राम हैं, हर एक <b>2 आइटम</b> पर काम कर रहा है। हर चौकोर एक कदम है। अभी सब सस्ते लगते हैं।</p>",note:"छोटे इनपुट पर फ़र्क नहीं दिखता। n बढ़ाकर देखें।"},
         {h:"इनपुट दोगुना करें",t:"t",n:4,b:"<p>अब <b>n = 4</b>। हर लाइन देखें: एक बिल्कुल नहीं बदली, एक में सिर्फ़ एक कदम बढ़ा, एक दोगुनी हुई और एक <b>चार गुना</b> हो गई।</p>",note:"स्लाइडर खुद खिसकाकर गिनती देखें।"},
         {h:"फिर से दोगुना करें",t:"t",n:8,b:"<p><b>n = 8</b> पर नीचे वाली लाइन को 64 कदम चाहिए, जबकि ऊपर वाली को अब भी 1।</p><p>Big-O इसी <b>बढ़ने के पैटर्न</b> का नाम है, सही गिनती का नहीं।</p>"},
         {h:"O(1): हमेशा उतना ही",t:"k",n:8,on:0,line:[1,2],b:"<p>पहला आइटम लौटाने में <b>एक कदम</b> लगता है, चाहे सूची में 2 आइटम हों या 20 लाख। इसे <b>स्थिर समय</b>, <b>O(1)</b> कहते हैं।</p><p>उदाहरण: <code>a[i]</code> पढ़ना, स्टैक पर push करना, हैश मैप में key ढूँढना (औसतन)।</p>"},
         {h:"O(log n): हर बार आधा",t:"k",n:16,on:1,line:[4,5],b:"<p>बाइनरी सर्च बीच वाला आइटम देखकर आधा हिस्सा छोड़ देता है। 16 आइटम पर लगभग <b>4</b> कदम, 1,000 पर लगभग <b>10</b>, 10 लाख पर लगभग <b>20</b>।</p><p>n दोगुना करने पर सिर्फ़ <b>एक</b> कदम बढ़ता है: <b>O(log n)</b>।</p>"},
         {h:"O(n): हर आइटम को एक बार",t:"k",n:16,on:2,line:[7,8,9],b:"<p>सारी संख्याएँ जोड़ने में हर आइटम एक बार देखा जाता है, इसलिए कदम <b>n के साथ</b> बढ़ते हैं। दोगुना डेटा, दोगुना काम: <b>O(n)</b>।</p><p>ऐरे पर ज़्यादातर एक लूप O(n) होता है।</p>"},
         {h:"O(n²): हर जोड़ी",t:"k",n:16,on:3,line:[11,12,13,14],b:"<p>हर आइटम को हर दूसरे आइटम से मिलाने के लिए एक लूप के अंदर दूसरा लूप चाहिए: n × n कदम। दोगुना डेटा यानी <b>चार गुना</b> काम: <b>O(n²)</b>।</p><p>इंटरव्यू में जब हल को बेहतर करने को कहा जाता है, तो अक्सर O(n²) को O(n log n) या O(n) बनाना होता है।</p>",note:"याद रखें: एक सेकंड में लगभग 10⁸ आसान कदम चलते हैं। n = 10⁵ पर O(n²) यानी 10¹⁰ कदम, बहुत धीमा।"}
      ] },
    mount: function (el, api) {
      fig = el; A = api;
      el.innerHTML = '<div class="nrow"><span id="nlab">Items</span> <b id="nval">n = 2</b><input type="range" id="n" min="1" max="' + MAX + '" value="2" aria-label="n"></div><div class="lanes" id="lanes"></div><div class="chart" id="chart"></div>';
      el.querySelector("#n").addEventListener("input", function (e) { n = +e.target.value; lanes(); });
      if (typeof ResizeObserver === "function") new ResizeObserver(chart).observe(el.querySelector("#chart"));
    },
    onStep: function (api) { n = api.S.n || n; },
    update: function () { lanes(); }
  };
})();
