// Animated pictures for our lessons. A "scene" is a list of nodes (boxes, circles, labels) and edges (arrows between nodes).
// Nodes keep their key from step to step, so when a step changes, each box glides to its new place, new boxes fade in and
// old ones fade out. Everything is drawn from the lesson's own data (never from visitors).
//   ANIM.stage(el) -> {show(scene), set(scene, progress)}   (set() is used to record videos frame by frame)
//   ANIM.h.*  helpers that build parts of a scene: row, col, list, tree, grid, graph, text, box
(function () {
  "use strict";
  var W = 480, DUR = 520, SVGNS = "http://www.w3.org/2000/svg";
  var reduce = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function merge(parts) { var s = { nodes: [], edges: [], h: 0 }; parts.forEach(function (p) { if (!p) return; s.nodes = s.nodes.concat(p.nodes || []); s.edges = s.edges.concat(p.edges || []); if (p.h) s.h = Math.max(s.h, p.h); }); return s; }
  function scene() { var s = merge([].slice.call(arguments)); s.nodes.forEach(function (n) { s.h = Math.max(s.h, n.y + (n.h || 30) + 8); }); return s; }

  function stage(host) {
    host.innerHTML = '<div class="anst"><div class="anin"><svg class="aned" xmlns="' + SVGNS + '"><defs><marker id="anar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs><g></g></svg></div></div>';
    var outer = host.firstChild, inner = outer.firstChild, svg = inner.firstChild, eg = svg.lastChild, els = {}, cur = { nodes: [], edges: [], h: 200 }, raf = 0, curH = 200;
    function fit() { var s = (outer.clientWidth || W) / W; inner.style.transform = "scale(" + s + ")"; outer.style.height = Math.ceil(curH * s) + "px"; }
    if (typeof ResizeObserver === "function") new ResizeObserver(fit).observe(outer);
    function nodeEl(n) {
      var d = els[n.k];
      if (!d) { d = document.createElement("div"); d.dataset.k = n.k; inner.appendChild(d); els[n.k] = d; }
      var cls = "an an-" + (n.s || "box") + " " + (n.c || "");
      if (d.className !== cls) d.className = cls;
      var html = esc(n.t) + (n.sub != null ? '<small class="an-sub">' + esc(n.sub) + "</small>" : "");
      if (d._h !== html) { d.innerHTML = html; d._h = html; }
      return d;
    }
    function center(n) { return [n.x + (n.w || 40) / 2, n.y + (n.h || 40) / 2]; }
    // point where the line from a's centre towards b leaves a's shape
    function exit(n, toward) {
      var c = center(n), dx = toward[0] - c[0], dy = toward[1] - c[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
      if (n.s === "circle") { var r = (n.w || 40) / 2 + 2; return [c[0] + dx / L * r, c[1] + dy / L * r]; }
      var hw = (n.w || 40) / 2 + 2, hh = (n.h || 40) / 2 + 2, k = Math.min(hw / Math.abs(dx || 1e-6), hh / Math.abs(dy || 1e-6));
      return [c[0] + dx * k, c[1] + dy * k];
    }
    function draw(from, to, p) {
      var t = ease(p), fm = {}, tm = {}, all = {};
      from.nodes.forEach(function (n) { fm[n.k] = n; all[n.k] = 1; });
      to.nodes.forEach(function (n) { tm[n.k] = n; all[n.k] = 1; });
      var pos = {};
      Object.keys(all).forEach(function (k) {
        var a = fm[k], b = tm[k], n = b || a, d = nodeEl(b || a), o;
        var x = a && b ? lerp(a.x, b.x, t) : n.x, y = a && b ? lerp(a.y, b.y, t) : n.y, w = a && b ? lerp(a.w || 40, b.w || 40, t) : n.w || 40, h = a && b ? lerp(a.h || 40, b.h || 40, t) : n.h || 40;
        o = a && b ? 1 : b ? t : 1 - t;
        if (!b && p >= 1) { d.remove(); delete els[k]; return; }
        d.style.cssText = "left:" + x.toFixed(1) + "px;top:" + y.toFixed(1) + "px;width:" + w.toFixed(1) + "px;height:" + h.toFixed(1) + "px;opacity:" + o.toFixed(3) + (b && !a ? ";transform:scale(" + (0.85 + 0.15 * t).toFixed(3) + ")" : "");
        if (b) pos[k] = { x: x, y: y, w: w, h: h, s: n.s };
      });
      // edges: drawn between the current (moving) node positions
      var fe = {}; from.edges.forEach(function (e) { fe[e.a + ">" + e.b] = 1; });
      var out = "";
      to.edges.forEach(function (e) {
        var A = pos[e.a], B = pos[e.b]; if (!A || !B) return;
        var p1 = exit(A, center(B)), p2 = exit(B, center(A)), op = fe[e.a + ">" + e.b] ? 1 : t;
        out += '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" class="ae ' + (e.c || "") + '" opacity="' + op.toFixed(3) + '"' + (e.dir === false ? "" : ' marker-end="url(#anar)"') + "/>";
        if (e.t != null) out += '<text x="' + ((p1[0] + p2[0]) / 2 + 4).toFixed(1) + '" y="' + ((p1[1] + p2[1]) / 2 - 4).toFixed(1) + '" class="ael" opacity="' + op.toFixed(3) + '">' + esc(e.t) + "</text>";
      });
      eg.innerHTML = out;
      curH = lerp(from.h || to.h, to.h, t); svg.setAttribute("width", W); svg.setAttribute("height", Math.ceil(curH)); fit();
    }
    var shown = cur, fraf = 0, ftimer = 0;
    // "Look here": after a step changes, boxes that are new or changed glow twice, and new arrows carry a moving dot
    // from start to end, so the eye goes straight to what this step is about.
    function changed(from, to) {
      var fm = {}; from.nodes.forEach(function (n) { fm[n.k] = n; });
      var fe = {}; from.edges.forEach(function (e) { fe[e.a + ">" + e.b] = e.c || ""; });
      return { nodes: to.nodes.filter(function (n) { var a = fm[n.k]; return n.s !== "label" && (!a || a.t !== n.t || a.c !== n.c || a.sub !== n.sub); }).map(function (n) { return n.k; }),
        edges: to.edges.filter(function (e) { return fe[e.a + ">" + e.b] !== (e.c || ""); }) };
    }
    function look(ch) {
      clearTimeout(ftimer); cancelAnimationFrame(fraf);
      Object.keys(els).forEach(function (k) { els[k].classList.remove("an-look"); });
      if (!from0) return;
      ch.nodes.forEach(function (k) { if (els[k]) { void els[k].offsetWidth; els[k].classList.add("an-look"); } });
      ftimer = setTimeout(function () { Object.keys(els).forEach(function (k) { els[k].classList.remove("an-look"); }); }, 1700);
      if (!ch.edges.length) return;
      var lines = [].slice.call(eg.querySelectorAll("line.ae")), dots = [], t0 = performance.now(), RUN = 2100, ONE = 900;
      ch.edges.forEach(function (e) {
        var i = shown.edges.filter(function (x) { return pos0[x.a] && pos0[x.b]; }).indexOf(e), L = lines[i]; if (!L) return;
        var c = document.createElementNS(SVGNS, "circle"); c.setAttribute("r", "6"); c.setAttribute("class", "aflow " + (e.c || "")); eg.appendChild(c);
        dots.push({ c: c, x1: +L.getAttribute("x1"), y1: +L.getAttribute("y1"), x2: +L.getAttribute("x2"), y2: +L.getAttribute("y2") });
      });
      (function tick(now) {
        var el = now - t0, q = (el % ONE) / ONE;
        dots.forEach(function (d) { d.c.setAttribute("cx", (d.x1 + (d.x2 - d.x1) * q).toFixed(1)); d.c.setAttribute("cy", (d.y1 + (d.y2 - d.y1) * q).toFixed(1)); d.c.setAttribute("opacity", (q < 0.85 ? 1 : (1 - q) / 0.15).toFixed(2)); });
        if (el < RUN) fraf = requestAnimationFrame(tick); else dots.forEach(function (d) { d.c.remove(); });
      })(t0);
    }
    var from0 = false, pos0 = {};
    return {
      show: function (sc) {
        cancelAnimationFrame(raf); clearTimeout(ftimer); cancelAnimationFrame(fraf); var from = shown; shown = sc;
        var ch = changed(from, sc); from0 = from.nodes.length > 0 && !reduce;
        pos0 = {}; sc.nodes.forEach(function (n) { pos0[n.k] = 1; });
        if (reduce || !from.nodes.length) { draw(from, sc, 1); look(ch); return; }
        var t0 = performance.now();
        (function tick(now) { var p = Math.min(1, (now - t0) / DUR); draw(from, sc, p); if (p < 1) raf = requestAnimationFrame(tick); else look(ch); })(t0);
      },
      set: function (from, to, p) { cancelAnimationFrame(raf); shown = to; draw(from || { nodes: [], edges: [], h: to.h }, to, p); }
    };
  }

  // ---------- helpers that build scene parts ----------
  var CW = 48, GAP = 8;
  var h = {
    // a centred line of text
    note: function (k, y, t, c) { return { nodes: [{ k: k, s: "label", x: 0, y: y, w: W, h: 22, t: t, c: "an-title an-center " + (c || "") }] }; },
    text: function (k, x, y, t, c, w) { return { nodes: [{ k: k, s: "label", x: x, y: y, w: w || 200, h: 24, t: t, c: c || "" }] }; },
    box: function (k, x, y, t, o) { o = o || {}; return { nodes: [{ k: k, s: o.s || "box", x: x, y: y, w: o.w || CW, h: o.h || CW, t: t, c: o.c || "", sub: o.sub }] }; },
    // A row of cells. o: {x, y, keys, cls:{i:c}, ptr:{name:index}, idx:true|false, w, title}
    row: function (vals, o) {
      o = o || {}; var w = o.w || CW, g = o.gap == null ? GAP : o.gap, x0 = o.x == null ? Math.round((W - (vals.length * (w + g) - g)) / 2) : o.x, y = o.y == null ? 56 : o.y, kp = o.kp || "r", nodes = [];
      if (o.note) nodes.push({ k: kp + ":note", s: "label", x: 0, y: y + (o.h || w) + 30, w: W, h: 22, t: o.note, c: "an-title an-center" });
      if (o.title) nodes.push({ k: kp + ":title", s: "label", x: 0, y: y - 46, w: 480, h: 22, t: o.title, c: "an-title an-center" });
      vals.forEach(function (v, i) {
        var key = o.keys ? kp + ":" + o.keys[i] : kp + ":" + i, x = x0 + i * (w + g);
        nodes.push({ k: key, s: "box", x: x, y: y, w: w, h: o.h || w, t: v, c: (o.cls && o.cls[i]) || "" });
        if (o.idx !== false) nodes.push({ k: kp + ":i" + i, s: "label", x: x, y: y - 20, w: w, h: 16, t: (o.base || 0) + i, c: "an-idx" });
      });
      var pl = {};
      Object.keys(o.ptr || {}).forEach(function (name) {
        var i = o.ptr[name]; if (i == null || i < -1 || i > vals.length) return; var n = pl[i] = (pl[i] || 0) + 1;
        nodes.push({ k: kp + ":p:" + name, s: "label", x: x0 + i * (w + g) - 12, y: y + (o.h || w) + 3 + (n - 1) * 19, w: w + 24, h: 18, t: "▲ " + name, c: "an-ptr" });
      });
      return { nodes: nodes };
    },
    // memory boxes: items [key, name, value, address, class]; name under the box, address above
    mem: function (items, o) {
      o = o || {}; var w = o.w || 84, g = o.gap == null ? 14 : o.gap, x0 = o.x == null ? Math.round((W - (items.length * (w + g) - g)) / 2) : o.x, y = o.y == null ? 60 : o.y, nodes = [];
      items.forEach(function (it, i) { var x = x0 + i * (w + g);
        nodes.push({ k: "m:" + it[0], s: "box", x: x, y: y, w: w, h: o.h || 48, t: it[2], c: "wide " + (it[4] || ""), sub: it[3] });
        if (it[1] != null) nodes.push({ k: "m:" + it[0] + ":n", s: "label", x: x - 10, y: y + (o.h || 48) + 4, w: w + 20, h: 20, t: it[1], c: "an-ptr" }); });
      if (o.title) nodes.push({ k: "m:title:" + (o.kp || ""), s: "label", x: 0, y: y - 48, w: W, h: 22, t: o.title, c: "an-title an-center" });
      return { nodes: nodes };
    },
    // a console / terminal box showing program output
    out: function (text, o) { o = o || {}; return { nodes: [{ k: o.k || "console" + (o.y == null ? 200 : o.y), s: "box", x: o.x == null ? 20 : o.x, y: o.y == null ? 200 : o.y, w: o.w || 440, h: o.h || 44, t: text, c: "code console " + (o.c || "") }] }; },
    // x that centres a row of n cells
    cx: function (n, w, g) { w = w || CW; g = g == null ? GAP : g; return Math.round((W - (n * (w + g) - g)) / 2); },
    // where cell i of a row is (for arrows)
    cellX: function (i, o) { o = o || {}; return (o.x == null ? 10 : o.x) + i * ((o.w || CW) + (o.gap == null ? GAP : o.gap)); },
    // vertical stack, bottom at y; top item highlighted
    col: function (vals, o) {
      o = o || {}; var x = o.x == null ? 180 : o.x, bottom = o.y == null ? 260 : o.y, w = o.w || 120, hh = o.h || 34, kp = o.kp || "c", nodes = [];
      vals.forEach(function (v, i) { nodes.push({ k: o.keys ? kp + ":" + o.keys[i] : kp + ":" + v + ":" + i, s: "box", x: x, y: bottom - (i + 1) * (hh + 4), w: w, h: hh, t: v, c: (o.cls && o.cls[i]) || (i === vals.length - 1 && o.top !== false ? "hit" : "") }); });
      if (o.title) nodes.push({ k: kp + ":title", s: "label", x: x - 40, y: bottom + 6, w: w + 80, h: 20, t: o.title, c: "an-title an-center" });
      return { nodes: nodes };
    },
    // linked list: items [{k, t, c}] laid out left to right with arrows
    list: function (items, o) {
      o = o || {}; var x0 = o.x == null ? 10 : o.x, y = o.y == null ? 60 : o.y, w = o.w || 50, g = o.gap || 30, nodes = [], edges = [];
      items.forEach(function (it, i) { nodes.push({ k: "n:" + it.k, s: "box", x: it.x != null ? it.x : x0 + i * (w + g), y: it.y != null ? it.y : y, w: w, h: 40, t: it.t, c: it.c || "", sub: it.sub }); });
      (o.links || items.map(function (it, i) { return i < items.length - 1 ? [it.k, items[i + 1].k] : null; })).forEach(function (l) { if (l) edges.push({ a: "n:" + l[0], b: "n:" + l[1], c: l[2] || "" }); });
      if (o.nullEnd !== false && items.length) { var last = items[items.length - 1]; nodes.push({ k: "n:null", s: "label", x: (last.x != null ? last.x : x0 + (items.length - 1) * (w + g)) + w + 8, y: (last.y != null ? last.y : y) + 10, w: 40, h: 20, t: "null", c: "an-idx" }); }
      return { nodes: nodes, edges: edges };
    },
    // binary tree from an array in level order (null = empty). o: {cls:{index:c}, keys}
    tree: function (arr, o) {
      o = o || {}; var nodes = [], edges = [], top = o.y == null ? 20 : o.y, lv = o.lv || 70, R = o.r || 40;
      arr.forEach(function (v, i) {
        if (v == null) return; var d = Math.floor(Math.log2(i + 1)), pos = i + 1 - Math.pow(2, d), span = W / Math.pow(2, d);
        var key = "t:" + (o.keys ? o.keys[i] : i);
        nodes.push({ k: key, s: "circle", x: span * pos + span / 2 - R / 2, y: top + d * lv, w: R, h: R, t: v, c: (o.cls && o.cls[i]) || "" });
        if (i > 0 && arr[Math.floor((i - 1) / 2)] != null) edges.push({ a: "t:" + (o.keys ? o.keys[Math.floor((i - 1) / 2)] : Math.floor((i - 1) / 2)), b: key, dir: false, c: (o.ecls && o.ecls[i]) || "" });
      });
      return { nodes: nodes, edges: edges };
    },
    // graph from {name:[x,y]} and [[a,b,label]]
    graph: function (pos, list, o) {
      o = o || {}; var nodes = [], edges = [];
      Object.keys(pos).forEach(function (k) { nodes.push({ k: "g:" + k, s: "circle", x: pos[k][0] - 20, y: pos[k][1] - 20, w: 40, h: 40, t: k, c: (o.cls && o.cls[k]) || "", sub: o.sub && o.sub[k] }); });
      list.forEach(function (e) { edges.push({ a: "g:" + e[0], b: "g:" + e[1], t: e[2], dir: !!o.dir, c: (o.ecls && o.ecls[e[0] + e[1]]) || "" }); });
      return { nodes: nodes, edges: edges };
    },
    // 2D grid. o: {x,y,w,cls:{"r,c":c}, rowLab, colLab}
    grid: function (m, o) {
      o = o || {}; var x0 = o.x == null ? 30 : o.x, y0 = o.y == null ? 30 : o.y, w = o.w || 40, g = 4, nodes = [], kp = o.kp || "m";
      m.forEach(function (row, r) { row.forEach(function (v, c) { nodes.push({ k: kp + ":" + r + "," + c, s: "box", x: x0 + c * (w + g), y: y0 + r * (w + g), w: w, h: w, t: v, c: (o.cls && o.cls[r + "," + c]) || "" }); }); });
      (o.colLab || []).forEach(function (t, c) { nodes.push({ k: kp + ":cl" + c, s: "label", x: x0 + c * (w + g), y: y0 - 18, w: w, h: 14, t: t, c: "an-idx" }); });
      (o.rowLab || []).forEach(function (t, r) { nodes.push({ k: kp + ":rl" + r, s: "label", x: x0 - 34, y: y0 + r * (w + g) + w / 2 - 8, w: 30, h: 16, t: t, c: "an-idx an-right" }); });
      return { nodes: nodes };
    }
  };
  window.ANIM = { stage: stage, scene: scene, h: h, W: W };
})();
