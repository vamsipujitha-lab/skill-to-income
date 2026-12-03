// Our own lesson: reading candlestick charts (written for Skill to Income Academy). Education only, not trading advice.
window.LESSON = (function () {
  "use strict";
  var D5 = { Mon: [100, 108, 98, 106], Tue: [106, 107, 99, 101], Wed: [101, 104, 98, 101.2], Thu: [102, 110, 101, 103] };
  var SER = [[100, 103, 99, 102], [102, 104, 100, 101], [101, 105, 100, 104], [104, 107, 103, 106], [106, 106.5, 102, 103], [103, 108, 102.5, 107], [107, 110, 106, 109], [109, 111, 105, 106], [106, 109, 105, 108.5], [108.5, 112, 108, 111]];
  var fig;
  var pics = [
    { one: "Mon", line: [2] },
    { one: "Mon", labels: 1, line: [2] },
    { one: "Tue", labels: 1, line: [3] },
    { one: "Wed", line: [4] },
    { one: "Thu", line: [5] },
    { series: 1 },
    { series: 1, closeLine: 1 },
    { series: 1 }
  ];
  var W = { en: { o: "Open", c: "Close", h: "High", l: "Low", body: "body", wick: "wick" }, hi: { o: "Open (खुला)", c: "Close (बंद)", h: "High (ऊँचा)", l: "Low (नीचा)", body: "body", wick: "wick" } };
  function y(p, lo, hi, top, bot) { return bot - (p - lo) / (hi - lo) * (bot - top); }
  function candle(x, d, wd, lo, hi, top, bot) {
    var up = d[3] >= d[0], col = up ? "var(--c1)" : "var(--c4)", yo = y(d[0], lo, hi, top, bot), yc = y(d[3], lo, hi, top, bot);
    return '<line x1="' + x + '" y1="' + y(d[1], lo, hi, top, bot) + '" x2="' + x + '" y2="' + y(d[2], lo, hi, top, bot) + '" stroke="' + col + '" stroke-width="2"/>' +
      '<rect x="' + (x - wd / 2) + '" y="' + Math.min(yo, yc) + '" width="' + wd + '" height="' + Math.max(2, Math.abs(yc - yo)) + '" fill="' + col + '"/>';
  }
  function update(a) {
    var P = a.P, S = a.S, w = W[a.lang], s = "";
    if (P.one) {
      var d = D5[P.one], lo = 96, hi = 112, top = 15, bot = 205;
      s += candle(120, d, 48, lo, hi, top, bot);
      if (P.labels) {
        var up = d[3] >= d[0], L = [[d[1], w.h], [up ? d[3] : d[0], up ? w.c + " " + d[3] : w.o + " " + d[0]], [up ? d[0] : d[3], up ? w.o + " " + d[0] : w.c + " " + d[3]], [d[2], w.l]];
        // label positions, pushed apart so they never overlap
        var Y = L.map(function (l) { return y(l[0], lo, hi, top, bot); });
        for (var j = 1; j < Y.length; j++) if (Y[j] - Y[j - 1] < 17) Y[j] = Y[j - 1] + 17;
        L.forEach(function (l, j) { var yy = Y[j]; s += '<line x1="148" y1="' + yy + '" x2="176" y2="' + yy + '" stroke="var(--soft)" stroke-dasharray="3 3"/><text x="182" y="' + (yy + 5) + '" font-size="13" fill="var(--ink)">' + l[1] + "</text>"; });
        s += '<text x="10" y="' + (y((d[0] + d[3]) / 2, lo, hi, top, bot) + 5) + '" font-size="12" fill="var(--soft)">' + w.body + '</text><text x="10" y="' + (y(d[1], lo, hi, top, bot) + 12) + '" font-size="12" fill="var(--soft)">' + w.wick + "</text>";
      } else s += '<text x="182" y="40" font-size="14" font-weight="700" fill="var(--ink)">' + P.one + '</text><text x="182" y="62" font-size="13" fill="var(--soft)">O ' + d[0] + " · H " + d[1] + '</text><text x="182" y="82" font-size="13" fill="var(--soft)">L ' + d[2] + " · C " + d[3] + "</text>";
    } else {
      var lo2 = 98, hi2 = 113, t2 = 10, b2 = 205, step = 30, pts = [];
      SER.forEach(function (d, i) { var x = 25 + i * step; if (!P.closeLine) s += candle(x, d, 16, lo2, hi2, t2, b2); pts.push(x + "," + y(d[3], lo2, hi2, t2, b2).toFixed(1)); });
      if (P.closeLine) s += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="var(--c2)" stroke-width="3"/>';
    }
    fig.innerHTML = '<div class="svgbox"><svg viewBox="0 0 320 220" role="img" aria-label="Candlestick chart">' + s + "</svg></div>" + (S.say ? '<p class="say">' + S.say + "</p>" : "");
  }
  return {
    id: "candlesticks", course: "trading:1:0", topics: {trading:["Line, bar and candlestick charts"]}, pics: pics,
    code: ["Day   Open   High   Low    Close", "Mon   100    108    98     106     (green)", "Tue   106    107    99     101     (red)", "Wed   101    104    98     101.2   (doji)", "Thu   102    110    101    103     (long upper wick)"],
    en: { title: "Reading candlestick charts", crumb: "Trading › Charts › Line, bar and candlestick charts", codeh: "Prices (₹)",
      desc: "A free 8-step visual lesson in English and Hindi on reading candlestick charts: open, high, low, close, wicks and common shapes. Education only.",
      end: "You can now read what each candle says. Practise reading charts on paper before risking any money.",
      steps: [
        { h: "One candle = one time period", t: "c", b: "<p>A <b>candle</b> sums up the price for one period: one day, one hour or 5 minutes. It shows four prices: <b>Open</b>, <b>High</b>, <b>Low</b> and <b>Close</b> (OHLC).</p><p>On Monday this share opened at ₹100, went as high as ₹108, as low as ₹98, and closed at ₹106.</p>", say: "Four prices in one shape." },
        { h: "The parts of a candle", t: "k", b: "<p>The thick <b>body</b> runs from the open to the close. The thin <b>wicks</b> (or shadows) reach the high and the low.</p><p><b>Green</b>: the close is above the open, so buyers won the day.</p>", say: "Green = closed higher than it opened." },
        { h: "A red candle", t: "t", b: "<p>On Tuesday it opened at ₹106 and closed lower, at ₹101. The body is <b>red</b>, and now the <b>open is at the top</b> of the body.</p>", note: "Some apps use hollow and filled candles instead of green and red. Check the colours in your app's settings.", say: "Red = closed lower than it opened." },
        { h: "Doji: nobody won", t: "t", b: "<p>On Wednesday the open (101) and close (101.2) were almost the same, so the body is a thin line. This is a <b>doji</b>.</p><p>It means buyers and sellers were balanced. After a long rise or fall, it can be an early sign that the move is getting tired.</p>", say: "Tiny body = indecision." },
        { h: "A long wick tells a story", t: "k", b: "<p>On Thursday the price went up to ₹110 but closed at ₹103. The long <b>upper wick</b> shows that buyers pushed it up, and sellers pushed it back down.</p><p>A long <b>lower wick</b> is the opposite: sellers pushed down, buyers pushed back.</p>", say: "Long wick = price was rejected there." },
        { h: "Many candles make a chart", t: "t", b: "<p>Put the candles side by side and you see the <b>trend</b>. Here the closes and the lows keep getting higher: an <b>uptrend</b>, with small red pauses on the way.</p>", say: "Higher highs and higher lows = uptrend." },
        { h: "A line chart uses only the close", t: "t", b: "<p>Joining just the closing prices gives a <b>line chart</b>. It is cleaner and good for the big picture, but it hides the wicks and the fight inside each period.</p>", say: "Line chart = closes only." },
        { h: "Before you use this", t: "k", b: "<p>One candle alone is <b>not</b> a buy or sell signal. Look at the trend, important price levels and volume together.</p><p>Practise on old charts or with paper trading first. Never trade with money you cannot afford to lose.</p>", note: "This lesson teaches how to read charts. It is not advice to buy or sell anything.", say: "Read the context, not just one candle." }
      ] },
    hi: { title: "Candlestick चार्ट पढ़ना", crumb: "Trading › Charts › Line, bar and candlestick charts", codeh: "कीमतें (₹)",
      end: "अब आप हर candle का मतलब पढ़ सकते हैं। पैसा लगाने से पहले काग़ज़ पर चार्ट पढ़ने का अभ्यास करें।",
      steps: [
        { h: "एक candle = एक समय-अवधि", t: "c", b: "<p><b>Candle</b> एक अवधि की कीमत का सार है: एक दिन, एक घंटा या 5 मिनट। यह चार कीमतें दिखाती है: <b>Open</b>, <b>High</b>, <b>Low</b> और <b>Close</b> (OHLC)।</p><p>सोमवार को यह शेयर ₹100 पर खुला, ₹108 तक ऊपर गया, ₹98 तक नीचे आया और ₹106 पर बंद हुआ।</p>", say: "एक आकार में चार कीमतें।" },
        { h: "Candle के हिस्से", t: "k", b: "<p>मोटी <b>body</b> open से close तक जाती है। पतली <b>wicks</b> (या shadows) high और low तक पहुँचती हैं।</p><p><b>हरा</b>: close, open से ऊपर है, यानी उस दिन खरीदार जीते।</p>", say: "हरा = जितने पर खुला, उससे ऊपर बंद हुआ।" },
        { h: "लाल candle", t: "t", b: "<p>मंगलवार को यह ₹106 पर खुला और नीचे ₹101 पर बंद हुआ। Body <b>लाल</b> है, और अब <b>open body के ऊपर</b> है।</p>", note: "कुछ ऐप हरे-लाल की जगह खोखली और भरी candles इस्तेमाल करते हैं। अपने ऐप की settings में रंग देख लें।", say: "लाल = जितने पर खुला, उससे नीचे बंद हुआ।" },
        { h: "Doji: कोई नहीं जीता", t: "t", b: "<p>बुधवार को open (101) और close (101.2) लगभग बराबर थे, इसलिए body एक पतली लाइन है। इसे <b>doji</b> कहते हैं।</p><p>इसका मतलब खरीदार और बेचने वाले बराबर रहे। लंबी तेज़ी या गिरावट के बाद यह इशारा हो सकता है कि चाल थक रही है।</p>", say: "छोटी body = असमंजस।" },
        { h: "लंबी wick एक कहानी कहती है", t: "k", b: "<p>गुरुवार को कीमत ₹110 तक गई पर ₹103 पर बंद हुई। लंबी <b>ऊपरी wick</b> बताती है कि खरीदारों ने ऊपर धकेला और बेचने वालों ने वापस नीचे।</p><p>लंबी <b>निचली wick</b> उल्टा है: बेचने वालों ने नीचे धकेला, खरीदारों ने वापस ऊपर।</p>", say: "लंबी wick = कीमत वहाँ से लौटा दी गई।" },
        { h: "कई candles से चार्ट बनता है", t: "t", b: "<p>Candles को साथ-साथ रखें तो <b>ट्रेंड</b> दिखता है। यहाँ closes और lows लगातार ऊँचे हो रहे हैं: <b>uptrend</b>, बीच में छोटे लाल ठहराव के साथ।</p>", say: "ऊँचे high और ऊँचे low = uptrend।" },
        { h: "Line चार्ट सिर्फ़ close लेता है", t: "t", b: "<p>सिर्फ़ closing कीमतें जोड़ने पर <b>line चार्ट</b> बनता है। यह साफ़ है और बड़ी तस्वीर के लिए अच्छा है, पर wicks और हर अवधि के अंदर की खींचतान छिपा देता है।</p>", say: "Line चार्ट = सिर्फ़ closes।" },
        { h: "इस्तेमाल करने से पहले", t: "k", b: "<p>अकेली एक candle खरीदने या बेचने का संकेत <b>नहीं</b> है। ट्रेंड, ज़रूरी कीमत स्तर और volume साथ में देखें।</p><p>पहले पुराने चार्ट पर या paper trading से अभ्यास करें। कभी वह पैसा न लगाएँ जिसे खोना आप सह नहीं सकते।</p>", note: "यह पाठ चार्ट पढ़ना सिखाता है। यह कुछ भी खरीदने या बेचने की सलाह नहीं है।", say: "सिर्फ़ एक candle नहीं, पूरा संदर्भ पढ़ें।" }
      ] },
    mount: function (el) { fig = el; },
    update: update
  };
})();
