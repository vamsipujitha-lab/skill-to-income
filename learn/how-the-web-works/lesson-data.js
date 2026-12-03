// Our own lesson: what happens when you open a website (written for Skill to Income Academy). Picture: browser, DNS and server with the current message.
window.LESSON = (function () {
  "use strict";
  var fig;
  var BOX = { you: [20, 20, "Browser"], dns: [210, 20, "DNS"], srv: [210, 140, "Server"] };
  var pics = [
    { on: "you", msg: "skill.example.com" },
    { arrow: ["you", "dns"], back: 1, msg: "203.0.113.10", on: "dns" },
    { arrow: ["you", "srv"], msg: "TCP + TLS 🔒", on: "srv" },
    { arrow: ["you", "srv"], msg: "GET /", on: "srv", line: [1, 2] },
    { arrow: ["srv", "you"], msg: "200 OK + HTML", on: "you", line: [4, 5, 7] },
    { arrow: ["you", "srv"], msg: "CSS · JS · images", on: "srv", many: 1 },
    { codes: 1 }
  ];
  var W = { en: { codes: [["200", "OK"], ["301", "Moved, go here instead"], ["404", "Not found"], ["500", "Server error"]] },
            hi: { codes: [["200", "ठीक है"], ["301", "पता बदला, यहाँ जाएँ"], ["404", "नहीं मिला"], ["500", "सर्वर में गड़बड़ी"]] } };
  function update(a) {
    var P = a.P, S = a.S, w = W[a.lang], e = window.DRAW.esc, s = "";
    if (P.codes) {
      fig.innerHTML = '<table class="mini">' + w.codes.map(function (c) { return "<tr><th>" + c[0] + "</th><td>" + e(c[1]) + "</td></tr>"; }).join("") + "</table>" + (S.say ? '<p class="say">' + S.say + "</p>" : "");
      return;
    }
    Object.keys(BOX).forEach(function (k) { var b = BOX[k], on = P.on === k; s += '<rect x="' + b[0] + '" y="' + b[1] + '" width="100" height="46" rx="10" fill="' + (on ? "var(--hl)" : "var(--bg)") + '" stroke="' + (on ? "var(--gold)" : "var(--line)") + '" stroke-width="' + (on ? 4 : 2) + '"/><text x="' + (b[0] + 50) + '" y="' + (b[1] + 28) + '" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">' + b[2] + "</text>"; });
    if (P.arrow) {
      var A = BOX[P.arrow[0]], B = BOX[P.arrow[1]], x1 = A[0] + 50, y1 = A[1] + 23, x2 = B[0] + 50, y2 = B[1] + 23;
      var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, sx = x1 + ux * 58, sy = y1 + uy * 30, ex = x2 - ux * 58, ey = y2 - uy * 30;
      s += '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--c2)"/></marker></defs>';
      s += '<line x1="' + sx + '" y1="' + sy + '" x2="' + ex + '" y2="' + ey + '" stroke="var(--c2)" stroke-width="3" marker-end="url(#ah)"' + (P.back ? ' marker-start="url(#ah)"' : "") + (P.many ? ' stroke-dasharray="6 4"' : "") + "/>";
    }
    s += '<text x="20" y="178" font-size="14" font-weight="700" fill="var(--c2)">' + e(P.msg || "") + "</text>";
    fig.innerHTML = '<div class="svgbox"><svg viewBox="0 0 330 200" role="img" aria-label="Browser, DNS and server">' + s + "</svg></div>" + (S.say ? '<p class="say">' + S.say + "</p>" : "");
  }
  return {
    id: "how-the-web-works", course: "frontend:0:0", topics: {frontend:["Internet, servers and browsers","HTTP and HTTPS","Domains, DNS and hosting"],devops:["DNS","HTTP, HTTPS and TLS"],placement:["DNS, HTTP, HTTPS"]}, pics: pics,
    code: ["GET / HTTP/1.1", "Host: skill.example.com", "", "HTTP/1.1 200 OK", "Content-Type: text/html", "", "<html> ... </html>"],
    en: { title: "What happens when you open a website", crumb: "Frontend › How the web works › Internet, servers and browsers", codeh: "The request and the reply",
      desc: "A free 7-step visual lesson in English and Hindi: DNS, a secure connection, the HTTP request and reply, and status codes, drawn step by step.",
      end: "You now know the whole trip a page makes. This is asked in almost every web and testing interview.",
      steps: [
        { h: "You type an address", t: "c", b: "<p>You type <code>skill.example.com</code> and press Enter. That name is for people. Computers on the internet find each other by numbers called <b>IP addresses</b>.</p><p>So the browser's first job is to turn the name into a number.</p>", say: "Name → number → page." },
        { h: "DNS: the internet's phone book", t: "k", b: "<p>The browser asks a <b>DNS</b> server: \"What is the address of skill.example.com?\" It answers with an IP address, for example <code>203.0.113.10</code>.</p><p>The answer is saved (cached) for a while, so the next visit skips this step.</p>", say: "DNS gives back the IP address." },
        { h: "Open a safe connection", t: "t", b: "<p>The browser connects to that server (<b>TCP</b>), then both sides agree on a secret key (<b>TLS</b>). That is the <b>https</b> and the padlock 🔒.</p><p>Now nobody in between, like the Wi-Fi owner, can read or change what is sent.</p>", say: "https = the connection is encrypted." },
        { h: "Ask for the page: an HTTP request", t: "t", b: "<p>The browser sends a short text message: method <code>GET</code>, the path <code>/</code>, and the site name. Forms use <code>POST</code> to send data.</p><p>You can see these messages yourself: press F12 and open the <b>Network</b> tab.</p>", say: "GET means \"please give me this\"." },
        { h: "The server replies", t: "k", b: "<p>The reply starts with a <b>status code</b>, here <code>200 OK</code>, then headers like the content type, then the page itself in <b>HTML</b>.</p>", say: "200 OK + the HTML of the page." },
        { h: "More requests, then the page appears", t: "t", b: "<p>While reading the HTML, the browser finds links to <b>CSS</b> (looks), <b>JavaScript</b> (actions) and <b>images</b>. Each one is another request.</p><p>Then it draws the page. On a slow phone network, fewer and smaller files mean a faster page.</p>", say: "One page = many requests." },
        { h: "Status codes to remember", t: "k", b: "<p><b>2xx</b> worked, <b>3xx</b> go somewhere else, <b>4xx</b> your request has a problem (404: wrong address, 401/403: not allowed), <b>5xx</b> the server has a problem.</p>", note: "Testers check these in the Network tab when a page breaks: is it the browser side (4xx) or the server side (5xx)?", say: "4xx = request side, 5xx = server side." }
      ] },
    hi: { title: "वेबसाइट खोलने पर क्या होता है", crumb: "Frontend › How the web works › Internet, servers and browsers", codeh: "Request और जवाब",
      end: "अब आप पेज का पूरा सफ़र जानते हैं। यह लगभग हर web और testing इंटरव्यू में पूछा जाता है।",
      steps: [
        { h: "आप एक पता टाइप करते हैं", t: "c", b: "<p>आप <code>skill.example.com</code> टाइप करके Enter दबाते हैं। यह नाम लोगों के लिए है। इंटरनेट पर कंप्यूटर एक-दूसरे को <b>IP address</b> नाम के नंबरों से ढूँढते हैं।</p><p>इसलिए ब्राउज़र का पहला काम नाम को नंबर में बदलना है।</p>", say: "नाम → नंबर → पेज।" },
        { h: "DNS: इंटरनेट की फ़ोन बुक", t: "k", b: "<p>ब्राउज़र एक <b>DNS</b> सर्वर से पूछता है: \"skill.example.com का पता क्या है?\" वह IP address बताता है, जैसे <code>203.0.113.10</code>।</p><p>जवाब कुछ समय के लिए सेव (cache) हो जाता है, इसलिए अगली बार यह कदम छूट जाता है।</p>", say: "DNS IP address लौटाता है।" },
        { h: "सुरक्षित कनेक्शन खोलें", t: "t", b: "<p>ब्राउज़र उस सर्वर से जुड़ता है (<b>TCP</b>), फिर दोनों एक गुप्त चाबी पर सहमत होते हैं (<b>TLS</b>)। यही <b>https</b> और ताला 🔒 है।</p><p>अब बीच में कोई भी, जैसे Wi-Fi का मालिक, भेजी गई चीज़ पढ़ या बदल नहीं सकता।</p>", say: "https = कनेक्शन encrypted है।" },
        { h: "पेज माँगें: HTTP request", t: "t", b: "<p>ब्राउज़र एक छोटा टेक्स्ट संदेश भेजता है: method <code>GET</code>, path <code>/</code>, और साइट का नाम। फ़ॉर्म डेटा भेजने के लिए <code>POST</code> इस्तेमाल करते हैं।</p><p>ये संदेश आप खुद देख सकते हैं: F12 दबाएँ और <b>Network</b> टैब खोलें।</p>", say: "GET का मतलब \"यह दे दीजिए\"।" },
        { h: "सर्वर जवाब देता है", t: "k", b: "<p>जवाब <b>status code</b> से शुरू होता है, यहाँ <code>200 OK</code>, फिर content type जैसे headers, फिर <b>HTML</b> में पेज।</p>", say: "200 OK + पेज का HTML।" },
        { h: "और requests, फिर पेज दिखता है", t: "t", b: "<p>HTML पढ़ते हुए ब्राउज़र को <b>CSS</b> (दिखावट), <b>JavaScript</b> (काम) और <b>images</b> के लिंक मिलते हैं। हर एक अलग request है।</p><p>फिर वह पेज बनाता है। धीमे मोबाइल नेटवर्क पर कम और छोटी फ़ाइलें यानी तेज़ पेज।</p>", say: "एक पेज = कई requests।" },
        { h: "याद रखने लायक status codes", t: "k", b: "<p><b>2xx</b> काम हो गया, <b>3xx</b> कहीं और जाएँ, <b>4xx</b> आपकी request में दिक्कत (404: गलत पता, 401/403: इजाज़त नहीं), <b>5xx</b> सर्वर में दिक्कत।</p>", note: "पेज टूटे तो टेस्टर Network टैब में यही देखते हैं: दिक्कत ब्राउज़र की तरफ़ (4xx) है या सर्वर की तरफ़ (5xx)?", say: "4xx = request की तरफ़, 5xx = सर्वर की तरफ़।" }
      ] },
    mount: function (el) { fig = el; },
    update: update
  };
})();
