// Our own lesson: stack (written for Skill to Income Academy). Picture: a pile where only the top can be added or taken.
window.LESSON = (function () {
  "use strict";
  var IN = ["{", "[", "(", ")", "]", "}"], fig;
  var pics = [
    { st: [] },
    { st: ["5", "8", "2"], op: "push(5) · push(8) · push(2)" },
    { st: ["5", "8"], op: "pop() → 2" },
    { st: ["page 1", "page 2", "page 3"], op: "Back ← page 3" },
    { st: ["{", "[", "("], i: 2, line: [3, 4] },
    { st: ["{", "["], i: 3, ok: 1, line: [5, 6, 7] },
    { st: [], i: 6, ok: 1, line: [8] },
    { st: ["("], bad: "( ]", line: [6] }
  ];
  var W = { en: { pile: "Stack (top is at the top)", inp: "Brackets to check", empty: "empty", valid: "Valid", top: "top" },
            hi: { pile: "Stack (ऊपर वाला ही top है)", inp: "जाँचने वाले ब्रैकेट", empty: "खाली", valid: "सही", top: "top" } };
  function update(a) {
    var P = a.P, S = a.S, w = W[a.lang], D = window.DRAW, h = "";
    if (P.i != null) {
      var c = {}; IN.forEach(function (_, j) { c[j] = j < P.i ? "out" : j === P.i ? "cur" : ""; }); if (P.i === 6) c = {};
      h += '<p class="figh">' + w.inp + "</p>" + D.cells(IN, c, P.i < 6 ? D.ptrs([[P.i, "▲"]]) : {}, false);
    }
    if (P.bad) h += '<p class="figh">' + w.inp + "</p>" + D.cells(["(", "]"], { 1: "bad cur" }, {}, false);
    h += '<p class="figh">' + w.pile + "</p><div class=\"stack\">" + (P.st.length ? P.st.map(function (x, j) { return "<b" + (j === P.st.length - 1 ? ' class="tp"' : "") + ">" + D.esc(x) + "</b>"; }).join("") : '<b style="opacity:.5">' + w.empty + "</b>") + "</div>";
    if (P.op) h += '<div class="kv"><span>' + D.esc(P.op) + "</span></div>";
    fig.innerHTML = h + (S.say ? '<p class="say">' + S.say + "</p>" : "");
  }
  return {
    id: "stack", course: "dsa:2:1", topics: {dsa:["Stacks"],c:["Stacks and queues"],cpp:["stack, queue, priority_queue","Linked lists, stacks, queues"],java:["Linked lists, stacks, queues"]}, pics: pics,
    code: ["valid(s):", "  stack = []", "  for ch in s:", "    if ch is an opening bracket: push(ch)", "    else:", "      if stack is empty or top does not match ch: return false", "      pop()", "  return stack is empty"],
    en: { title: "Stack: last in, first out", crumb: "Data Structures & Algorithms › Linked lists, stacks and queues › Stacks", codeh: "Pseudocode",
      desc: "A free 8-step visual lesson on stacks in English and Hindi: push, pop, the Back button and the valid brackets question, then practise.",
      end: "You can now spot stack questions: anything where the latest open thing must close first. Practise them now.",
      steps: [
        { h: "A pile of plates", t: "c", b: "<p>In a pile of plates you put a new plate on <b>top</b> and you take a plate from the <b>top</b>. You never pull one from the middle.</p><p>A <b>stack</b> works the same way: the last thing in is the first thing out (LIFO).</p>", say: "Only the top can be touched." },
        { h: "push: add to the top", t: "t", b: "<p><code>push(5)</code>, <code>push(8)</code>, <code>push(2)</code> put three numbers on the stack. <b>2</b> went in last, so it is on top.</p><p>Each push is <b>O(1)</b>: one step, however tall the stack is.</p>", say: "Top = 2." },
        { h: "pop: take from the top", t: "t", b: "<p><code>pop()</code> removes and gives back the top: <b>2</b>. Now 8 is on top. <code>peek()</code> (or <code>top()</code>) only looks at the top without removing it.</p>", note: "pop on an empty stack is an error. Always check that it is not empty first." },
        { h: "You use stacks every day", t: "c", b: "<p>The <b>Back button</b>: every page you open is pushed; Back pops the latest one. <b>Undo</b> in an editor works the same way.</p><p>Your program uses one too: each function call is pushed on the <b>call stack</b> and popped when it returns. Too deep recursion gives \"stack overflow\".</p>", say: "Back takes you to the latest page first." },
        { h: "Interview classic: valid brackets", t: "t", b: "<p>Is <code>{[()]}</code> correctly closed? Read one character at a time.</p><p>Opening brackets <b>{ [ (</b> are pushed. After three characters the stack holds them, with <b>(</b> on top.</p>", say: "Opening bracket → push." },
        { h: "A closing bracket must match the top", t: "k", b: "<p>Next is <b>)</b>. The top is <b>(</b>: they match, so pop. The same happens for <b>]</b> and then <b>}</b>.</p><p>The most recent opening bracket must close first, which is exactly what a stack gives.</p>", say: "( matches ), so pop." },
        { h: "Empty at the end means valid", t: "k", b: "<p>All characters are read and the stack is empty: <b>valid</b>. One pass over the string, so <b>O(n)</b>.</p>", say: "Stack empty → valid." },
        { h: "When the answer is \"not valid\"", t: "k", b: "<p><b>1.</b> A closing bracket does not match the top, like <code>( ]</code>.</p><p><b>2.</b> A closing bracket comes when the stack is empty, like <code>)(</code>.</p><p><b>3.</b> The stack is not empty at the end, like <code>((</code>.</p>", note: "Same pattern: next greater element, daily temperatures, evaluating 3 4 + 2 *. Look for the Monotonic stack topic next.", say: "] does not match ( → not valid." }
      ] },
    hi: { title: "Stack: आख़िर में आया, पहले गया", crumb: "Data Structures & Algorithms › Linked lists, stacks and queues › Stacks", codeh: "स्यूडोकोड",
      end: "अब आप stack वाले सवाल पहचान सकते हैं: जहाँ सबसे नई खुली चीज़ पहले बंद होनी चाहिए। अभी अभ्यास करें।",
      steps: [
        { h: "प्लेटों का ढेर", t: "c", b: "<p>प्लेटों के ढेर में नई प्लेट <b>ऊपर</b> रखते हैं और प्लेट <b>ऊपर</b> से ही उठाते हैं। बीच से कभी नहीं खींचते।</p><p><b>Stack</b> भी ऐसे ही चलता है: जो आख़िर में आया, वह पहले निकलेगा (LIFO)।</p>", say: "सिर्फ़ ऊपर वाले को छू सकते हैं।" },
        { h: "push: ऊपर जोड़ें", t: "t", b: "<p><code>push(5)</code>, <code>push(8)</code>, <code>push(2)</code> तीन संख्याएँ stack पर रखते हैं। <b>2</b> आख़िर में गया, इसलिए वह ऊपर है।</p><p>हर push <b>O(1)</b> है: stack कितना भी ऊँचा हो, एक कदम।</p>", say: "Top = 2।" },
        { h: "pop: ऊपर से निकालें", t: "t", b: "<p><code>pop()</code> ऊपर वाले को हटाकर लौटाता है: <b>2</b>। अब 8 ऊपर है। <code>peek()</code> (या <code>top()</code>) सिर्फ़ ऊपर वाले को देखता है, हटाता नहीं।</p>", note: "खाली stack पर pop गलती है। पहले हमेशा जाँचें कि वह खाली नहीं है।" },
        { h: "Stack आप रोज़ इस्तेमाल करते हैं", t: "c", b: "<p><b>Back बटन</b>: हर खोला गया पेज push होता है; Back सबसे नए को pop करता है। एडिटर में <b>Undo</b> भी ऐसे ही चलता है।</p><p>आपका प्रोग्राम भी एक stack रखता है: हर function call <b>call stack</b> पर push होती है और लौटने पर pop। बहुत गहरी recursion से \"stack overflow\" आता है।</p>", say: "Back पहले सबसे नए पेज पर ले जाता है।" },
        { h: "इंटरव्यू का पुराना सवाल: सही ब्रैकेट", t: "t", b: "<p>क्या <code>{[()]}</code> सही से बंद है? एक-एक अक्षर पढ़ें।</p><p>खुलने वाले ब्रैकेट <b>{ [ (</b> push होते हैं। तीन अक्षर के बाद stack में ये तीनों हैं, ऊपर <b>(</b> है।</p>", say: "खुलने वाला ब्रैकेट → push।" },
        { h: "बंद होने वाला ब्रैकेट top से मिलना चाहिए", t: "k", b: "<p>अगला <b>)</b> है। ऊपर <b>(</b> है: दोनों मिलते हैं, इसलिए pop। यही <b>]</b> और फिर <b>}</b> के साथ होता है।</p><p>सबसे नया खुला ब्रैकेट पहले बंद होना चाहिए, और stack ठीक यही देता है।</p>", say: "( और ) मिलते हैं, इसलिए pop।" },
        { h: "आख़िर में खाली = सही", t: "k", b: "<p>सारे अक्षर पढ़ लिए और stack खाली है: <b>सही</b>। स्ट्रिंग पर एक ही बार चले, इसलिए <b>O(n)</b>।</p>", say: "Stack खाली → सही।" },
        { h: "जवाब \"सही नहीं\" कब होगा", t: "k", b: "<p><b>1.</b> बंद होने वाला ब्रैकेट top से नहीं मिलता, जैसे <code>( ]</code>।</p><p><b>2.</b> बंद होने वाला ब्रैकेट तब आए जब stack खाली हो, जैसे <code>)(</code>।</p><p><b>3.</b> आख़िर में stack खाली न हो, जैसे <code>((</code>।</p>", note: "यही पैटर्न: next greater element, daily temperatures, 3 4 + 2 * का हिसाब। आगे Monotonic stack टॉपिक देखें।", say: "] और ( नहीं मिलते → सही नहीं।" }
      ] },
    mount: function (el) { fig = el; },
    update: update
  };
})();
