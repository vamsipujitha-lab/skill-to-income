// Text size chosen on the Me page (sti-zoom), applied before the page draws.
(function(){try{var z=+localStorage.getItem("sti-zoom");if(z===1.15||z===1.3)document.documentElement.style.setProperty("--zoom",String(z))}catch(e){}})();
// Loads first. Two jobs for students on slow or broken internet:
// 1. If a part of the site fails to download, show a clear message with a Reload button instead of a blank page.
// 2. On the real website, register sw.js so pages already opened also work offline and on very weak signal.
(function () {
  "use strict";
  var failed = [];
  addEventListener("error", function (e) {
    var t = e && e.target;
    if (t && (t.tagName === "SCRIPT" || (t.tagName === "LINK" && t.rel === "stylesheet"))) failed.push(t.src || t.href || "");
  }, true);
  function problem() {
    var v = document.getElementById("view");
    if (!v || document.getElementById("bootfail")) return;
    var boot = document.getElementById("boot");
    if (boot) boot.remove();
    var box = document.createElement("div");
    box.id = "bootfail";
    box.className = "bootfail";
    box.setAttribute("role", "alert");
    var p = document.createElement("p");
    p.textContent = "Part of the site did not load. This usually means the internet is slow or dropped for a moment.";
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = "Reload the page";
    b.addEventListener("click", function () { location.reload(); });
    box.appendChild(p); box.appendChild(b);
    v.insertBefore(box, v.firstChild);
  }
  addEventListener("load", function () {
    var ready = typeof route === "function" && typeof SYL === "object" && typeof studyActs === "function" && typeof renderMe === "function";
    var boot = document.getElementById("boot");
    if (boot && ready) boot.remove();
    if (failed.length || !ready) problem();
    var local = location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if ("serviceWorker" in navigator && (location.protocol === "https:" || local)) {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
  });
})();
