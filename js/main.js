/* Arielle Stevenson — Transit Portfolio
   Hero animation trigger, station tooltips, scroll reveals. */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------
     1. Hero line draw-in
     The .animate class starts the CSS draw sequence. Skipped entirely
     for reduced-motion users (lines render fully drawn).
  ------------------------------------------------------------------ */
  var heroVisual = document.getElementById("hero-visual");

  if (heroVisual && !prefersReducedMotion.matches) {
    // Add on the next frame so initial styles are committed first.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        heroVisual.classList.add("animate");
      });
    });
  }

  /* ------------------------------------------------------------------
     2. Station tooltips (hover + keyboard focus + tap)
  ------------------------------------------------------------------ */
  var tooltip = document.getElementById("hero-tooltip");
  var tooltipTitle = tooltip ? tooltip.querySelector(".tooltip-title") : null;
  var tooltipCopy = tooltip ? tooltip.querySelector(".tooltip-copy") : null;
  var stopLinks = Array.prototype.slice.call(document.querySelectorAll(".stop-link"));
  var activeStop = null;
  // Track which stop got a first tap on touch devices (tap once = tooltip,
  // tap again = follow the link).
  var touchArmedStop = null;

  function showTooltip(link) {
    if (!tooltip || !heroVisual) return;

    tooltipTitle.textContent = link.getAttribute("data-tip-title") || "";
    tooltipCopy.textContent = link.getAttribute("data-tip-copy") || "";
    tooltip.hidden = false;
    activeStop = link;
    link.setAttribute("aria-describedby", "hero-tooltip");

    var dot = link.querySelector(".stop-dot");
    var dotRect = (dot || link).getBoundingClientRect();
    var containerRect = heroVisual.getBoundingClientRect();
    var tipRect = tooltip.getBoundingClientRect();

    var centerX = dotRect.left + dotRect.width / 2 - containerRect.left;
    var left = centerX - tipRect.width / 2;
    left = Math.max(8, Math.min(left, containerRect.width - tipRect.width - 8));

    // Prefer above the stop; flip below if there isn't room.
    var top = dotRect.top - containerRect.top - tipRect.height - 16;
    var below = top < 0;
    if (below) {
      top = dotRect.bottom - containerRect.top + 16;
    }
    tooltip.classList.toggle("tooltip-below", below);

    tooltip.style.left = left + "px";
    tooltip.style.top = top + "px";
  }

  function hideTooltip() {
    if (!tooltip) return;
    tooltip.hidden = true;
    if (activeStop) {
      activeStop.removeAttribute("aria-describedby");
      activeStop = null;
    }
    touchArmedStop = null;
  }

  stopLinks.forEach(function (link) {
    link.addEventListener("mouseenter", function () {
      showTooltip(link);
    });

    link.addEventListener("mouseleave", function () {
      if (touchArmedStop !== link) hideTooltip();
    });

    link.addEventListener("focus", function () {
      showTooltip(link);
    });

    link.addEventListener("blur", function () {
      hideTooltip();
    });

    // Touch: first tap reveals the tooltip, second tap navigates.
    link.addEventListener("touchend", function (event) {
      if (touchArmedStop !== link) {
        event.preventDefault();
        showTooltip(link);
        touchArmedStop = link;
      }
      // Second tap: let the default anchor navigation happen.
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") hideTooltip();
  });

  // Tap anywhere else dismisses a touch-opened tooltip.
  document.addEventListener("touchstart", function (event) {
    if (touchArmedStop && !touchArmedStop.contains(event.target)) {
      hideTooltip();
    }
  });

  window.addEventListener("resize", function () {
    if (activeStop) showTooltip(activeStop);
  });

  /* ------------------------------------------------------------------
     3. Scroll reveals for below-the-fold sections
  ------------------------------------------------------------------ */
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
})();
