(function () {
  "use strict";

  function closeAll(except) {
    document.querySelectorAll(".gs-nav-toggle").forEach(function (btn) {
      if (btn === except) return;
      btn.setAttribute("aria-expanded", "false");
      var nav = btn.closest(".gs-nav");
      var panel = nav && nav.querySelector(".gs-mobile-panel");
      if (panel) panel.classList.remove("gs-open");
    });
  }

  document.querySelectorAll(".gs-nav-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var nav = btn.closest(".gs-nav");
      var panel = nav && nav.querySelector(".gs-mobile-panel");
      var isOpen = btn.getAttribute("aria-expanded") === "true";
      closeAll(btn);
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
      if (panel) panel.classList.toggle("gs-open", !isOpen);
    });
  });

  // close the mobile menu on Escape or when a link inside it is clicked
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll(null);
  });
  document.querySelectorAll(".gs-mobile-panel a").forEach(function (a) {
    a.addEventListener("click", function () {
      closeAll(null);
    });
  });

  // collapse the mobile menu automatically if the viewport grows past the breakpoint
  window.addEventListener("resize", function () {
    if (window.innerWidth > 1200) closeAll(null);
  });
})();
