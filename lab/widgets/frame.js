// Inside the iframe: accept a dummy 16-digit number. Nothing is sent anywhere.
document.getElementById("pay").addEventListener("click", function () {
  var v = document.getElementById("card").value.replace(/\s/g, ""), o = document.getElementById("pay-out");
  if (/^\d{16}$/.test(v)) { o.className = "ok"; o.textContent = "Payment done (practice)"; try { var s = JSON.parse(localStorage.getItem("sti-lab") || "{}"); s.framePaid = true; localStorage.setItem("sti-lab", JSON.stringify(s)); } catch (e) {} }
  else { o.className = "err"; o.textContent = "Enter 16 digits"; }
});
if (location.hash === "#newtab") { document.querySelector("h1").textContent = "Help: how to use the Test Lab"; document.title = "Help | Skill to Income Test Lab"; }
