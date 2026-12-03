// Our own lesson: two pointers (written for Skill to Income Academy). Picture: a sorted row with L and R moving towards each other.
window.LESSON = (function () {
  "use strict";
  var A = [1, 3, 4, 6, 8, 11, 14], WORD = ["L", "E", "V", "E", "L"], fig;
  var pics = [
    { pairs: 1 },
    { L: 0, R: 6, out: [], line: [2, 3, 4, 7] },
    { L: 0, R: 5, out: [6], line: [4, 6] },
    { L: 1, R: 5, out: [0, 6], hit: 1, line: [4, 5] },
    { L: 1, R: 5, out: [0, 6], hit: 1, moves: 1 },
    { word: 1, L: 1, R: 3 }
  ];
  var W = { en: { arr: "Sorted list · target sum", pairs: "Pairs to check one by one", moves: "Pointer moves", sum: "sum", word: "Is it a palindrome?" },
            hi: { arr: "क्रम से लगी सूची · लक्ष्य योग", pairs: "एक-एक जोड़ी जाँचें तो", moves: "पॉइंटर की चालें", sum: "योग", word: "क्या यह palindrome है?" } };
  function update(a) {
    var P = a.P, S = a.S, w = W[a.lang], D = window.DRAW, h = "";
    if (P.word) {
      var c = {}; c[0] = c[4] = "hit"; c[P.L] = c[P.R] = "cur in";
      h = '<p class="figh">' + w.word + "</p>" + D.cells(WORD, c, D.ptrs([[P.L, "L"], [P.R, "R"]]));
    } else {
      var cls = {}; A.forEach(function (_, i) { cls[i] = (P.out || []).indexOf(i) >= 0 ? "out" : ""; });
      if (P.L != null) { cls[P.L] += P.hit ? " hit" : " cur"; cls[P.R] += P.hit ? " hit" : " cur"; }
      h = '<p class="figh">' + w.arr + " = <code>14</code></p>" + D.cells(A, cls, P.L != null ? D.ptrs([[P.L, "L"], [P.R, "R"]]) : {}) +
        (P.L != null ? '<div class="kv"><span>a[L] + a[R] = ' + A[P.L] + " + " + A[P.R] + " = " + (A[P.L] + A[P.R]) + "</span></div>" : "") +
        (P.pairs || P.moves ? '<div class="kv"><span>' + w.pairs + ": 21</span>" + (P.moves ? "<span>" + w.moves + ": 3</span>" : "") + "</div>" : "");
    }
    fig.innerHTML = h + (S.say ? '<p class="say">' + S.say + "</p>" : "");
  }
  return {
    id: "two-pointers", course: "dsa:1:0", topics: {dsa:["Two pointers"],cpp:["Arrays, strings, two pointers"]}, pics: pics,
    code: ["pair_sum(a, target):      # a is sorted", "  L = 0, R = len(a) - 1", "  while L < R:", "    s = a[L] + a[R]", "    if s == target: return (L, R)", "    if s < target: L = L + 1", "    else: R = R - 1", "  return none"],
    en: { title: "Two pointers: walk from both ends", crumb: "Data Structures & Algorithms › Arrays and strings › Two pointers", codeh: "Pseudocode",
      desc: "A free 6-step visual lesson on the two pointers pattern in English and Hindi: find a pair with a target sum in one pass, then practise.",
      end: "You turned an O(n²) search into O(n). Practise the pattern on real questions.",
      steps: [
        { h: "The slow way checks every pair", t: "c", b: "<p>Question: in this <b>sorted</b> list, find two numbers that add up to <b>14</b>.</p><p>The simple way tries every pair: 1+3, 1+4, 1+6 and so on. With 7 numbers that is 21 pairs. With 10,000 numbers it is about 50 million. That is <b>O(n²)</b>.</p>", say: "There is a faster way because the list is sorted." },
        { h: "Put one pointer at each end", t: "t", b: "<p><b>L</b> starts at the smallest number, <b>R</b> at the biggest. Their sum is 1 + 14 = <b>15</b>, which is too big.</p><p>To make the sum smaller, move <b>R</b> one step left. 14 is too big even with the smallest number, so it can never be part of the answer.</p>", say: "15 > 14, so move R left." },
        { h: "Too small? Move L", t: "t", b: "<p>Now 1 + 11 = <b>12</b>, which is too small. To make it bigger, move <b>L</b> one step right. 1 is too small even with the biggest number left, so 1 is ruled out too.</p>", say: "12 < 14, so move L right." },
        { h: "Found the pair", t: "k", b: "<p>3 + 11 = <b>14</b>. Answer: indexes 1 and 5.</p><p>We looked at only 3 sums. Numbers 1 and 14 were thrown away on the way, without ever being paired with the rest.</p>", say: "3 + 11 = 14. Done." },
        { h: "Why it is O(n)", t: "k", b: "<p>Every move throws away one number for good, and L and R never go back. So there are at most <b>n</b> moves. Here: 3 moves instead of 21 pair checks.</p>", note: "The rule only works because the list is sorted. If it is not, sort it first (O(n log n)) or use a hash map." },
        { h: "Same idea, other questions", t: "k", b: "<p><b>Palindrome:</b> compare the first and last letters, move both inwards. LEVEL reads the same both ways.</p><p><b>Reverse an array:</b> swap a[L] and a[R], move inwards.</p><p><b>Remove duplicates</b> or <b>linked-list cycle:</b> both pointers move the same way at different speeds (slow and fast).</p>", say: "E = E, so keep moving inwards." }
      ] },
    hi: { title: "Two pointers: दोनों सिरों से चलें", crumb: "Data Structures & Algorithms › Arrays and strings › Two pointers", codeh: "स्यूडोकोड",
      end: "आपने O(n²) की खोज को O(n) बना दिया। असली सवालों पर यह पैटर्न अभ्यास करें।",
      steps: [
        { h: "धीमा तरीका हर जोड़ी जाँचता है", t: "c", b: "<p>सवाल: इस <b>क्रम से लगी</b> सूची में ऐसी दो संख्याएँ ढूँढें जिनका योग <b>14</b> हो।</p><p>आसान तरीका हर जोड़ी आज़माता है: 1+3, 1+4, 1+6 वगैरह। 7 संख्याओं में 21 जोड़ियाँ। 10,000 संख्याओं में करीब 5 करोड़। यह <b>O(n²)</b> है।</p>", say: "सूची क्रम में है, इसलिए एक तेज़ तरीका है।" },
        { h: "हर सिरे पर एक पॉइंटर", t: "t", b: "<p><b>L</b> सबसे छोटी संख्या पर, <b>R</b> सबसे बड़ी पर। योग 1 + 14 = <b>15</b>, जो ज़्यादा है।</p><p>योग घटाने के लिए <b>R</b> को एक कदम बाईं ओर लाएँ। 14 सबसे छोटी संख्या के साथ भी ज़्यादा है, इसलिए वह कभी जवाब नहीं बन सकता।</p>", say: "15 > 14, इसलिए R को बाएँ लाएँ।" },
        { h: "कम है? L को बढ़ाएँ", t: "t", b: "<p>अब 1 + 11 = <b>12</b>, जो कम है। योग बढ़ाने के लिए <b>L</b> को एक कदम दाएँ ले जाएँ। 1 सबसे बड़ी बची संख्या के साथ भी कम है, इसलिए 1 भी हट गया।</p>", say: "12 < 14, इसलिए L को दाएँ ले जाएँ।" },
        { h: "जोड़ी मिल गई", t: "k", b: "<p>3 + 11 = <b>14</b>। जवाब: इंडेक्स 1 और 5।</p><p>हमने सिर्फ़ 3 योग देखे। 1 और 14 रास्ते में ही हट गए, बाकी संख्याओं से जोड़े बिना।</p>", say: "3 + 11 = 14। हो गया।" },
        { h: "यह O(n) क्यों है", t: "k", b: "<p>हर चाल एक संख्या को हमेशा के लिए हटा देती है, और L और R कभी पीछे नहीं जाते। इसलिए ज़्यादा से ज़्यादा <b>n</b> चालें। यहाँ: 21 जाँच की जगह 3 चालें।</p>", note: "यह नियम तभी चलता है जब सूची क्रम में हो। न हो तो पहले sort करें (O(n log n)) या hash map इस्तेमाल करें।" },
        { h: "वही तरीका, दूसरे सवाल", t: "k", b: "<p><b>Palindrome:</b> पहला और आख़िरी अक्षर मिलाएँ, दोनों को अंदर लाएँ। LEVEL दोनों तरफ़ से एक जैसा पढ़ा जाता है।</p><p><b>Array उलटना:</b> a[L] और a[R] की अदला-बदली करें, अंदर बढ़ें।</p><p><b>Duplicates हटाना</b> या <b>linked list में cycle:</b> दोनों पॉइंटर एक ही दिशा में अलग रफ़्तार से चलते हैं (slow और fast)।</p>", say: "E = E, इसलिए अंदर की ओर बढ़ते रहें।" }
      ] },
    mount: function (el) { fig = el; },
    update: update
  };
})();
