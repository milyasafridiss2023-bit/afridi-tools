/* Subpage mobile menu (external for CSP: no inline scripts) */
(function () {
  var btn = document.querySelector(".menu-btn");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var n = document.querySelector(".nav-links");
    if (!n) return;
    var o = n.classList.toggle("open");
    btn.setAttribute("aria-expanded", o ? "true" : "false");
  });
})();
