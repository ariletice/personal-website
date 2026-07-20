export function initProjectDetails() {
  const detailsList = document.querySelectorAll(".project-details");
  detailsList.forEach((details) => {
    details.addEventListener("toggle", () => {
      const summary = details.querySelector("summary");
      if (summary) {
        summary.setAttribute("aria-expanded", String(details.open));
      }
    });
  });
}
