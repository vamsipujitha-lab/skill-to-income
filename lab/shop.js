// Test Lab shop: a small dummy store for automation practice. Hash routes: #/ #/p/<id> #/cart #/login #/checkout #/orders #/wishlist
// Everything is dummy and stays in this browser.
(function () {
  "use strict";
  var $ = LAB.$, esc = LAB.esc, R = LAB.rupees, view = $("#view");
  var CATS = { books: "Books", electronics: "Electronics", stationery: "Stationery", bags: "Bags" };
  var P = [
    ["Clean Code (book)", "books", 450, "📘", 4.6], ["Testing Basics Handbook", "books", 299, "📗", 4.2], ["Learn SQL in 30 Days", "books", 350, "📙", 4.4], ["Python for Beginners", "books", 399, "📕", 4.5], ["Design Patterns Guide", "books", 620, "📒", 4.1], ["Interview Prep Book", "books", 280, "📓", 3.9],
    ["Wireless Mouse", "electronics", 699, "🖱️", 4.3], ["USB-C Hub", "electronics", 1299, "🔌", 4.0], ["Mechanical Keyboard", "electronics", 2499, "⌨️", 4.7], ["Laptop Stand", "electronics", 899, "💻", 4.4], ["Earphones", "electronics", 999, "🎧", 3.8], ["Power Bank 10000mAh", "electronics", 1199, "🔋", 4.2],
    ["Notebook (pack of 3)", "stationery", 180, "🗒️", 4.5], ["Gel Pens (pack of 10)", "stationery", 120, "🖊️", 4.1], ["Sticky Notes", "stationery", 90, "📝", 4.0], ["Highlighters", "stationery", 150, "🖍️", 4.3], ["Desk Organiser", "stationery", 540, "🗂️", 3.7], ["Whiteboard (small)", "stationery", 760, "📋", 4.2],
    ["Laptop Backpack", "bags", 1499, "🎒", 4.6], ["Sling Bag", "bags", 799, "👜", 4.0], ["Tiffin Bag", "bags", 349, "🍱", 3.9], ["Travel Duffel", "bags", 1899, "🧳", 4.4], ["Laptop Sleeve", "bags", 650, "💼", 4.1], ["Water Bottle Bag", "bags", 220, "🧴", 3.6]
  ].map(function (p, i) { return { id: i + 1, name: p[0], cat: p[1], price: p[2], icon: p[3], rating: p[4], stock: i % 7 === 5 ? 0 : 3 + (i % 5) }; });
  var USERS = { "demo@lab.test": "ok", "locked@lab.test": "locked", "slow@lab.test": "slow" }, PASS = "Demo@1234";
  var st = LAB.get(); st.cart = st.cart || {}; st.wish = st.wish || []; st.orders = st.orders || []; st.view = st.view || { q: "", cat: "", sort: "", page: 1 };
  function save(fn) { st = LAB.set(function (s) { Object.assign(s, st); if (fn) fn(s);
    // challenge marks stay set once reached, so later steps (like placing the order) do not undo them
    var lines = Object.keys(s.cart || {}).length, sub = Object.keys(s.cart || {}).reduce(function (a, id) { var p = prod(id); return a + (p ? p.price * s.cart[id] : 0); }, 0);
    if (lines >= 3) s.cart3 = true; if (sub >= 1000 && sub <= 2000) s.totalHit = true; if (s.view && s.view.cat === "books" && s.view.sort === "price-asc") s.booksCheap = true; }); }
  function prod(id) { return P.filter(function (p) { return p.id === +id; })[0]; }
  function cartItems() { return Object.keys(st.cart).map(function (id) { return { p: prod(id), qty: st.cart[id] }; }).filter(function (x) { return x.p; }); }
  function totals() { var sub = cartItems().reduce(function (a, x) { return a + x.p.price * x.qty; }, 0), c = st.coupon || "", disc = c === "SAVE10" ? Math.round(sub * 0.1) : 0, ship = sub === 0 || c === "FREESHIP" || sub >= 2000 ? 0 : 49; return { sub: sub, disc: disc, ship: ship, total: sub - disc + ship }; }
  function badges() { $("#cart-count").textContent = cartItems().reduce(function (a, x) { return a + x.qty; }, 0); $("#wish-count").textContent = st.wish.length; $("#who").innerHTML = st.user ? 'Hi, <b data-testid="user-name">' + esc(st.user) + '</b> <button type="button" class="ghost" id="logout" data-testid="logout">Log out</button>' : '<a class="btn" href="#/login" data-testid="nav-login">Log in</a>'; }
  function stars(r) { return '<span aria-label="Rating ' + r + ' out of 5">★ ' + r + "</span>"; }
  function card(p) {
    return '<article class="prod" data-testid="product-card" data-id="' + p.id + '"><div class="pic" aria-hidden="true">' + p.icon + '</div><h3><a href="#/p/' + p.id + '" data-testid="product-name">' + esc(p.name) + '</a></h3><div class="row" style="justify-content:space-between"><span class="price" data-testid="product-price">' + R(p.price) + "</span>" + stars(p.rating) + "</div>" +
      (p.stock ? '<button type="button" data-add="' + p.id + '" data-testid="add-to-cart">Add to cart</button>' : '<button type="button" disabled data-testid="out-of-stock">Out of stock</button>') +
      '<button type="button" class="ghost" data-wish="' + p.id + '" data-testid="wishlist-toggle" aria-pressed="' + (st.wish.indexOf(p.id) >= 0) + '">' + (st.wish.indexOf(p.id) >= 0 ? "♥ In wishlist" : "♡ Wishlist") + "</button></article>";
  }
  function list() {
    var v = st.view;
    view.innerHTML = '<section class="panel"><div class="filters"><div><label for="q">Search</label><input id="q" type="search" data-testid="search-input" placeholder="Search products" value="' + esc(v.q) + '"></div><div><label for="cat">Category</label><select id="cat" data-testid="category-filter"><option value="">All</option>' + Object.keys(CATS).map(function (k) { return '<option value="' + k + '"' + (v.cat === k ? " selected" : "") + ">" + CATS[k] + "</option>"; }).join("") + '</select></div><div><label for="sort">Sort by</label><select id="sort" data-testid="sort-select"><option value="">Popular</option><option value="price-asc"' + (v.sort === "price-asc" ? " selected" : "") + '>Price: low to high</option><option value="price-desc"' + (v.sort === "price-desc" ? " selected" : "") + '>Price: high to low</option><option value="name"' + (v.sort === "name" ? " selected" : "") + ">Name A–Z</option></select></div></div></section><div id=\"results\"></div>";
    var res = $("#results");
    function draw() {
      res.innerHTML = '<div class="spinner" role="status" aria-label="Loading" data-testid="loading"></div>';
      setTimeout(function () {
        var q = v.q.trim().toLowerCase(), rows = P.filter(function (p) { return (!v.cat || p.cat === v.cat) && (!q || p.name.toLowerCase().indexOf(q) >= 0); });
        if (v.sort === "price-asc") rows.sort(function (a, b) { return a.price - b.price; }); else if (v.sort === "price-desc") rows.sort(function (a, b) { return b.price - a.price; }); else if (v.sort === "name") rows.sort(function (a, b) { return a.name.localeCompare(b.name); }); else rows.sort(function (a, b) { return b.rating - a.rating; });
        var pages = Math.max(1, Math.ceil(rows.length / 8)); if (v.page > pages) v.page = pages; save();
        res.innerHTML = '<p class="hint" data-testid="result-count">' + rows.length + " products · page " + v.page + " of " + pages + "</p>" + (rows.length ? '<div class="prods" data-testid="product-grid">' + rows.slice((v.page - 1) * 8, v.page * 8).map(card).join("") + "</div>" : '<p class="panel" data-testid="no-results">No products found. Try another search.</p>') +
          '<nav class="pager" aria-label="Pages">' + Array.from({ length: pages }, function (_, i) { return '<button type="button" class="ghost" data-page="' + (i + 1) + '" data-testid="page-' + (i + 1) + '"' + (i + 1 === v.page ? ' aria-current="page"' : "") + ">" + (i + 1) + "</button>"; }).join("") + "</nav>";
      }, 600);
    }
    $("#q").addEventListener("input", function (e) { v.q = e.target.value; v.page = 1; clearTimeout(this._t); this._t = setTimeout(draw, 300); });
    $("#cat").addEventListener("change", function (e) { v.cat = e.target.value; v.page = 1; draw(); });
    $("#sort").addEventListener("change", function (e) { v.sort = e.target.value; v.page = 1; draw(); });
    res.addEventListener("click", function (e) { var b = e.target.closest("[data-page]"); if (b) { v.page = +b.dataset.page; draw(); scrollTo(0, 0); } });
    draw();
  }
  function detail(id) {
    var p = prod(id); if (!p) { view.innerHTML = '<p class="panel" data-testid="not-found">Product not found. <a href="#/">Back to products</a></p>'; return; }
    view.innerHTML = '<article class="panel" data-testid="product-detail"><a href="#/" data-testid="back-to-list">← Back to products</a><div class="row" style="gap:16px;margin-top:10px"><div class="pic" style="font-size:64px" aria-hidden="true">' + p.icon + '</div><div><h2 data-testid="detail-name">' + esc(p.name) + '</h2><p class="price" data-testid="detail-price">' + R(p.price) + "</p><p>" + CATS[p.cat] + " · " + stars(p.rating) + ' · <span data-testid="stock">' + (p.stock ? p.stock + " in stock" : "Out of stock") + "</span></p>" +
      (p.stock ? '<label for="qty">Quantity</label><input id="qty" type="number" min="1" max="' + p.stock + '" value="1" data-testid="qty-input" style="max-width:120px"><p class="err" id="qty-err" data-testid="qty-error"></p><button type="button" id="add-detail" data-testid="add-to-cart-detail">Add to cart</button>' : "") + "</div></div></article>";
    var b = $("#add-detail"); if (b) b.addEventListener("click", function () { var q = +$("#qty").value; if (!(q >= 1 && q <= p.stock && Math.floor(q) === q)) { $("#qty-err").textContent = "Enter a quantity from 1 to " + p.stock; return; } st.cart[p.id] = Math.min(p.stock, (st.cart[p.id] || 0) + q); save(); badges(); toast("Added " + q + " × " + p.name); });
  }
  function cart() {
    var items = cartItems(), t = totals();
    if (!items.length) { view.innerHTML = '<section class="panel" data-testid="cart-empty"><h2>Your cart is empty</h2><a class="btn" href="#/">Shop now</a></section>'; return; }
    view.innerHTML = '<section class="panel"><h2>Cart</h2><div class="tablewrap" tabindex="0" role="region" aria-label="Cart"><table data-testid="cart-table"><thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Total</th><th></th></tr></thead><tbody>' + items.map(function (x) { return '<tr data-testid="cart-row" data-id="' + x.p.id + '"><td data-testid="cart-name">' + esc(x.p.name) + "</td><td>" + R(x.p.price) + '</td><td><div class="row"><button type="button" class="ghost" data-dec="' + x.p.id + '" aria-label="Fewer ' + esc(x.p.name) + '" data-testid="qty-minus">−</button><span data-testid="cart-qty">' + x.qty + '</span><button type="button" class="ghost" data-inc="' + x.p.id + '" aria-label="More ' + esc(x.p.name) + '" data-testid="qty-plus">+</button></div></td><td data-testid="line-total">' + R(x.p.price * x.qty) + '</td><td><button type="button" class="ghost" data-rm="' + x.p.id + '" data-testid="remove-item">Remove</button></td></tr>'; }).join("") + "</tbody></table></div>" +
      '<div class="row" style="margin-top:12px;align-items:flex-end"><div style="flex:1 1 200px"><label for="coupon">Coupon</label><input id="coupon" data-testid="coupon-input" value="' + esc(st.coupon || "") + '"></div><button type="button" id="apply" data-testid="apply-coupon">Apply</button></div><p class="err" id="coupon-msg" data-testid="coupon-message"></p>' +
      '<table style="max-width:360px;margin-top:8px"><tr><td>Subtotal</td><td data-testid="subtotal">' + R(t.sub) + "</td></tr><tr><td>Discount</td><td data-testid=\"discount\">− " + R(t.disc) + "</td></tr><tr><td>Delivery</td><td data-testid=\"delivery\">" + (t.ship ? R(t.ship) : "Free") + '</td></tr><tr><th>Total</th><th data-testid="total">' + R(t.total) + '</th></tr></table><p class="hint">Delivery is free above ₹2,000.</p><a class="btn" href="#/checkout" data-testid="checkout">Checkout</a></section>';
    $("#apply").addEventListener("click", function () { var c = $("#coupon").value.trim().toUpperCase(), m = $("#coupon-msg"); if (c === "SAVE10" || c === "FREESHIP") { st.coupon = c; save(function (s) { s.couponOk = c; }); cart(); badges(); var mm = $("#coupon-msg"); mm.className = "ok"; mm.textContent = "Coupon " + c + " applied"; } else { st.coupon = ""; save(function (s) { s.badCoupon = true; }); m.className = "err"; m.textContent = c ? "This coupon is not valid" : "Enter a coupon code"; } });
  }
  function login() {
    view.innerHTML = '<section class="panel" style="max-width:420px"><h2>Log in</h2><form id="lf" novalidate><label for="em">Email</label><input id="em" type="email" autocomplete="off" data-testid="email-input"><label for="pw">Password</label><input id="pw" type="password" autocomplete="off" data-testid="password-input"><p class="err" id="lerr" role="alert" data-testid="login-error"></p><button type="submit" id="lbtn" data-testid="login-button">Log in</button></form><p class="hint">Dummy accounts are listed on the <a href="../">Lab home</a> page. Never use a real password here.</p></section>';
    $("#lf").addEventListener("submit", function (e) {
      e.preventDefault(); var em = $("#em").value.trim().toLowerCase(), pw = $("#pw").value, err = $("#lerr");
      if (!em || !pw) { err.textContent = "Email and password are required"; return; }
      if (!USERS[em] || pw !== PASS) { err.textContent = "Email or password is wrong"; return; }
      if (USERS[em] === "locked") { err.textContent = "This account is locked"; save(function (s) { s.lockedSeen = true; }); return; }
      var done = function () { st.user = em.split("@")[0]; save(); badges(); location.hash = st.after || "#/"; st.after = ""; save(); };
      if (USERS[em] === "slow") { $("#lbtn").disabled = true; err.textContent = ""; $("#lbtn").textContent = "Logging in..."; setTimeout(done, 4000); } else done();
    });
  }
  function checkout() {
    if (!cartItems().length) { location.hash = "#/cart"; return; }
    if (!st.user) { st.after = "#/checkout"; save(); view.innerHTML = '<section class="panel" data-testid="login-needed"><p>Please log in to check out.</p><a class="btn" href="#/login">Log in</a></section>'; return; }
    var t = totals();
    view.innerHTML = '<section class="panel" style="max-width:560px"><h2>Checkout</h2><form id="cf" novalidate>' +
      f("fn", "Full name", "text", "name-field") + f("ph", "Mobile (10 digits)", "tel", "phone-field") + f("ad", "Address", "text", "address-field") + f("pin", "PIN code (6 digits)", "text", "pin-field") +
      '<fieldset style="border:0;padding:0;margin:8px 0"><legend style="font-weight:700">Payment</legend><div class="inline"><label><input type="radio" name="pay" value="upi" data-testid="pay-upi"> UPI</label><label><input type="radio" name="pay" value="card" data-testid="pay-card"> Card</label><label><input type="radio" name="pay" value="cod" data-testid="pay-cod"> Cash on delivery</label></div><p class="err" id="e-pay" data-testid="pay-error"></p></fieldset>' +
      '<label class="inline" style="font-weight:400"><input type="checkbox" id="terms" data-testid="terms-checkbox"> I agree to the practice terms</label><p class="err" id="e-terms" data-testid="terms-error"></p><p><b>To pay: <span data-testid="checkout-total">' + R(t.total) + '</span></b></p><button type="submit" data-testid="place-order">Place order</button></form></section>';
    function f(id, l, type, tid) { return '<label for="' + id + '">' + l + '</label><input id="' + id + '" type="' + type + '" data-testid="' + tid + '"><p class="err" id="e-' + id + '" data-testid="' + tid.replace("-field", "-error") + '"></p>'; }
    $("#cf").addEventListener("submit", function (e) {
      e.preventDefault(); var ok = true;
      function chk(id, test, msg) { var good = test($("#" + id).value.trim()); $("#e-" + id).textContent = good ? "" : msg; if (!good) ok = false; }
      chk("fn", function (v) { return v.length >= 3; }, "Enter your full name (3 letters or more)");
      chk("ph", function (v) { return /^[6-9]\d{9}$/.test(v); }, "Enter a 10-digit mobile number starting with 6, 7, 8 or 9");
      chk("ad", function (v) { return v.length >= 10; }, "Enter your full address (10 characters or more)");
      chk("pin", function (v) { return /^[1-9]\d{5}$/.test(v); }, "Enter a 6-digit PIN code");
      var pay = (document.querySelector("input[name=pay]:checked") || {}).value; $("#e-pay").textContent = pay ? "" : "Choose a payment method"; if (!pay) ok = false;
      $("#e-terms").textContent = $("#terms").checked ? "" : "Please accept the terms"; if (!$("#terms").checked) ok = false;
      if (!ok) { var first = document.querySelector(".err:not(:empty)"); if (first) first.previousElementSibling && first.previousElementSibling.focus && first.previousElementSibling.focus(); return; }
      var id = "ORD-" + (100000 + Math.floor(Math.random() * 900000)), tt = totals();
      st.orders.unshift({ id: id, items: cartItems().map(function (x) { return { id: x.p.id, name: x.p.name, qty: x.qty, price: x.p.price }; }), total: tt.total, coupon: st.coupon || "", pay: pay, at: new Date().toISOString() });
      st.cart = {}; st.coupon = ""; save(); badges();
      view.innerHTML = '<section class="panel" data-testid="order-success"><h2 class="ok">Order placed</h2><p>Your order number is <b data-testid="order-id">' + id + '</b>. Total paid: <b data-testid="order-total">' + R(tt.total) + '</b>.</p><a class="btn" href="#/orders" data-testid="see-orders">See my orders</a></section>';
    });
  }
  function orders() {
    view.innerHTML = '<section class="panel"><h2>My orders</h2>' + (st.orders.length ? '<div class="tablewrap" tabindex="0" role="region" aria-label="My orders"><table data-testid="orders-table"><thead><tr><th>Order</th><th>Items</th><th>Payment</th><th>Total</th></tr></thead><tbody>' + st.orders.map(function (o) { return '<tr data-testid="order-row"><td>' + o.id + "</td><td>" + o.items.map(function (i) { return esc(i.name) + " × " + i.qty; }).join(", ") + "</td><td>" + { upi: "UPI", card: "Card", cod: "Cash on delivery" }[o.pay] + "</td><td>" + R(o.total) + "</td></tr>"; }).join("") + "</tbody></table></div>" : '<p data-testid="no-orders">No orders yet.</p>') + "</section>";
  }
  function wishlist() {
    var ps = st.wish.map(prod).filter(Boolean);
    view.innerHTML = '<section class="panel"><h2>Wishlist</h2>' + (ps.length ? '<div class="prods">' + ps.map(card).join("") + "</div>" : '<p data-testid="wishlist-empty">Your wishlist is empty.</p>') + "</section>";
  }
  function toast(t) { var el = $("#shop-toast"); if (!el) { el = document.createElement("div"); el.className = "toast"; el.id = "shop-toast"; el.setAttribute("role", "status"); el.dataset.testid = "toast"; document.body.appendChild(el); } el.textContent = t; el.hidden = false; clearTimeout(el._t); el._t = setTimeout(function () { el.hidden = true; }, 2500); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add],[data-wish],[data-inc],[data-dec],[data-rm],#logout"); if (!a) return;
    if (a.id === "logout") { st.user = ""; save(); badges(); location.hash = "#/"; return; }
    if (a.dataset.add) { var p = prod(a.dataset.add); st.cart[p.id] = Math.min(p.stock, (st.cart[p.id] || 0) + 1); save(); badges(); toast("Added " + p.name); }
    if (a.dataset.wish) { var id = +a.dataset.wish, i = st.wish.indexOf(id); if (i >= 0) { st.wish.splice(i, 1); save(function (s) { s.wishRemoved = true; }); } else { st.wish.push(id); save(); } badges(); route(); }
    if (a.dataset.inc) { var q = prod(a.dataset.inc); st.cart[q.id] = Math.min(q.stock, st.cart[q.id] + 1); save(); badges(); cart(); }
    if (a.dataset.dec) { var d = a.dataset.dec; st.cart[d]--; if (st.cart[d] <= 0) delete st.cart[d]; save(); badges(); cart(); }
    if (a.dataset.rm) { delete st.cart[a.dataset.rm]; save(); badges(); cart(); }
  });
  function route() {
    var h = location.hash.replace(/^#/, "") || "/", m;
    if ((m = /^\/p\/(\d+)$/.exec(h))) detail(m[1]); else if (h === "/cart") cart(); else if (h === "/login") login(); else if (h === "/checkout") checkout(); else if (h === "/orders") orders(); else if (h === "/wishlist") wishlist(); else list();
  }
  addEventListener("hashchange", route); badges(); route();
})();
