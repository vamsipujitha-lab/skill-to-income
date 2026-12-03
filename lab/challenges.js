// Test Lab challenges: each one reads what happened in the shop or on the widgets page (saved in this browser)
// and shows Passed or Not yet. Students assert the status in their own tests.
(function () {
  "use strict";
  var s = LAB.get(), orders = s.orders || [];
  var C = [
    ["Log in as the demo user", "Shop", "Log in with demo@lab.test. Assert the greeting shows the user name.", s.user === "demo"],
    ["See the locked-user error", "Shop", "Try locked@lab.test and assert the error message.", !!s.lockedSeen],
    ["Show Books, cheapest first", "Shop", "Filter by Books and sort by price low to high. Assert the first price is the lowest.", !!s.booksCheap],
    ["Fill the cart", "Shop", "Add 3 different products to the cart.", !!s.cart3],
    ["Hit a total", "Shop", "Make the cart subtotal between ₹1,000 and ₹2,000.", !!s.totalHit],
    ["Use a coupon", "Shop", "Apply SAVE10 and check the discount is 10% of the subtotal.", s.couponOk === "SAVE10"],
    ["Catch a wrong coupon", "Shop", "Apply a coupon that does not exist and assert the error.", !!s.badCoupon],
    ["Wishlist add and remove", "Shop", "Add 2 products to the wishlist, then remove one.", !!s.wishRemoved && (s.wish || []).length >= 1],
    ["Pay on delivery", "Shop", "Place an order paid by Cash on delivery.", orders.some(function (o) { return o.pay === "cod"; })],
    ["Two of the same", "Shop", "Place an order with 2 units of one product.", orders.some(function (o) { return o.items.some(function (i) { return i.qty >= 2; }); })],
    ["Drag into order", "Widgets", "Drag the 5 steps on the widgets page (widget 18) into the right order.", !!s.dndDone],
    ["Reach inside", "Widgets", "Click Subscribe inside the shadow DOM (widget 21) and pay inside the iframe (widget 19).", !!s.shadowDone && !!s.framePaid]
  ];
  var done = 0;
  document.getElementById("chlist").innerHTML = C.map(function (c, i) {
    if (c[3]) done++;
    return '<section class="panel ch" data-testid="challenge-' + (i + 1) + '"><span class="badge">' + (i + 1) + '</span><div><h2>' + LAB.esc(c[0]) + ' <span class="badge">' + c[1] + '</span></h2><p>' + LAB.esc(c[2]) + '</p></div><span class="st ' + (c[3] ? "pass" : "todo") + '" data-testid="ch-' + (i + 1) + '-status">' + (c[3] ? "Passed" : "Not yet") + "</span></section>";
  }).join("");
  document.getElementById("done-count").textContent = done;
  document.getElementById("total-count").textContent = C.length;
})();
