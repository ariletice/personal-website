export function initTicker() {
  const ticker = document.querySelector(".ticker");
  if (!ticker) return;

  // The ticker is a plain anchor, so click/keyboard activation already
  // navigates to #resume with no JS required. This module only wires up
  // the readable-first, motion-on-interaction affordances.
  ticker.addEventListener("mouseenter", () => ticker.classList.add("is-active"));
  ticker.addEventListener("mouseleave", () => ticker.classList.remove("is-active"));
}
