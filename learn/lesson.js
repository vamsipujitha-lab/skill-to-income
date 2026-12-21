// Runs one of our own step-by-step lessons. The lesson file (for example learn/big-o/lesson-data.js) sets window.LESSON:
//   {id, course, en:{...}, hi:{...}, code:[lines], pics:[picture state per step, optional], mount(fig, api), update(api)}
// Each language has: title, crumb, codeh, steps:[{h, t, b, note, line}], end. line = code lines to highlight
// (or put line in pics[step], which both languages share).
// Progress (step, language, finished) stays only in this browser.
(function () {
  "use strict";
  var LS_KEY = "sti-lessons", Lx = window.LESSON, $ = function (id) { return document.getElementById(id); };
  if (!Lx) return;
  var UI = {
    en: { back: "← Back", next: "Next: ", fin: "Finish", step: "Step", of: "of", tag: { c: "Idea", t: "Try it", k: "Key point" },
      prac: "Practise questions on this topic", ret: "Back to the course", again: "Start again", home: "Skill to Income Academy", done: "✓ You finished this lesson.",
      play: "▶ Listen", pause: "⏸ Pause", playL: "Read the lesson aloud and move through the steps", take: "Key takeaways" },
    hi: { back: "← पीछे", next: "आगे: ", fin: "पूरा करें", step: "चरण", of: "में से", tag: { c: "विचार", t: "खुद आज़माएँ", k: "मुख्य बात" },
      prac: "इस टॉपिक के सवालों का अभ्यास", ret: "कोर्स पर वापस", again: "फिर से शुरू करें", home: "Skill to Income Academy", done: "✓ आपने यह पाठ पूरा कर लिया।",
      play: "▶ सुनें", pause: "⏸ रोकें", playL: "पाठ को बोलकर सुनाएँ और चरण आगे बढ़ाएँ", take: "मुख्य बातें" }
  };
  function load() { try { return JSON.parse(localStorage.getItem(LS_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch (e) {} }
  // Lessons with "scenes" use the shared animated picture (anim.js); lessons without Hindi hide the language switch.
  if (!Lx.mount && Lx.scenes && window.ANIM) {
    var st;
    Lx.mount = function (el) { el.innerHTML = '<div id="anh"></div><p class="say figsay" id="fsay" hidden></p>'; st = ANIM.stage(el.firstChild); };
    Lx.update = function (a) { st.show(Lx.scenes[a.step]); var f = $("fsay"); f.hidden = !a.S.say; f.textContent = a.S.say || ""; };
  }
  var all = load(), mine = all[Lx.id] || {}, lang = all.lang === "hi" && Lx.hi ? "hi" : "en";
  if (!Lx.hi) { var lg = document.querySelector(".lang"); if (lg) lg.hidden = true; }
  var step = Number.isInteger(mine.step) ? mine.step : 0;
  // Where to go back to: "?from=dsa:0:0" (course:level:module). Anything else falls back to the lesson's own course.
  var from = (new URLSearchParams(location.search).get("from") || "");
  if (!/^[a-z0-9-]{1,40}(:\d{1,2}){0,2}$/.test(from)) from = Lx.course;
  var back = "../../#" + from;
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var api = { get lang() { return lang; }, get step() { return step; }, get S() { return Lx[lang].steps[step]; }, get P() { return (Lx.pics || Lx.scenes || [])[step] || {}; }, get T() { return Lx[lang]; } };
  // Key takeaways: the list is in the page itself (#takeaways, written by tools/lessons.js); show it again on the last step.
  function takeHtml(U) { var t = $("takeaways"); return t ? '<div class="takebox"><h3>' + U.take + "</h3><ul>" + t.innerHTML + "</ul></div>" : ""; }

  // ---------- Listen: the browser's own free voice reads each step aloud, then moves to the next step ----------
  var SY = window.speechSynthesis, playing = false, timer = 0, runId = 0, RATES = [0.95, 1.2, 1.45, 0.8], RN = ["1×", "1.25×", "1.5×", "0.8×"], rate = Math.max(0, RATES.indexOf(+all.rate));
  function plain(html) { var d = document.createElement("div"); d.innerHTML = html; return (d.textContent || "").replace(/\s+/g, " ").trim(); }
  // The spoken explanation (v) is shown as the first paragraph too, unless the step text already says the same thing.
  function words(t) { return String(t || "").toLowerCase().split(/[^a-z0-9\u0900-\u097f]+/).filter(function (w) { return w.length > 3; }); }
  function same(S) { if (!S.v) return true; var b = words(plain(S.b || "")), v = {}; words(S.v).forEach(function (w) { v[w] = 1; }); var k = 0; b.forEach(function (w) { if (v[w]) k++; }); return b.length > 0 && k / b.length > 0.6; }
  function sayText(S) { return [S.h, S.v || "", same(S) && S.v ? "" : plain(S.b || ""), plain(S.note || "")].filter(Boolean).join(". ").replace(/→/g, " to ").replace(/≤/g, " at most ").replace(/≥/g, " at least ").replace(/×/g, " times ").replace(/\.\.+/g, "."); }
  function pickVoice(code) {
    var vs = SY.getVoices() || [], want = code === "hi" ? ["hi-IN", "hi"] : ["en-IN", "en-GB", "en-US", "en"];
    for (var i = 0; i < want.length; i++) for (var j = 0; j < vs.length; j++) if ((vs[j].lang || "").replace("_", "-").indexOf(want[i]) === 0) return vs[j];
    return null;
  }
  function sents(t) { return (String(t).match(/[^.!?।]+[.!?।]*/g) || [t]).map(function (x) { return x.trim(); }).filter(Boolean); }
  function clean(t) { return String(t).replace(/→/g, " to ").replace(/≤/g, " at most ").replace(/≥/g, " at least ").replace(/×/g, " times ").replace(/\.\.+/g, "."); }
  // What to read, in order, each with the element to highlight while it is read (heading, each sentence, each paragraph, the note).
  function readList(S) {
    var out = [], add = function (t, el) { sents(t).forEach(function (x) { if (/[A-Za-z\u0900-\u097f]{2}/.test(x)) out.push({ t: clean(x), el: el }); }); };
    add(S.h, $("sh"));
    var lead = $("sb").querySelector(".lead");
    if (S.v) { if (lead) [].forEach.call(lead.querySelectorAll(".snt"), function (sp) { if (/[A-Za-z\u0900-\u097f]{2}/.test(sp.textContent)) out.push({ t: clean(sp.textContent), el: sp }); }); else add(S.v, $("sb")); }
    if (!same(S) || !S.v) { var bb = $("sb").querySelector(".sbb"), blocks = bb ? bb.querySelectorAll("p,li,pre") : [];
      if (blocks.length) [].forEach.call(blocks, function (el) { add(el.textContent, el); }); else if (bb) add(bb.textContent, bb); }
    var nt = $("sb").querySelector(".note"); if (nt) add(nt.textContent, nt);
    return out;
  }
  function lightOff() { [].forEach.call(document.querySelectorAll(".speaking"), function (e) { e.classList.remove("speaking"); }); }
  function light(el) { lightOff(); if (!el) return; el.classList.add("speaking"); var r = el.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - 90) el.scrollIntoView({ block: "center", behavior: "smooth" }); }
  function chunks(t) { var out = [], parts = t.match(/[^.!?।]+[.!?।]*/g) || [t], cur = ""; parts.forEach(function (p) { if ((cur + p).length > 220 && cur) { out.push(cur); cur = p; } else cur += p; }); if (cur.trim()) out.push(cur); return out; }
  function speakStep() {
    if (!SY) return;
    var id = ++runId; SY.cancel(); clearTimeout(timer);
    var list = readList(Lx[lang].steps[step]), v = pickVoice(lang), i = 0;
    (function next() {
      if (id !== runId || !playing) return;
      if (i >= list.length) { lightOff(); timer = setTimeout(function () { if (id !== runId || !playing) return; if (step < Lx[lang].steps.length - 1) go(step + 1); else setPlay(false); }, 900); return; }
      var it = list[i++]; light(it.el);
      var u = new SpeechSynthesisUtterance(it.t), started = false, t0 = Date.now(); u.lang = lang === "hi" ? "hi-IN" : "en-IN"; if (v) u.voice = v; u.rate = RATES[rate];
      u.onstart = function () { started = true; };
      // Some browsers (and some in-app browsers) cannot speak: the sentence "ends" at once without starting.
      // Then stop and say so, instead of racing through the steps.
      u.onend = function () { if (id !== runId) return; if (!started && Date.now() - t0 < 400) { noVoice(); return; } next(); };
      u.onerror = function (e) { if (e && (e.error === "interrupted" || e.error === "canceled")) return; if (id === runId) noVoice(); };
      SY.speak(u);
    })();
  }
  function noVoice() {
    setPlay(false);
    var f = $("fsay"), m = lang === "hi" ? "यह ब्राउज़र पढ़कर नहीं सुना पा रहा है। Chrome या Edge में खोलें, आवाज़ चालू करें, या पाठ नीचे पढ़ें।" : "This browser cannot read aloud here. Open the lesson in Chrome or Edge, turn the sound on, or read the text below.";
    var n = $("sayerr"); if (!n) { n = document.createElement("p"); n.id = "sayerr"; n.className = "note"; n.setAttribute("role", "status"); $("sb").parentNode.insertBefore(n, $("dots")); }
    n.textContent = m;
  }
  function setPlay(on) {
    playing = !!on; var b = $("say"); if (b) { b.textContent = playing ? UI[lang].pause : UI[lang].play; b.setAttribute("aria-pressed", playing); }
    var n = $("sayerr"); if (playing && n) n.remove();
    if (playing) speakStep(); else { lightOff(); runId++; clearTimeout(timer); if (SY) SY.cancel(); }
  }
  function render() {
    var T = Lx[lang], U = UI[lang], S = T.steps[step], last = step === T.steps.length - 1;
    document.documentElement.lang = lang;
    document.title = T.title + " | Skill to Income Academy";
    $("ttl").textContent = T.title; $("crumb").innerHTML = '<a href="' + esc(back) + '">' + esc(T.crumb) + '</a> · <a href="../">' + (lang === "hi" ? "सभी पाठ" : "All lessons") + "</a>";
    $("codeh").textContent = T.codeh; $("homet").textContent = U.home;
    $("len").setAttribute("aria-pressed", lang === "en"); $("lhi").setAttribute("aria-pressed", lang === "hi");
    $("sno").textContent = U.step + " " + (step + 1) + " " + U.of + " " + T.steps.length;
    $("tag").textContent = U.tag[S.t] || ""; $("sh").textContent = S.h;
    // Lesson text is written by us in the lesson file (never by visitors), so it may hold simple <b>, <p> and <code> tags.
    $("sb").innerHTML = (same(S) ? "" : '<p class="lead">' + sents(S.v).map(function (x) { return '<span class="snt">' + esc(x) + "</span>"; }).join(" ") + "</p>") + '<div class="sbb">' + S.b + "</div>" + (S.note ? '<p class="note">' + S.note + "</p>" : "") +
      (last ? "<p>" + T.end + '</p><div class="done"><a href="' + esc(back) + '" id="prac">' + U.prac + '</a></div>' +
        (mine.done ? '<p class="fine">' + U.done + "</p>" : "") + takeHtml(U) : "");
    $("dots").innerHTML = T.steps.map(function (_, i) { return '<button type="button" aria-label="' + U.step + " " + (i + 1) + '"' + (i === step ? ' aria-current="step"' : "") + ' data-i="' + i + '">' + (i + 1) + "</button>"; }).join("");
    $("code").innerHTML = Lx.code.map(function (c, i) { return '<span class="' + ((S.line || api.P.line || []).indexOf(i + 1) >= 0 ? "hl" : "") + '">' + (esc(c) || " ") + "</span>"; }).join("");
    $("back").disabled = step === 0; $("back").textContent = U.back;
    $("next").textContent = last ? (mine.done ? U.again : U.fin) : U.next + T.steps[step + 1].h;
    var sb = $("say"); if (sb) { sb.textContent = playing ? U.pause : U.play; sb.title = U.playL; sb.setAttribute("aria-label", U.playL); }
    Lx.update(api);
    if (playing) speakStep();
    mine.step = step; all[Lx.id] = mine; all.lang = lang; save(all);
  }
  function go(i) { var n = Lx[lang].steps.length; step = Math.max(0, Math.min(n - 1, i)); if (Lx.onStep) Lx.onStep(api); render(); }
  $("dots").addEventListener("click", function (e) { var b = e.target.closest("button[data-i]"); if (b) go(+b.dataset.i); });
  $("next").addEventListener("click", function () {
    var n = Lx[lang].steps.length;
    if (step < n - 1) { go(step + 1); return; }
    if (!mine.done) { mine.done = true; render(); var p = $("prac"); if (p) p.focus(); return; }
    go(0);
  });
  var ZOOM = [1, 1.15, 1.3], zi = Math.max(0, ZOOM.indexOf(+all.zoom));
  function setZoom() { var m = document.querySelector("main.wrap"); if (m) m.style.zoom = ZOOM[zi] === 1 ? "" : String(ZOOM[zi]); var b = $("tsz"); if (b) { b.textContent = "A" + ["", "+", "++"][zi]; b.setAttribute("aria-label", (lang === "hi" ? "अक्षर का आकार " : "Text size ") + Math.round(ZOOM[zi] * 100) + "%"); } }
  if ($("tsz")) { $("tsz").hidden = false; $("tsz").addEventListener("click", function () { zi = (zi + 1) % ZOOM.length; all.zoom = ZOOM[zi]; save(all); setZoom(); }); setZoom(); }
  $("back").addEventListener("click", function () { go(step - 1); });
  if ($("say")) {
    if (!SY || typeof SpeechSynthesisUtterance !== "function") $("say").hidden = true;
    else {
      $("say").addEventListener("click", function () { setPlay(!playing); });
      var sp = $("spd");
      if (sp) { sp.hidden = false; sp.textContent = (lang === "hi" ? "आवाज़ की गति " : "Voice speed ") + RN[rate];
        sp.addEventListener("click", function () { rate = (rate + 1) % RATES.length; all.rate = RATES[rate]; save(all); sp.textContent = (lang === "hi" ? "आवाज़ की गति " : "Voice speed ") + RN[rate]; if (playing) speakStep(); }); }
      if (SY.onvoiceschanged !== undefined) SY.onvoiceschanged = function () {};
      addEventListener("pagehide", function () { SY.cancel(); });
    }
  }
  $("len").addEventListener("click", function () { lang = "en"; render(); });
  // A key press or click on the step buttons while listening keeps listening from the new step (render() speaks it).
  $("lhi").addEventListener("click", function () { if (Lx.hi) { lang = "hi"; render(); } });
  addEventListener("keydown", function (e) {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === "ArrowRight") $("next").click(); else if (e.key === "ArrowLeft" && step > 0) go(step - 1);
    else if ((e.key === "l" || e.key === "L") && $("say") && !$("say").hidden) setPlay(!playing);
  });
  $("homel").href = "../../";
  Lx.mount($("fig"), api);
  if (step >= Lx.en.steps.length) step = 0;
  if (Lx.onStep) Lx.onStep(api);
  render();
})();
