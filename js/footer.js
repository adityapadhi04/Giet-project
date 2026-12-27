// GIET University — Shared Footer Interactions & Placeholder Link Guard
document.addEventListener("DOMContentLoaded", () => {
  initPlaceholderLinks();
  initFooterAccordions();
  initLegalSeparators();
  initBackToTop();
});

function initPlaceholderLinks() {
  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.setAttribute("data-verify", "true");
    link.setAttribute("aria-disabled", "true");
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href="#"]');
    if (!link) return;
    event.preventDefault();
  });
}

function footerPrefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initFooterAccordions() {
  const buttons = Array.from(document.querySelectorAll(".footer-acc-btn"));
  if (buttons.length === 0) return;

  const mobileQuery = window.matchMedia("(max-width: 39.99rem)");

  function syncPanels() {
    const isMobile = mobileQuery.matches;
    buttons.forEach((btn) => {
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      if (isMobile) {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        panel.hidden = !expanded;
      } else {
        panel.hidden = false;
      }
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!mobileQuery.matches) return;
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      const nextExpanded = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(nextExpanded));
      panel.hidden = !nextExpanded;
    });
  });

  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", syncPanels);
  } else {
    window.addEventListener("resize", syncPanels);
  }

  syncPanels();
}

function initLegalSeparators() {
  const list = document.querySelector(".footer-legal-list");
  if (!list) return;

  const items = Array.from(list.children);
  if (items.length === 0) return;

  function updateSeparators() {
    let prevTop = null;
    items.forEach((item, index) => {
      const top = item.offsetTop;
      const isLineStart = index === 0 || (prevTop !== null && top > prevTop + 2);
      item.classList.toggle("is-line-start", isLineStart);
      prevTop = top;
    });
  }

  if (typeof ResizeObserver === "function") {
    const ro = new ResizeObserver(updateSeparators);
    ro.observe(list);
  }
  window.addEventListener("resize", updateSeparators);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateSeparators);
  }
  updateSeparators();
}

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: footerPrefersReducedMotion() ? "auto" : "smooth",
    });
  });
}
