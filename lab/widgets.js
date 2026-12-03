// Test Lab widgets: each one practises a common (or tricky) automation problem. Dummy data only.
(function () {
  "use strict";
  var $ = LAB.$, $$ = LAB.$$, esc = LAB.esc;
  function on(id, ev, fn) { var el = document.getElementById(id); if (el) el.addEventListener(ev, fn); }

  // 1 text echo
  on("w-name", "input", function (e) { $("#name-echo").textContent = e.target.value; });
  // 2 checks
  function choices() { var c = $$("[data-testid^=cb-]").filter(function (x) { return x.checked; }).map(function (x) { return x.value; }); var r = ($("input[name=plan]:checked") || {}).value; $("#cb-out").textContent = (c.join(", ") || "no contact") + " · " + r; }
  $$("[data-testid^=cb-], input[name=plan]").forEach(function (x) { x.addEventListener("change", choices); }); choices();
  // 3 selects
  on("w-city", "change", function (e) { $("#city-out").textContent = e.target.value || "none"; });
  on("w-skills", "change", function (e) { var v = [].slice.call(e.target.selectedOptions).map(function (o) { return o.value; }); $("#skills-out").textContent = v.join(", ") || "none"; });
  // 4 custom dropdown
  var cdb = $("#cd-btn"), cdl = $("#cd-list");
  cdb.addEventListener("click", function () { var open = cdl.hidden; cdl.hidden = !open; cdb.setAttribute("aria-expanded", String(open)); });
  $$("#cd-list [role=option]").forEach(function (o) {
    function pick() { $("#cd-out").textContent = o.textContent; cdb.textContent = o.textContent + " ▾"; cdl.hidden = true; cdb.setAttribute("aria-expanded", "false"); }
    o.addEventListener("click", pick); o.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
  });
  // 5 slider
  on("w-range", "input", function (e) { $("#range-out").textContent = e.target.value; });
  // 6 upload
  on("w-file", "change", function (e) { var f = e.target.files[0]; $("#file-out").textContent = f ? f.name + " (" + f.size + " bytes)" : "nothing yet"; if (f) LAB.set(function (s) { s.uploaded = f.name; }); });
  // 7 download
  var dl = $("#dl"); dl.href = URL.createObjectURL(new Blob(["Test report\nPassed: 12\nFailed: 0\n"], { type: "text/plain" }));
  // 8 clicks
  on("dbl", "dblclick", function () { $("#click-out").textContent = "Double-clicked"; });
  on("rc", "contextmenu", function (e) { e.preventDefault(); $("#click-out").textContent = "Right-clicked"; });
  // 9 enabled later
  on("start3", "click", function () { var b = $("#later"); b.disabled = true; $("#later-out").textContent = "Wait..."; setTimeout(function () { b.disabled = false; $("#later-out").textContent = "Ready"; }, 3000); });
  on("later", "click", function () { $("#later-out").textContent = "Clicked after waiting"; });
  // 10 appears later
  on("show-late", "click", function () { var box = $("#late-box"); box.innerHTML = ""; setTimeout(function () { box.innerHTML = '<p class="ok" data-testid="late-message">Here I am!</p>'; }, 1000 + Math.floor(Math.random() * 3000)); });
  // 11 loading
  on("load-users", "click", function () {
    var a = $("#users-area"); a.innerHTML = '<div class="spinner" role="status" aria-label="Loading" data-testid="spinner"></div>';
    setTimeout(function () { a.innerHTML = '<ul data-testid="user-list"><li>Asha</li><li>Ravi</li><li>Meena</li><li>Kiran</li></ul>'; }, 2000);
  });
  // 12 table
  var DEPTS = ["QA", "Dev", "Data", "Ops"], NAMES = ["Asha", "Ravi", "Meena", "Kiran", "Arjun", "Divya", "Sanjay", "Pooja", "Vikram", "Lakshmi", "Rahul", "Neha", "Suresh", "Anita", "Manoj", "Priya", "Deepak", "Kavya", "Imran", "Sneha", "Gopal", "Ritu", "Naveen", "Swati"];
  var EMP = NAMES.map(function (n, i) { return { name: n, dept: DEPTS[i % 4], salary: 30000 + ((i * 7919) % 50) * 1000 }; });
  var ts = { q: "", key: "name", dir: 1, page: 1 };
  function drawTable() {
    var rows = EMP.filter(function (r) { return r.name.toLowerCase().indexOf(ts.q) >= 0; }).sort(function (a, b) { return (a[ts.key] > b[ts.key] ? 1 : a[ts.key] < b[ts.key] ? -1 : 0) * ts.dir; });
    var pages = Math.max(1, Math.ceil(rows.length / 5)); if (ts.page > pages) ts.page = pages;
    $("#emp-body").innerHTML = rows.slice((ts.page - 1) * 5, ts.page * 5).map(function (r) { return '<tr data-testid="emp-row"><td>' + esc(r.name) + "</td><td>" + r.dept + "</td><td>" + LAB.rupees(r.salary) + "</td></tr>"; }).join("") || '<tr><td colspan="3" data-testid="no-rows">No matching rows</td></tr>';
    $("#emp-pager").innerHTML = Array.from({ length: pages }, function (_, i) { return '<button type="button" class="ghost" data-page="' + (i + 1) + '"' + (i + 1 === ts.page ? ' aria-current="page"' : "") + ' data-testid="table-page-' + (i + 1) + '">' + (i + 1) + "</button>"; }).join("");
    $("#emp-count").textContent = rows.length + " people · page " + ts.page + " of " + pages;
  }
  on("t-search", "input", function (e) { ts.q = e.target.value.trim().toLowerCase(); ts.page = 1; drawTable(); });
  $$("[data-sort]").forEach(function (b) { b.addEventListener("click", function () { var k = b.dataset.sort; ts.dir = ts.key === k ? -ts.dir : 1; ts.key = k; drawTable(); }); });
  on("emp-pager", "click", function (e) { var b = e.target.closest("[data-page]"); if (b) { ts.page = +b.dataset.page; drawTable(); } });
  drawTable();
  // 13 modal
  on("open-modal", "click", function () { $("#modal").hidden = false; $("#m-no").focus(); });
  on("m-yes", "click", function () { $("#modal").hidden = true; $("#modal-out").textContent = "Account deleted (practice)"; });
  on("m-no", "click", function () { $("#modal").hidden = true; $("#modal-out").textContent = "Cancelled"; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("#modal").hidden) { $("#modal").hidden = true; $("#modal-out").textContent = "Cancelled"; } });
  // 14 alerts
  on("b-alert", "click", function () { alert("Hello from the Test Lab"); $("#alert-out").textContent = "Alert closed"; });
  on("b-confirm", "click", function () { $("#alert-out").textContent = confirm("Do you want to continue?") ? "Confirmed" : "Dismissed"; });
  on("b-prompt", "click", function () { var v = prompt("What is your name?"); $("#alert-out").textContent = v === null ? "Prompt dismissed" : "Hello, " + v; });
  // 15 toast
  on("b-toast", "click", function () { var t = $("#toast"); t.hidden = false; clearTimeout(t._t); t._t = setTimeout(function () { t.hidden = true; }, 3000); });
  // 16 menu
  $$(".drop a").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); $("#menu-out").textContent = a.textContent; }); });
  // 17 tabs
  $$("[role=tab]").forEach(function (t) { t.addEventListener("click", function () { $$("[role=tab]").forEach(function (x) { var on = x === t; x.setAttribute("aria-selected", String(on)); document.getElementById(x.getAttribute("aria-controls")).hidden = !on; }); }); });
  // 18 drag and drop
  var STEPS = ["1. Write the test case", "2. Find the locators", "3. Write the script", "4. Run it in CI", "5. Read the report"], order = [2, 4, 0, 3, 1];
  var list = $("#dnd"), dragI = null;
  function drawDnd() {
    list.innerHTML = order.map(function (k, i) { return '<li draggable="true" tabindex="0" data-i="' + i + '" data-testid="dnd-item-' + (k + 1) + '">' + esc(STEPS[k]) + "</li>"; }).join("");
    var ok = order.every(function (k, i) { return k === i; }); $("#dnd-out").textContent = ok ? "right" : "wrong"; $("#dnd-out").className = ok ? "ok" : "";
    if (ok) LAB.set(function (s) { s.dndDone = true; });
  }
  function move(a, b) { var x = order.splice(a, 1)[0]; order.splice(b, 0, x); drawDnd(); }
  list.addEventListener("dragstart", function (e) { var li = e.target.closest("li"); dragI = +li.dataset.i; e.dataTransfer.setData("text/plain", String(dragI)); });
  list.addEventListener("dragover", function (e) { e.preventDefault(); var li = e.target.closest("li"); $$("li", list).forEach(function (x) { x.classList.toggle("over", x === li); }); });
  list.addEventListener("drop", function (e) { e.preventDefault(); var li = e.target.closest("li"); if (li && dragI !== null) move(dragI, +li.dataset.i); dragI = null; });
  list.addEventListener("keydown", function (e) { var li = e.target.closest("li"); if (!li || !e.altKey) return; var i = +li.dataset.i; if (e.key === "ArrowUp" && i > 0) { move(i, i - 1); list.children[i - 1].focus(); } if (e.key === "ArrowDown" && i < order.length - 1) { move(i, i + 1); list.children[i + 1].focus(); } });
  drawDnd();
  // 21 shadow DOM
  if (!customElements.get("lab-card")) customElements.define("lab-card", class extends HTMLElement {
    connectedCallback() { if (this.shadowRoot) return; var r = this.attachShadow({ mode: "open" });
      r.innerHTML = '<style>div{border:1px solid #9aa7bb;border-radius:8px;padding:10px}button{font:inherit;font-weight:700;padding:6px 12px;border-radius:6px}</style><div><p>Inside the shadow root</p><button type="button" data-testid="shadow-btn">Subscribe</button> <span data-testid="shadow-out"></span></div>';
      var b = r.querySelector("button"), o = r.querySelector("span"); b.addEventListener("click", function () { o.textContent = "Subscribed"; LAB.set(function (s) { s.shadowDone = true; }); }); }
  });
  // 22 dynamic ids
  ["Save", "Edit", "Delete"].forEach(function (t) { var b = document.createElement("button"); b.type = "button"; b.className = "ghost"; b.id = "btn-" + Math.random().toString(36).slice(2, 8); b.textContent = t; b.dataset.testid = "dyn-" + t.toLowerCase(); b.addEventListener("click", function () { $("#dyn-out").textContent = t; }); $("#dyn").appendChild(b); });
  // 23 endless list
  var sc = $("#scroller"), n = 0;
  function more() { for (var i = 0; i < 20 && n < 100; i++) { n++; var d = document.createElement("div"); d.textContent = "Item " + n; d.dataset.testid = "scroll-item-" + n; sc.appendChild(d); } }
  sc.addEventListener("scroll", function () { if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 5) setTimeout(more, 400); });
  more();
  // 24 keyboard
  on("kb", "keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#kb-out").textContent = e.target.value; e.target.value = ""; } });
})();
