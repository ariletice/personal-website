export function initTooltips() {
  const triggers = document.querySelectorAll("[data-tip-title]");
  if (!triggers.length) return;

  const tooltip = document.createElement("div");
  tooltip.className = "tooltip-card";
  tooltip.setAttribute("role", "tooltip");
  tooltip.innerHTML = `<span class="tooltip-title"></span><span class="tooltip-copy"></span>`;
  document.body.appendChild(tooltip);

  const titleEl = tooltip.querySelector(".tooltip-title");
  const copyEl = tooltip.querySelector(".tooltip-copy");

  let activeTrigger = null;

  const show = (trigger) => {
    activeTrigger = trigger;
    titleEl.textContent = trigger.dataset.tipTitle || "";
    copyEl.textContent = trigger.dataset.tipCopy || "";
    tooltip.classList.add("is-visible");
    position(trigger);
  };

  const hide = (trigger) => {
    if (trigger && trigger !== activeTrigger) return;
    tooltip.classList.remove("is-visible");
    activeTrigger = null;
  };

  const position = (trigger) => {
    const rect = trigger.getBoundingClientRect();
    const tipRect = tooltip.getBoundingClientRect();
    const margin = 12;

    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - tipRect.width - margin));

    let top = rect.top - tipRect.height - margin;
    if (top < margin) {
      top = rect.bottom + margin;
    }

    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("mouseenter", () => show(trigger));
    trigger.addEventListener("mouseleave", () => hide(trigger));
    trigger.addEventListener("focus", () => show(trigger));
    trigger.addEventListener("blur", () => hide(trigger));
    trigger.addEventListener(
      "touchstart",
      () => {
        show(trigger);
        window.setTimeout(() => hide(trigger), 1800);
      },
      { passive: true }
    );
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      hide(activeTrigger);
    }
  });

  window.addEventListener(
    "scroll",
    () => {
      if (activeTrigger) position(activeTrigger);
    },
    { passive: true }
  );
  window.addEventListener("resize", () => {
    if (activeTrigger) position(activeTrigger);
  });
}
