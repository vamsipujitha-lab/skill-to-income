// Lesson library: search, "done" marks and "continue" from this browser's lesson progress (sti-lessons). Nothing leaves the browser.
(function () {
  "use strict";
  var all = {}; try { all = JSON.parse(localStorage.getItem("sti-lessons") || "{}") || {}; } catch (e) {}
  var cards = [].slice.call(document.querySelectorAll(".lcard")), cont = document.getElementById("cont"), best = null;
  cards.forEach(function (a) {
    var m = all[a.dataset.id], s = a.querySelector(".lst"); if (!m) return;
    if (m.done) { a.classList.add("done"); s.textContent = "✓ Done"; }
    else if (m.step > 0) { a.classList.add("going"); s.textContent = "Step " + (m.step + 1); if (!best) best = a; }
  });
  if (best) { cont.hidden = false; cont.innerHTML = '<a class="lcont" href="' + best.getAttribute("href") + '"><small>Continue where you left off</small><b></b></a>'; cont.querySelector("b").textContent = best.querySelector("b").textContent; }
  var q = document.getElementById("lq");
  q.addEventListener("input", function () {
    var t = q.value.trim().toLowerCase(), any = false;
    cards.forEach(function (a) { var hit = !t || a.textContent.toLowerCase().indexOf(t) >= 0; a.hidden = !hit; if (hit) any = true; });
    [].slice.call(document.querySelectorAll(".lgroup")).forEach(function (g) { g.hidden = !g.querySelector(".lcard:not([hidden])"); });
    document.getElementById("lnone").hidden = any;
  });
})();
