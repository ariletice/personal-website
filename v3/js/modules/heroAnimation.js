const PREFERS_REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");

export function initHeroAnimation() {
  const visual = document.getElementById("hero-visual");
  if (!visual) return;

  const scenicPath = visual.querySelector("#scenic-path");
  const expressPath = visual.querySelector("#express-path");

  if (PREFERS_REDUCED_MOTION.matches) {
    visual.classList.add("is-scenic-drawing", "is-express-drawing", "is-drawn");
    return;
  }

  let hasRun = false;

  const runSequence = () => {
    if (hasRun) return;
    hasRun = true;

    // 1. Scenic route draws in first.
    requestAnimationFrame(() => {
      visual.classList.add("is-scenic-drawing");
    });

    const scenicDuration = getTransitionMs(scenicPath) || 1600;

    // 2. Throughline draws in beneath it once the scenic line finishes,
    //    which also triggers the staggered stop reveal.
    window.setTimeout(() => {
      visual.classList.add("is-express-drawing");

      const expressDuration = getTransitionMs(expressPath) || 900;

      // 3. Once the throughline has drawn, allow the transfer-point pulse.
      window.setTimeout(() => {
        visual.classList.add("is-drawn");
      }, expressDuration + 250);
    }, scenicDuration * 0.55);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runSequence();
          observer.disconnect();
        }
      });
    },
    { threshold: 0.2 }
  );

  observer.observe(visual);
}

function getTransitionMs(el) {
  if (!el) return 0;
  const raw = getComputedStyle(el).transitionDuration.split(",")[0].trim();
  if (!raw) return 0;
  const numeric = parseFloat(raw);
  if (Number.isNaN(numeric)) return 0;
  return raw.endsWith("ms") ? numeric : numeric * 1000;
}
