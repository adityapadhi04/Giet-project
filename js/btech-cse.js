// GIET University — B.Tech CSE Programme Page (Vanilla JS, zero external libraries)
document.addEventListener("DOMContentLoaded", () => {
  initSmoothScroll();
  initCurriculumTabs();
  initSubnavHighlight();
  initMobileApplyBar();
});

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initSmoothScroll() {
  const header = document.getElementById("site-header");
  const subnav = document.querySelector(".subnav-bar");

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();

      const headerHeight = header ? header.offsetHeight : 0;
      const subnavHeight = subnav ? subnav.offsetHeight : 0;
      const targetY =
        targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - subnavHeight - 12;

      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    });
  });
}

function initCurriculumTabs() {
  const tabs = Array.from(document.querySelectorAll('.tablist [role="tab"]'));
  const panels = Array.from(document.querySelectorAll('.tabs-shell [role="tabpanel"]'));

  if (tabs.length === 0 || panels.length === 0) return;

  function activateTab(tab, moveFocus = false) {
    const targetId = tab.getAttribute("aria-controls");

    tabs.forEach((item) => {
      const isSelected = item === tab;
      item.setAttribute("aria-selected", String(isSelected));
      item.setAttribute("tabindex", isSelected ? "0" : "-1");
    });

    panels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });

    if (moveFocus) tab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));

    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });
}

function initSubnavHighlight() {
  const links = Array.from(document.querySelectorAll(".subnav-link"));
  if (links.length === 0) return;

  const sections = links
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return { link, el: id ? document.getElementById(id) : null };
    })
    .filter((item) => item.el !== null);

  function setActive(activeLink) {
    links.forEach((link) => {
      const active = link === activeLink;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });

    if (activeLink && typeof activeLink.scrollIntoView === "function") {
      activeLink.scrollIntoView({
        inline: "nearest",
        block: "nearest",
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  }

  links.forEach((link) => {
    link.addEventListener("click", () => setActive(link));
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const match = sections.find((item) => item.el === entry.target);
        if (match) setActive(match.link);
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((item) => observer.observe(item.el));
}

function initMobileApplyBar() {
  const bar = document.getElementById("mobile-apply-bar");
  const banner = document.getElementById("programme-banner");
  const finalCta = document.getElementById("final-cta");
  const footer = document.getElementById("footer-contact");

  if (!bar || !banner) return;

  let passedBanner = false;
  let nearBottom = false;
  const visibleBlockers = new Set();

  function updateVisibility() {
    const isPhone = window.innerWidth < 896;
    bar.hidden = !(isPhone && passedBanner && !nearBottom);
  }

  const bannerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        passedBanner = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
        updateVisibility();
      });
    },
    { threshold: 0 }
  );
  bannerObserver.observe(banner);

  const bottomObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleBlockers.add(entry.target);
        else visibleBlockers.delete(entry.target);
      });
      nearBottom = visibleBlockers.size > 0;
      updateVisibility();
    },
    { threshold: 0.05 }
  );

  if (finalCta) bottomObserver.observe(finalCta);
  if (footer) bottomObserver.observe(footer);

  window.addEventListener("resize", updateVisibility);
  updateVisibility();
}
