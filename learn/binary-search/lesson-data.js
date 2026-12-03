// Our own lesson: binary search (written for Skill to Income Academy). Picture: a sorted row of boxes; the search range shrinks by half.
window.LESSON = (function () {
  "use strict";
  var A = [3, 8, 12, 17, 21, 26, 30, 35, 41, 47], fig, api;
  // lo, hi, mid for each step; hit = found
  var pics = [
    { lo: 0, hi: 9 },
    { lo: 0, hi: 9, mid: 4, line: [2, 3, 4, 6] },
    { lo: 5, hi: 9, mid: 7, line: [4, 7] },
    { lo: 5, hi: 6, mid: 5, line: [4, 6] },
    { lo: 6, hi: 6, mid: 6, hit: 1, line: [4, 5] },
    { lo: 0, hi: 9, count: 1 },
    { lo: 0, hi: 9, count: 1, line: [3, 4, 8] }
  ];
  var W = { en: { arr: "Sorted list", find: "Looking for", checks: "Checks so far", halv: "halvings" }, hi: { arr: "क्रम से लगी सूची", find: "खोज रहे हैं", checks: "अब तक जाँच", halv: "बार आधा" } };
  function update(a) {
    var P = a.P, S = a.S, w = W[a.lang], D = window.DRAW, extra = {}, used = { 1: 1, 2: 2, 3: 3, 4: 4 }[a.step] || 0;
    if (P.mid != null) extra[P.mid] = P.hit ? "hit cur" : "cur";
    var p = D.ptrs([[P.lo, "lo"], [P.hi, "hi"], [P.mid, "mid"]]);
    fig.innerHTML = '<p class="figh">' + w.arr + ' · ' + w.find + ' <code>x = 30</code></p>' + D.cells(A, D.range(A.length, P.lo, P.hi, extra), P.count || a.step === 6 ? {} : p) +
      '<div class="kv"><span>lo = ' + P.lo + '</span><span>hi = ' + P.hi + '</span>' + (P.mid != null ? '<span>mid = ' + P.mid + ' → ' + A[P.mid] + '</span>' : "") + "<span>" + w.checks + ": " + (P.count ? "≤ 4 / 10" : used) + "</span></div>" +
      (P.count ? '<div class="kv"><span>10 → 5 → 2 → 1</span><span>1,000,000 → 500,000 → … → 1 = 20 ' + w.halv + "</span></div>" : "") +
      (S.say ? '<p class="say">' + S.say + "</p>" : "");
  }
  return {
    id: "binary-search", course: "dsa:1:1", topics: {dsa:["Binary search"]}, pics: pics,
    code: ["search(a, x):", "  lo = 0, hi = len(a) - 1", "  while lo <= hi:", "    mid = lo + (hi - lo) // 2", "    if a[mid] == x: return mid", "    if a[mid] < x: lo = mid + 1", "    else: hi = mid - 1", "  return -1"],
    en: { title: "Binary search: halve it every time", crumb: "Data Structures & Algorithms › Sorting and searching › Binary search", codeh: "Pseudocode",
      desc: "A free 7-step visual lesson on binary search in English and Hindi: watch the search range halve until the answer is found, then practise.",
      end: "You can now find an item in a sorted list of a million items in about 20 checks. Practise it on real questions.",
      steps: [
        { h: "Guess the middle, not the start", t: "c", b: "<p>Think of finding a word in a dictionary. You do not read page 1, then page 2. You open the <b>middle</b>, see if your word comes before or after, and throw away half the book.</p><p>Binary search does the same thing on a <b>sorted</b> list.</p>", say: "Goal: find 30 in these 10 sorted numbers." },
        { h: "First check: the middle", t: "t", b: "<p>The search range is the whole list: <code>lo = 0</code>, <code>hi = 9</code>. The middle is index <b>4</b>, which holds <b>21</b>.</p><p>21 is smaller than 30. Because the list is sorted, 30 cannot be on the left side of 21.</p>", say: "21 < 30, so throw away the left half." },
        { h: "Second check", t: "t", b: "<p>Now <code>lo = 5</code>. The middle of 5..9 is index <b>7</b>, which holds <b>35</b>.</p><p>35 is bigger than 30, so the answer must be on the left of 35.</p>", say: "35 > 30, so move hi to 6." },
        { h: "Third check", t: "t", b: "<p>Range 5..6. The middle is index <b>5</b>, which holds <b>26</b>. Too small again.</p>", say: "26 < 30, so move lo to 6." },
        { h: "Found it", t: "k", b: "<p>Range 6..6 has one box. <code>a[6] = 30</code>. Found in <b>4 checks</b> instead of 7 by reading one by one.</p><p>If <code>lo</code> ever passes <code>hi</code>, the range is empty and the number is not in the list: return <code>-1</code>.</p>", say: "Found 30 at index 6." },
        { h: "Why it is so fast: O(log n)", t: "k", b: "<p>Every check throws away half of what is left: 10 → 5 → 2 → 1. A list of <b>1,000,000</b> items needs only about <b>20</b> checks, because 2 multiplied by itself 20 times is more than a million.</p><p>That is <b>O(log n)</b>, the second lane from the Big-O lesson.</p>", note: "Reading one by one is O(n): a million items can need a million checks." },
        { h: "Three mistakes to avoid", t: "k", b: "<p><b>1.</b> The list must be <b>sorted</b>. On an unsorted list the answer is wrong.</p><p><b>2.</b> Use <code>while lo &lt;= hi</code>, not <code>&lt;</code>, or you skip the last box.</p><p><b>3.</b> Write <code>mid = lo + (hi - lo) // 2</code>. In C++ and Java, <code>(lo + hi) / 2</code> can overflow on very big numbers.</p>", note: "Interview tip: many questions say \"sorted\" or \"find the smallest value that works\". Both are hints for binary search." }
      ] },
    hi: { title: "Binary search: हर बार आधा करें", crumb: "Data Structures & Algorithms › Sorting and searching › Binary search", codeh: "स्यूडोकोड",
      end: "अब आप 10 लाख आइटम की क्रम से लगी सूची में करीब 20 जाँच में कोई भी आइटम ढूँढ सकते हैं। असली सवालों पर अभ्यास करें।",
      steps: [
        { h: "शुरू से नहीं, बीच से अंदाज़ा लगाएँ", t: "c", b: "<p>डिक्शनरी में कोई शब्द ढूँढने के बारे में सोचें। आप पेज 1, फिर पेज 2 नहीं पढ़ते। आप <b>बीच</b> से खोलते हैं, देखते हैं कि शब्द पहले आता है या बाद में, और आधी किताब छोड़ देते हैं।</p><p>Binary search यही काम <b>क्रम से लगी (sorted)</b> सूची पर करता है।</p>", say: "लक्ष्य: इन 10 क्रमबद्ध संख्याओं में 30 ढूँढना।" },
        { h: "पहली जाँच: बीच वाला", t: "t", b: "<p>खोज का दायरा पूरी सूची है: <code>lo = 0</code>, <code>hi = 9</code>। बीच का इंडेक्स <b>4</b> है, जिसमें <b>21</b> है।</p><p>21, 30 से छोटा है। सूची क्रम में है, इसलिए 30 बाईं तरफ़ नहीं हो सकता।</p>", say: "21 < 30, इसलिए बायाँ आधा हटा दें।" },
        { h: "दूसरी जाँच", t: "t", b: "<p>अब <code>lo = 5</code>। 5..9 का बीच इंडेक्स <b>7</b> है, जिसमें <b>35</b> है।</p><p>35, 30 से बड़ा है, इसलिए जवाब 35 के बाईं ओर होगा।</p>", say: "35 > 30, इसलिए hi को 6 पर लाएँ।" },
        { h: "तीसरी जाँच", t: "t", b: "<p>दायरा 5..6। बीच इंडेक्स <b>5</b> है, जिसमें <b>26</b> है। फिर छोटा।</p>", say: "26 < 30, इसलिए lo को 6 पर लाएँ।" },
        { h: "मिल गया", t: "k", b: "<p>दायरा 6..6 में एक ही बॉक्स है। <code>a[6] = 30</code>। एक-एक करके पढ़ने पर 7 जाँच लगतीं, यहाँ सिर्फ़ <b>4</b>।</p><p>अगर <code>lo</code>, <code>hi</code> से आगे निकल जाए तो दायरा खाली है और संख्या सूची में नहीं है: <code>-1</code> लौटाएँ।</p>", say: "30 इंडेक्स 6 पर मिला।" },
        { h: "इतना तेज़ क्यों: O(log n)", t: "k", b: "<p>हर जाँच बचे हुए का आधा हटा देती है: 10 → 5 → 2 → 1। <b>10 लाख</b> आइटम के लिए सिर्फ़ करीब <b>20</b> जाँच चाहिए, क्योंकि 2 को 20 बार गुणा करने पर 10 लाख से ज़्यादा हो जाता है।</p><p>यही <b>O(log n)</b> है, Big-O पाठ की दूसरी लाइन।</p>", note: "एक-एक करके पढ़ना O(n) है: 10 लाख आइटम में 10 लाख जाँच लग सकती हैं।" },
        { h: "तीन गलतियों से बचें", t: "k", b: "<p><b>1.</b> सूची <b>क्रम में</b> होनी चाहिए, वरना जवाब गलत आएगा।</p><p><b>2.</b> <code>while lo &lt;= hi</code> लिखें, <code>&lt;</code> नहीं, वरना आख़िरी बॉक्स छूट जाएगा।</p><p><b>3.</b> <code>mid = lo + (hi - lo) // 2</code> लिखें। C++ और Java में <code>(lo + hi) / 2</code> बहुत बड़ी संख्याओं पर overflow कर सकता है।</p>", note: "इंटरव्यू टिप: सवाल में \"sorted\" या \"सबसे छोटा मान जो चले\" लिखा हो, तो यह binary search का इशारा है।" }
      ] },
    mount: function (el, a) { fig = el; api = a; },
    update: update
  };
})();
