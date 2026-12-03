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
      prac: "Practise questions on this topic", ret: "Back to the course", again: "Start again", home: "Skill to Income Academy", done: "✓ You finished this lesson." },
    hi: { back: "← पीछे", next: "आगे: ", fin: "पूरा करें", step: "चरण", of: "में से", tag: { c: "विचार", t: "खुद आज़माएँ", k: "मुख्य बात" },
      prac: "इस टॉपिक के सवालों का अभ्यास", ret: "कोर्स पर वापस", again: "फिर से शुरू करें", home: "Skill to Income Academy", done: "✓ आपने यह पाठ पूरा कर लिया।" }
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
  function render() {
    var T = Lx[lang], U = UI[lang], S = T.steps[step], last = step === T.steps.length - 1;
    document.documentElement.lang = lang;
    document.title = T.title + " | Skill to Income Academy";
    $("ttl").textContent = T.title; $("crumb").innerHTML = '<a href="' + esc(back) + '">' + esc(T.crumb) + "</a>";
    $("codeh").textContent = T.codeh; $("homet").textContent = U.home;
    $("len").setAttribute("aria-pressed", lang === "en"); $("lhi").setAttribute("aria-pressed", lang === "hi");
    $("sno").textContent = U.step + " " + (step + 1) + " " + U.of + " " + T.steps.length;
    $("tag").textContent = U.tag[S.t] || ""; $("sh").textContent = S.h;
    // Lesson text is written by us in the lesson file (never by visitors), so it may hold simple <b>, <p> and <code> tags.
    $("sb").innerHTML = S.b + (S.note ? '<p class="note">' + S.note + "</p>" : "") +
      (last ? "<p>" + T.end + '</p><div class="done"><a href="' + esc(back) + '" id="prac">' + U.prac + '</a></div>' +
        (mine.done ? '<p class="fine">' + U.done + "</p>" : "") : "");
    $("dots").innerHTML = T.steps.map(function (_, i) { return '<button type="button" aria-label="' + U.step + " " + (i + 1) + '"' + (i === step ? ' aria-current="step"' : "") + ' data-i="' + i + '">' + (i + 1) + "</button>"; }).join("");
    $("code").innerHTML = Lx.code.map(function (c, i) { return '<span class="' + ((S.line || api.P.line || []).indexOf(i + 1) >= 0 ? "hl" : "") + '">' + (esc(c) || " ") + "</span>"; }).join("");
    $("back").disabled = step === 0; $("back").textContent = U.back;
    $("next").textContent = last ? (mine.done ? U.again : U.fin) : U.next + T.steps[step + 1].h;
    Lx.update(api);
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
  $("back").addEventListener("click", function () { go(step - 1); });
  $("len").addEventListener("click", function () { lang = "en"; render(); });
  $("lhi").addEventListener("click", function () { if (Lx.hi) { lang = "hi"; render(); } });
  addEventListener("keydown", function (e) {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === "ArrowRight") $("next").click(); else if (e.key === "ArrowLeft" && step > 0) go(step - 1);
  });
  $("homel").href = "../../";
  Lx.mount($("fig"), api);
  if (step >= Lx.en.steps.length) step = 0;
  if (Lx.onStep) Lx.onStep(api);
  render();
})();
