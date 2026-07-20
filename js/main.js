/* Arielle Stevenson — Transit Portfolio
   Scroll reveals + experience accordion. */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mobileQuery = window.matchMedia("(max-width: 768px)");

  var revealTargets = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (el) {
      el.classList.add("visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Experience accordion ---------- */
  var nodes = Array.prototype.slice.call(document.querySelectorAll(".exp-node"));

  function setNodeOpen(node, open) {
    var toggle = node.querySelector(".exp-toggle");
    var details = node.querySelector(".exp-details");
    if (!toggle || !details) return;

    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      details.removeAttribute("hidden");
      node.classList.add("is-open");
    } else {
      details.setAttribute("hidden", "");
      node.classList.remove("is-open");
    }
  }

  function closeOtherNodes(except) {
    nodes.forEach(function (node) {
      if (node !== except) setNodeOpen(node, false);
    });
  }

  nodes.forEach(function (node) {
    var toggle = node.querySelector(".exp-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", function () {
      var willOpen = toggle.getAttribute("aria-expanded") !== "true";
      if (willOpen && mobileQuery.matches) {
        closeOtherNodes(node);
      }
      setNodeOpen(node, willOpen);
    });
  });
})();
