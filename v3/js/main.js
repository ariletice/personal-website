import { initHeroAnimation } from "./modules/heroAnimation.js";
import { initTooltips } from "./modules/tooltip.js";
import { initTicker } from "./modules/ticker.js";
import { initScrollReveal } from "./modules/scrollReveal.js";
import { initNav } from "./modules/nav.js";
import { initProjectDetails } from "./modules/projectDetails.js";

document.addEventListener("DOMContentLoaded", () => {
  initHeroAnimation();
  initTooltips();
  initTicker();
  initScrollReveal();
  initNav();
  initProjectDetails();
});
