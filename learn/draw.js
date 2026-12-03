// Small drawing helpers shared by our lessons. Everything here is built from the lesson's own data (never from visitors).
window.DRAW = {
  esc: function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); },
  // A row of boxes. cls: {index: "in"|"out"|"win"|"hit"|"bad"|"cur" (space separated)}, ptr: {index: "label"}
  cells: function (vals, cls, ptr, idx) {
    var e = this.esc; cls = cls || {}; ptr = ptr || {};
    return '<div class="cells">' + vals.map(function (v, i) {
      return '<div class="cell ' + (cls[i] || "") + '">' + (idx === false ? "" : "<small>" + i + "</small>") + "<b>" + e(v) + '</b><span class="ptr">' + e(ptr[i] || "") + "</span></div>";
    }).join("") + "</div>";
  },
  // Classes for a range lo..hi as "in", everything else "out", plus extra marks
  range: function (n, lo, hi, extra) { var c = {}; for (var i = 0; i < n; i++) c[i] = i >= lo && i <= hi ? "in" : "out"; for (var k in (extra || {})) c[k] = (c[k] === "out" ? "" : c[k] + " ") + extra[k]; return c; },
  ptrs: function (list) { var p = {}; list.forEach(function (x) { if (x[0] == null) return; p[x[0]] = p[x[0]] ? p[x[0]] + " " + x[1] : x[1]; }); return p; }
};
