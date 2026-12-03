// Our own lesson: sliding window (written for Skill to Income Academy). Picture: a window of 3 boxes slides right; one number joins, one leaves.
window.LESSON = (function () {
  "use strict";
  var A = [2, 1, 5, 1, 3, 2, 6, 1], K = 3, STR = ["a", "b", "c", "a", "b", "c", "b", "b"], fig;
  var pics = [
    { s: 0, adds: 18 },
    { s: 0, sum: 8, best: 8, line: [2, 3] },
    { s: 1, sum: 7, best: 8, add: 3, rem: 0, line: [4, 5, 6] },
    { s: 2, sum: 9, best: 9, add: 4, rem: 1, line: [5, 6] },
    { s: 4, sum: 11, best: 11, add: 6, rem: 3, line: [5, 6] },
    { s: 5, sum: 9, best: 11, add: 7, rem: 4, line: [7] },
    { str: 1, l: 1, r: 3 }
  ];
  var W = { en: { arr: "Best sum of 3 neighbours in a row", win: "window", sum: "window sum", best: "best", adds: "Additions the slow way", fast: "Additions with the window", str: "Longest part with no repeated letter" },
            hi: { arr: "लगातार 3 संख्याओं का सबसे बड़ा योग", win: "खिड़की", sum: "खिड़की का योग", best: "सबसे अच्छा", adds: "धीमे तरीके में जोड़", fast: "खिड़की से जोड़", str: "बिना दोहराए अक्षर का सबसे लंबा हिस्सा" } };
  function update(a) {
    var P = a.P, S = a.S, w = W[a.lang], D = window.DRAW, h;
    if (P.str) {
      var c = D.range(STR.length, P.l, P.r, {}); c[0] = "out"; c[P.r] += " hit"; c[0] += " bad";
      h = '<p class="figh">' + w.str + "</p>" + D.cells(STR, c, D.ptrs([[P.l, "left"], [P.r, "right"]])) + '<div class="kv"><span>"bca" → 3</span></div>';
    } else {
      var ex = {}; if (P.add != null) ex[P.add] = "hit"; if (P.rem != null) ex[P.rem] = "bad";
      var c2 = D.range(A.length, P.s, P.s + K - 1, ex); for (var i = P.s; i < P.s + K; i++) c2[i] = (c2[i] || "").replace("in", "win");
      if (P.rem != null) c2[P.rem] = "bad";
      h = '<p class="figh">' + w.arr + " (k = 3)</p>" + D.cells(A, c2, D.ptrs([[P.s, "▶"]])) +
        (P.sum != null ? '<div class="kv"><span>' + w.sum + " = " + P.sum + "</span><span>" + w.best + " = " + P.best + "</span></div>" : "") +
        (P.adds ? '<div class="kv"><span>' + w.adds + ": 6 × 3 = 18</span><span>" + w.fast + ": 3 + 2 × 5 = 13</span></div>" : "");
    }
    fig.innerHTML = h + (S.say ? '<p class="say">' + S.say + "</p>" : "");
  }
  return {
    id: "sliding-window", course: "dsa:1:0", topics: {dsa:["Sliding window"]}, pics: pics,
    code: ["max_sum(a, k):", "  s = a[0] + a[1] + ... + a[k-1]", "  best = s", "  for r from k to len(a) - 1:", "    s = s + a[r] - a[r - k]", "    best = max(best, s)", "  return best"],
    en: { title: "Sliding window: reuse the last answer", crumb: "Data Structures & Algorithms › Arrays and strings › Sliding window", codeh: "Pseudocode",
      desc: "A free 7-step visual lesson on the sliding window pattern in English and Hindi: one number joins, one leaves, and the work drops to O(n).",
      end: "You can now solve \"best group of k in a row\" in one pass. Practise it on real questions.",
      steps: [
        { h: "Groups of neighbours", t: "c", b: "<p>Question: which <b>3 numbers in a row</b> have the biggest sum? Sales on 3 days in a row, marks in 3 tests, and so on.</p><p>The slow way adds 3 numbers for every group: 6 groups × 3 = 18 additions. For groups of 1,000 in a list of a million, that is about a billion.</p>", say: "Neighbouring groups share most of their numbers. Reuse them." },
        { h: "Build the first window", t: "t", b: "<p>Add the first 3 numbers: 2 + 1 + 5 = <b>8</b>. That is our window sum and our best so far.</p>", say: "Window 0..2 → sum 8." },
        { h: "Slide: one in, one out", t: "k", b: "<p>Move the window one step right. Instead of adding 3 numbers again, <b>add the new one</b> (1, green) and <b>remove the one that left</b> (2, red): 8 + 1 − 2 = <b>7</b>.</p><p>That is always <b>2 operations</b>, whatever the window size.</p>", say: "8 + 1 − 2 = 7. Best stays 8." },
        { h: "Keep sliding", t: "t", b: "<p>Next: 7 + 3 − 1 = <b>9</b>. That beats 8, so the new best is 9.</p><p>Notice we never add the middle numbers again: they are already inside the sum.</p>", say: "9 is the new best." },
        { h: "Best window found", t: "t", b: "<p>Two slides later: window 4..6 holds 3 + 2 + 6 = <b>11</b>. New best: 11.</p>", say: "Window 4..6 → 11." },
        { h: "Why it is O(n)", t: "k", b: "<p>The last slide gives 9, so the answer is <b>11</b>. Every number joined the window once and left once, so the work grows with n, not with n × k.</p>", note: "Fixed window: the size never changes (this lesson). Next step: the window can also grow and shrink." },
        { h: "A window that grows and shrinks", t: "k", b: "<p>Question: the longest part of \"abcabcbb\" with no repeated letter.</p><p>Move <b>right</b> forward and add letters. When the new letter (green) is already inside, move <b>left</b> forward until the old copy (red) is out. Remember the longest size you saw: <b>3</b>.</p>", say: "Grow on the right, shrink on the left." }
      ] },
    hi: { title: "Sliding window: पिछला जवाब दोबारा इस्तेमाल करें", crumb: "Data Structures & Algorithms › Arrays and strings › Sliding window", codeh: "स्यूडोकोड",
      end: "अब आप \"लगातार k का सबसे अच्छा समूह\" एक ही बार में हल कर सकते हैं। असली सवालों पर अभ्यास करें।",
      steps: [
        { h: "पास-पास की संख्याओं के समूह", t: "c", b: "<p>सवाल: <b>लगातार 3 संख्याओं</b> में किसका योग सबसे बड़ा है? जैसे लगातार 3 दिन की बिक्री या 3 टेस्ट के अंक।</p><p>धीमा तरीका हर समूह के लिए 3 संख्याएँ जोड़ता है: 6 समूह × 3 = 18 जोड़। 10 लाख की सूची में 1,000 के समूह हों तो करीब 1 अरब।</p>", say: "पास-पास के समूह ज़्यादातर संख्याएँ साझा करते हैं। उन्हें दोबारा इस्तेमाल करें।" },
        { h: "पहली खिड़की बनाएँ", t: "t", b: "<p>पहली 3 संख्याएँ जोड़ें: 2 + 1 + 5 = <b>8</b>। यही खिड़की का योग और अब तक का सबसे अच्छा है।</p>", say: "खिड़की 0..2 → योग 8।" },
        { h: "खिसकाएँ: एक अंदर, एक बाहर", t: "k", b: "<p>खिड़की को एक कदम दाएँ खिसकाएँ। फिर से 3 संख्याएँ जोड़ने के बजाय <b>नई संख्या जोड़ें</b> (1, हरा) और <b>जो बाहर गई उसे घटाएँ</b> (2, लाल): 8 + 1 − 2 = <b>7</b>।</p><p>खिड़की कितनी भी बड़ी हो, हमेशा सिर्फ़ <b>2 काम</b>।</p>", say: "8 + 1 − 2 = 7। सबसे अच्छा अब भी 8।" },
        { h: "खिसकाते रहें", t: "t", b: "<p>अगला: 7 + 3 − 1 = <b>9</b>। यह 8 से बड़ा है, इसलिए नया सबसे अच्छा 9।</p><p>ध्यान दें, बीच की संख्याएँ दोबारा नहीं जोड़ीं: वे पहले से योग में हैं।</p>", say: "9 नया सबसे अच्छा है।" },
        { h: "सबसे अच्छी खिड़की मिली", t: "t", b: "<p>दो बार और खिसकाने पर खिड़की 4..6 में 3 + 2 + 6 = <b>11</b>। नया सबसे अच्छा: 11।</p>", say: "खिड़की 4..6 → 11।" },
        { h: "यह O(n) क्यों है", t: "k", b: "<p>आख़िरी खिसकाव 9 देता है, इसलिए जवाब <b>11</b> है। हर संख्या खिड़की में एक बार आई और एक बार गई, इसलिए काम n के साथ बढ़ता है, n × k के साथ नहीं।</p>", note: "Fixed window: आकार नहीं बदलता (यह पाठ)। अगला कदम: खिड़की बढ़ और घट भी सकती है।" },
        { h: "बढ़ने-घटने वाली खिड़की", t: "k", b: "<p>सवाल: \"abcabcbb\" का सबसे लंबा हिस्सा जिसमें कोई अक्षर दोहराया न जाए।</p><p><b>right</b> को आगे बढ़ाकर अक्षर जोड़ें। नया अक्षर (हरा) पहले से अंदर हो, तो <b>left</b> को तब तक आगे बढ़ाएँ जब तक पुरानी कॉपी (लाल) बाहर न हो जाए। सबसे लंबा आकार याद रखें: <b>3</b>।</p>", say: "दाईं ओर बढ़ाएँ, बाईं ओर से घटाएँ।" }
      ] },
    mount: function (el) { fig = el; },
    update: update
  };
})();
