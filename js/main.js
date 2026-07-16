/* Arielle Stevenson — Transit Portfolio
   Video hero controls and scroll reveals. */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------
     1. Video hero: pause/play toggle, reduced-motion, autoplay fallback
  ------------------------------------------------------------------ */
  var video = document.getElementById("hero-video");
  var toggle = document.getElementById("video-toggle");
  var videoHero = video ? video.closest(".video-hero") : null;

  function setPausedState(paused) {
    if (!videoHero || !toggle) return;
    videoHero.classList.toggle("is-paused", paused);
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.setAttribute("aria-label", paused ? "Play background video" : "Pause background video");
  }

  if (video && toggle) {
    if (prefersReducedMotion.matches) {
      // Reduced motion: never autoplay; the poster frame shows instead.
      video.removeAttribute("autoplay");
      video.pause();
      setPausedState(true);
    } else {
      // Some browsers ignore the muted attribute for autoplay unless the
      // property is also set; others (e.g. iOS Low Power Mode) block
      // autoplay entirely — fall back to the paused/poster state.
      video.muted = true;
      var playAttempt = video.play();
      if (playAttempt && typeof playAttempt.catch === "function") {
        playAttempt.catch(function () {
          setPausedState(true);
        });
      }
    }

    toggle.addEventListener("click", function () {
      if (video.paused) {
        video.play();
        setPausedState(false);
      } else {
        video.pause();
        setPausedState(true);
      }
    });
  }

  /* ------------------------------------------------------------------
     2. Scroll reveals for below-the-fold sections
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
