// Skill to Income Test Lab: shared helpers. All data is dummy and stays in this browser (localStorage).
(function () {
  "use strict";
  var KEY = "sti-lab";
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  window.LAB = {
    get: load,
    set: function (fn) { var s = load(); fn(s); save(s); return s; },
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} },
    esc: function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); },
    rupees: function (n) { return "₹" + Number(n).toLocaleString("en-IN"); },
    $: function (s, r) { return (r || document).querySelector(s); },
    $$: function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  };
  // "Reset lab data" buttons on every page
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-reset]");
    if (!b) return;
    LAB.reset();
    location.reload();
  });
})();
