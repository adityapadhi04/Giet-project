import { animate, stagger, createTimeline } from "https://cdn.jsdelivr.net/npm/animejs/+esm";
import { SCHOOLS, PROGRAMMES } from "./programmes.js";
import { ALUMNI } from "./alumni.js";

// GIET Website Redesign — Interactive Controls & Anime.js Animations
document.addEventListener("DOMContentLoaded", () => {
  initProgrammeFinder();
  initAlumniSlider();
  initEventsSlider();
  initHeroEntrance();
  initScrollAnimations();
  initCardHover();
  initSmoothScroll();
});

function initHeroEntrance() {
  const hero = document.querySelector(".hero-content");
  if (!hero) return;

  const tl = createTimeline({ defaults: { ease: "outCubic", duration: 650 } });
  tl.add(".hero-eyebrow", { y: [18, 0], opacity: [0, 1] })
    .add(".hero-title", { y: [24, 0], opacity: [0, 1] }, "-=420")
    .add(".hero-summary", { y: [20, 0], opacity: [0, 1] }, "-=420")
    .add(".hero-content .btn", { scale: [0.92, 1], opacity: [0, 1], duration: 450 }, "-=320");
}

function initScrollAnimations() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  // 1. Staggered card grids & section headers
  const gridObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const section = entry.target;

        const headingBits = section.querySelectorAll(".section-kicker, .section-heading");
        if (headingBits.length) {
          animate(headingBits, {
            y: [20, 0],
            opacity: [0, 1],
            delay: stagger(80),
            duration: 550,
            ease: "outCubic",
          });
        }

        const cards = section.querySelectorAll(".card");
        if (cards.length) {
          animate(cards, {
            y: [32, 0],
            opacity: [0, 1],
            delay: stagger(90),
            duration: 650,
            ease: "outCubic",
          });
        }

        obs.unobserve(section);
      });
    },
    { threshold: 0.15 }
  );

  document
    .querySelectorAll("#programmes, #news, #campus-life, #events, #explore")
    .forEach((section) => gridObserver.observe(section));

  // 2. Split banners (#admissions & #placements) sliding in from opposite sides
  const bannerObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const banner = entry.target;
        const isReversed = banner.classList.contains("split-banner-reverse");
        const media = banner.querySelector(".split-media");
        const panel = banner.querySelector(".split-panel");

        if (media) {
          animate(media, {
            x: [isReversed ? 40 : -40, 0],
            opacity: [0, 1],
            duration: 750,
            ease: "outCubic",
          });
        }
        if (panel) {
          animate(panel, {
            x: [isReversed ? -40 : 40, 0],
            opacity: [0, 1],
            duration: 750,
            delay: 120,
            ease: "outCubic",
          });
        }

        obs.unobserve(banner);
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll(".split-banner").forEach((b) => bannerObserver.observe(b));
}

function initCardHover() {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      animate(card, { y: -6, duration: 250, ease: "outCubic" });
    });
    card.addEventListener("mouseleave", () => {
      animate(card, { y: 0, duration: 300, ease: "outCubic" });
    });
  });
}

const PROGRAMME_ICONS = {
  code: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  engineering: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  aero: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
  science: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/></svg>',
  management: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
  agriculture: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
  health: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
  humanities: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
};

const PREVIEW_COUNT = 4;

const TOGGLE_ARROWS = {
  down: '<span class="finder-toggle-icon" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span>',
  up: '<span class="finder-toggle-icon" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg></span>',
};

function initProgrammeFinder() {
  const tabs = Array.from(document.querySelectorAll('.finder-tablist [role="tab"]'));
  const panel = document.getElementById("programme-panel");
  const chipsContainer = document.getElementById("school-chips");
  const countEl = document.getElementById("programme-count");
  const liveEl = document.getElementById("programme-live");
  const grid = document.getElementById("programme-grid");
  const toggleWrap = document.getElementById("programme-toggle-wrap");
  const toggleBtn = document.getElementById("programme-toggle");
  const headingEl = document.getElementById("programmes-heading");
  const emptyBox = document.getElementById("programme-empty");
  const emptyText = document.getElementById("programme-empty-text");
  const resetBtn = document.getElementById("reset-school-filter");

  if (!tabs.length || !panel || !chipsContainer || !countEl || !grid || !emptyBox || !toggleWrap || !toggleBtn) {
    return;
  }

  let activeLevel = "undergraduate";
  let activeSchool = "all";
  let isExpanded = false;

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function getFilteredProgrammes() {
    return PROGRAMMES.filter(
      (item) => item.level === activeLevel && (activeSchool === "all" || item.school === activeSchool)
    );
  }

  function createProgrammeCard(item) {
    const card = document.createElement("article");
    card.className = "programme-card";

    const top = document.createElement("div");
    top.className = "programme-card-top";

    const iconWrap = document.createElement("span");
    iconWrap.className = "programme-icon";
    iconWrap.setAttribute("aria-hidden", "true");
    iconWrap.innerHTML = PROGRAMME_ICONS[item.icon] || PROGRAMME_ICONS.engineering;

    const degree = document.createElement("span");
    degree.className = "programme-degree";
    degree.textContent = item.degree;

    top.append(iconWrap, degree);

    const title = document.createElement("h3");
    title.className = "programme-card-title";
    title.textContent = item.name;

    const school = document.createElement("p");
    school.className = "programme-card-school";
    school.textContent = item.school;
    if (item.schoolVerify) {
      card.dataset.verify = "true";
    }

    const link = document.createElement("a");
    link.className = "card-link";
    link.href = item.url;
    link.textContent = "Learn more";
    if (item.url === "#") {
      link.dataset.verify = "true";
      link.setAttribute("aria-disabled", "true");
    }

    card.append(top, title, school, link);
    return card;
  }

  function updateToggleButton(total) {
    if (total <= PREVIEW_COUNT) {
      toggleWrap.hidden = true;
      toggleBtn.setAttribute("aria-expanded", "false");
      return;
    }

    toggleWrap.hidden = false;
    toggleBtn.setAttribute("aria-expanded", String(isExpanded));

    if (isExpanded) {
      toggleBtn.innerHTML = `<span>Show fewer</span>${TOGGLE_ARROWS.up}`;
    } else {
      toggleBtn.innerHTML = `<span>Show all ${total} programmes</span>${TOGGLE_ARROWS.down}`;
    }
  }

  function announceStatus(total, shown) {
    if (!liveEl) return;
    if (total === 0) {
      liveEl.textContent = "No programmes found for this filter.";
    } else if (total <= PREVIEW_COUNT || isExpanded) {
      liveEl.textContent = `Showing all ${total} ${total === 1 ? "programme" : "programmes"}.`;
    } else {
      liveEl.textContent = `Showing ${shown} of ${total} programmes.`;
    }
  }

  function buildSchoolChips() {
    chipsContainer.replaceChildren();
    const chipItems = [{ value: "all", label: "All" }, ...SCHOOLS.map((s) => ({ value: s, label: s }))];

    chipItems.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "school-chip";
      btn.dataset.school = item.value;
      btn.textContent = item.label;
      btn.setAttribute("aria-pressed", String(item.value === activeSchool));
      btn.addEventListener("click", () => {
        activeSchool = item.value;
        isExpanded = false;
        updateChipStates();
        renderProgrammes({ announce: true });
      });
      chipsContainer.appendChild(btn);
    });
  }

  function updateChipStates() {
    chipsContainer.querySelectorAll(".school-chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.school === activeSchool));
    });
  }

  function activateTab(tab, moveFocus = false) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.setAttribute("tabindex", selected ? "0" : "-1");
    });
    panel.setAttribute("aria-labelledby", tab.id);
    activeLevel = tab.dataset.level || "undergraduate";
    isExpanded = false;
    if (moveFocus) tab.focus();
    renderProgrammes({ announce: true });
  }

  function renderProgrammes({ announce = false, animateNew = false } = {}) {
    const filtered = getFilteredProgrammes();
    const total = filtered.length;
    countEl.textContent = `${total} ${total === 1 ? "programme" : "programmes"}`;

    if (total === 0) {
      grid.replaceChildren();
      grid.hidden = true;
      toggleWrap.hidden = true;
      toggleBtn.setAttribute("aria-expanded", "false");
      emptyBox.hidden = false;
      const activeTab = tabs.find((t) => t.dataset.level === activeLevel);
      const levelName = activeTab ? activeTab.textContent.trim() : activeLevel;
      if (emptyText) {
        emptyText.textContent = `No ${levelName} programmes listed under ${activeSchool}. Try another school or view all.`;
      }
      if (announce) announceStatus(0, 0);
      return;
    }

    emptyBox.hidden = true;
    grid.hidden = false;

    const visibleItems = isExpanded ? filtered : filtered.slice(0, PREVIEW_COUNT);
    const fragment = document.createDocumentFragment();
    visibleItems.forEach((item) => {
      fragment.appendChild(createProgrammeCard(item));
    });

    grid.replaceChildren(fragment);
    updateToggleButton(total);

    if (animateNew && isExpanded && !prefersReducedMotion()) {
      const extraCards = Array.from(grid.children).slice(PREVIEW_COUNT);
      if (extraCards.length > 0) {
        animate(extraCards, {
          opacity: [0, 1],
          y: [16, 0],
          duration: 340,
          delay: stagger(25),
          ease: "outCubic",
        });
      }
    }

    if (announce) {
      announceStatus(total, visibleItems.length);
    }
  }

  toggleBtn.addEventListener("click", () => {
    const willExpand = !isExpanded;
    isExpanded = willExpand;

    renderProgrammes({ announce: true, animateNew: willExpand });

    if (!willExpand && headingEl) {
      headingEl.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    }

    toggleBtn.focus({ preventScroll: true });
  });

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

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeSchool = "all";
      isExpanded = false;
      updateChipStates();
      renderProgrammes({ announce: true });
      const allChip = chipsContainer.querySelector('[data-school="all"]');
      if (allChip) allChip.focus();
    });
  }

  function slugifySchool(name) {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  buildSchoolChips();

  const params = new URLSearchParams(window.location.search);
  const requestedSchoolSlug = params.get("school");
  const requestedLevel = params.get("level");

  if (requestedSchoolSlug) {
    const matchedSchool = SCHOOLS.find((school) => slugifySchool(school) === requestedSchoolSlug);
    if (matchedSchool) {
      activeSchool = matchedSchool;
      updateChipStates();
    }
  }

  let requestedTab = requestedLevel ? tabs.find((t) => t.dataset.level === requestedLevel) : null;
  if (!requestedTab && activeSchool !== "all") {
    const hasCurrentLevel = PROGRAMMES.some(
      (item) => item.level === activeLevel && item.school === activeSchool
    );
    if (!hasCurrentLevel) {
      const firstMatchingTab = tabs.find((tab) =>
        PROGRAMMES.some((item) => item.level === tab.dataset.level && item.school === activeSchool)
      );
      if (firstMatchingTab) {
        requestedTab = firstMatchingTab;
      }
    }
  }

  if (requestedTab) {
    activateTab(requestedTab);
  } else {
    renderProgrammes();
  }
}

function initAlumniSlider() {
  const track = document.getElementById("alumni-track");
  const prevBtn = document.getElementById("alumni-prev");
  const nextBtn = document.getElementById("alumni-next");

  if (!track || !ALUMNI.length) return;

  const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function getInitials(name) {
    const cleaned = name.replace(/^(Mr\.|Ms\.|Mrs\.|Dr\.)\s+/i, "").trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "GI";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  const fragment = document.createDocumentFragment();
  ALUMNI.forEach((item) => {
    const card = document.createElement("article");
    card.className = "alumni-card";

    const photoWrap = document.createElement("div");
    photoWrap.className = "alumni-photo-wrap";

    const media = document.createElement("div");
    media.className = "alumni-media";

    const initials = document.createElement("span");
    initials.className = "alumni-initials";
    initials.setAttribute("aria-hidden", "true");
    initials.textContent = getInitials(item.name);

    const img = document.createElement("img");
    img.src = `assets/alumni/${item.slug}.jpg`;
    img.alt = `${item.name}, ${item.role} at ${item.company}`;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.hidden = true;
      media.classList.add("is-fallback");
    });

    const batch = document.createElement("span");
    batch.className = "alumni-batch";
    batch.textContent = `Batch ${item.batch}`;

    media.append(initials, img, batch);
    photoWrap.appendChild(media);

    const body = document.createElement("div");
    body.className = "alumni-body";

    const nameEl = document.createElement("h3");
    nameEl.className = "alumni-name";
    nameEl.textContent = item.name;

    const roleEl = document.createElement("p");
    roleEl.className = "alumni-role";
    roleEl.textContent = item.role;

    const companyEl = document.createElement("p");
    companyEl.className = "alumni-company";
    companyEl.textContent = item.company;

    const locationEl = document.createElement("p");
    locationEl.className = "alumni-location";
    locationEl.textContent = item.location;

    body.append(nameEl, roleEl, companyEl, locationEl);

    if (item.package && item.package.trim()) {
      const pkgEl = document.createElement("p");
      pkgEl.className = "alumni-package";
      pkgEl.textContent = `Package: ${item.package.trim()}`;
      body.appendChild(pkgEl);
    }

    card.append(photoWrap, body);
    fragment.appendChild(card);
  });

  track.replaceChildren(fragment);

  function getStepSize() {
    const firstCard = track.querySelector(".alumni-card");
    if (!firstCard) return 280;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || "16") || 16;
    return firstCard.getBoundingClientRect().width + gap;
  }

  function scrollByCard(direction) {
    track.scrollBy({
      left: direction * getStepSize(),
      behavior: prefersReduced() ? "auto" : "smooth",
    });
  }

  function updateButtons() {
    if (!prevBtn || !nextBtn) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    prevBtn.disabled = track.scrollLeft <= 2;
    nextBtn.disabled = track.scrollLeft >= maxScroll - 2;
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => scrollByCard(-1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => scrollByCard(1));
  }

  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByCard(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByCard(-1);
    }
  });

  track.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons);
  updateButtons();
}

function initEventsSlider() {
  const track = document.getElementById("events-track");
  const prevBtn = document.getElementById("events-prev");
  const nextBtn = document.getElementById("events-next");

  if (!track || !prevBtn || !nextBtn) {
    return;
  }

  function getStepSize() {
    const firstCard = track.querySelector(".event-card");
    if (!firstCard) return 320;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || "20") || 20;
    return firstCard.getBoundingClientRect().width + gap;
  }

  function updateButtons() {
    const maxScroll = track.scrollWidth - track.clientWidth;
    prevBtn.disabled = track.scrollLeft <= 2;
    nextBtn.disabled = track.scrollLeft >= maxScroll - 2;
  }

  prevBtn.addEventListener("click", () => {
    track.scrollBy({ left: -getStepSize(), behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    track.scrollBy({ left: getStepSize(), behavior: "smooth" });
  });

  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      track.scrollBy({ left: getStepSize(), behavior: "smooth" });
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      track.scrollBy({ left: -getStepSize(), behavior: "smooth" });
    }
  });

  track.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons);
  updateButtons();
}
function initSmoothScroll() {
  const header = document.getElementById("site-header");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();

      const headerHeight = header ? header.offsetHeight : 0;
      const targetY = Math.max(
        0,
        targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 12
      );

      if (prefersReduced) {
        window.scrollTo(0, targetY);
        return;
      }

      const scrollState = { y: window.scrollY };

      animate(scrollState, {
        y: targetY,
        duration: 900,
        ease: "inOutCubic",
        onUpdate: () => {
          window.scrollTo(0, scrollState.y);
        },
      });
    });
  });
}