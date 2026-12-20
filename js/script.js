import { animate, stagger, createTimeline } from "https://cdn.jsdelivr.net/npm/animejs/+esm";

// GIET Website Redesign — Interactive Controls & Anime.js Animations
document.addEventListener("DOMContentLoaded", () => {
  initMenuDrawer();
  initInlineSearch();
  initProgrammeFinder();
  initEventsSlider();
  initHeroEntrance();
  initScrollAnimations();
  initCardHover();
  initActiveNavHighlight();
  initSmartHeader();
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

function initMenuDrawer() {
  const header = document.querySelector(".hero-header");
  const menuToggle = document.getElementById("menu-toggle");
  const menuDrawer = document.getElementById("site-menu-drawer");
  const menuClose = document.getElementById("menu-close");

  if (!header || !menuToggle || !menuDrawer) return;

  function closeMenu(restoreFocus = false) {
    if (menuDrawer.hidden) return;
    menuDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) menuToggle.focus();
  }

  function openMenu() {
    menuDrawer.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");

    animate(menuDrawer, {
      y: [-14, 0],
      opacity: [0, 1],
      duration: 300,
      ease: "outCubic",
    });

    const firstLink = menuDrawer.querySelector("a");
    if (firstLink) firstLink.focus();
  }

  menuToggle.addEventListener("click", () => {
    if (menuDrawer.hidden) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  if (menuClose) {
    menuClose.addEventListener("click", () => closeMenu(true));
  }

  menuDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menuDrawer.hidden) {
      closeMenu(true);
    }
  });

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) {
      closeMenu();
    }
  });
}

function initInlineSearch() {
  const form = document.getElementById("header-search-form");
  const toggle = document.getElementById("search-toggle");
  const input = document.getElementById("header-search-input");
  const menuDrawer = document.getElementById("site-menu-drawer");
  const menuToggle = document.getElementById("menu-toggle");

  if (!form || !toggle || !input) return;

  let isOpen = false;

  function openSearch() {
    if (isOpen) return;
    isOpen = true;

    // Close menu drawer if it's open
    if (menuDrawer && !menuDrawer.hidden) {
      menuDrawer.hidden = true;
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    }

    form.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");

    animate(input, {
      width: [0, 200],
      opacity: [0, 1],
      duration: 380,
      ease: "outExpo",
      onComplete: () => input.focus(),
    });
  }

  function closeSearch() {
    if (!isOpen) return;
    isOpen = false;
    toggle.setAttribute("aria-expanded", "false");

    animate(input, {
      width: [input.offsetWidth, 0],
      opacity: [1, 0],
      duration: 280,
      ease: "outCubic",
      onComplete: () => {
        form.classList.remove("is-open");
        input.value = "";
      },
    });
  }

  toggle.addEventListener("click", () => {
    if (!isOpen) {
      openSearch();
    } else if (input.value.trim()) {
      form.dispatchEvent(new Event("submit", { cancelable: true }));
    } else {
      closeSearch();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim();
    const finderInput = document.getElementById("programme-search-input");
    const finderForm = document.getElementById("programme-finder-form");
    const programmesSection = document.getElementById("programmes");

    if (finderInput && query) {
      finderInput.value = query;
    }
    if (finderForm) {
      finderForm.dispatchEvent(new Event("submit", { cancelable: true }));
    }
    if (programmesSection) {
      programmesSection.scrollIntoView({ behavior: "smooth" });
    }
    closeSearch();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen) {
      closeSearch();
      toggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (isOpen && !form.contains(event.target)) {
      closeSearch();
    }
  });
}

function initProgrammeFinder() {
  const form = document.getElementById("programme-finder-form");
  const searchInput = document.getElementById("programme-search-input");
  const statusEl = document.getElementById("finder-status");
  const cards = Array.from(document.querySelectorAll("#programmes .card[data-level]"));

  if (!form || !searchInput || !statusEl || cards.length === 0) {
    return;
  }

  function applyHighlight(announce = false) {
    const selectedRadio = form.querySelector('input[name="study-level"]:checked');
    const level = selectedRadio ? selectedRadio.value : "undergraduate";
    const query = searchInput.value.trim().toLowerCase();

    let matches = 0;
    const matchedCards = [];

    cards.forEach((card) => {
      const cardLevel = card.dataset.level || "";
      const keywords = (card.dataset.keywords || "") + " " + card.textContent.toLowerCase();
      const levelMatch = cardLevel === level;
      const queryMatch = !query || keywords.includes(query);
      const isMatch = levelMatch && queryMatch;

      card.classList.toggle("card-is-highlighted", isMatch && (Boolean(query) || announce));
      if (isMatch) {
        matches += 1;
        matchedCards.push(card);
      }
    });

    if (matchedCards.length > 0 && announce) {
      animate(matchedCards, {
        scale: [0.96, 1],
        duration: 380,
        delay: stagger(60),
        ease: "outBack",
      });
    }

    if (!announce) return;

    const levelLabel = level === "postgraduate" ? "Postgraduate" : "Undergraduate";
    if (query) {
      statusEl.textContent =
        matches > 0
          ? `Showing ${levelLabel} placeholder card(s) matching "${searchInput.value.trim()}".`
          : `No ${levelLabel} placeholder cards matched "${searchInput.value.trim()}". Full programme directory coming soon.`;
    } else {
      statusEl.textContent = `${levelLabel} study level selected.`;
    }
  }

  form.querySelectorAll('input[name="study-level"]').forEach((radio) => {
    radio.addEventListener("change", () => applyHighlight(true));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    applyHighlight(true);
  });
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
function initActiveNavHighlight() {
  const navLinks = Array.from(document.querySelectorAll(".header-nav-list a[href^='#']"));
  if (navLinks.length === 0) return;

  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href").slice(1);
      return { link, el: document.getElementById(id) };
    })
    .filter((item) => item.el !== null);

  function setActive(activeLink) {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link === activeLink);
    });
  }

  // Highlight immediately on click
  navLinks.forEach((link) => {
    link.addEventListener("click", () => setActive(link));
  });

  // Update automatically as you scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const match = sections.find((item) => item.el === entry.target);
        if (match) setActive(match.link);
      });
    },
    {
      rootMargin: "-40% 0px -50% 0px", // triggers when the section is near the middle of the screen
      threshold: 0,
    }
  );

  sections.forEach((item) => observer.observe(item.el));

  // Clear the yellow box when scrolled back up to the top hero
  const hero = document.querySelector(".hero");
  if (hero) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setActive(null);
      },
      { threshold: 0.5 }
    );
    heroObserver.observe(hero);
  }
}
function initSmartHeader() {
  const header = document.querySelector(".hero-header");
  if (!header) return;

  let lastScrollY = window.scrollY;
  let lockVisibleUntil = 0; // keeps header visible right after clicking a nav link
  const scrollThreshold = 8; // avoids jitter from tiny micro-scrolls

  // Keep the header visible when redirecting via header nav links
  header.querySelectorAll(".header-nav-list a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("is-hidden");
      lockVisibleUntil = Date.now() + 900; // stays visible while smooth-scrolling there
    });
  });

  window.addEventListener(
    "scroll",
    () => {
      const currentScrollY = window.scrollY;
      const menuOpen = !document.getElementById("site-menu-drawer")?.hidden;
      const searchOpen = document.getElementById("header-search-form")?.classList.contains("is-open");

      // Add subtle solid backdrop once past the top
      header.classList.toggle("is-scrolled", currentScrollY > 60);

      // Always keep visible at the very top, during nav click jump, or if menu/search is open
      if (currentScrollY <= 80 || Date.now() < lockVisibleUntil || menuOpen || searchOpen) {
        header.classList.remove("is-hidden");
        lastScrollY = currentScrollY;
        return;
      }

      const delta = currentScrollY - lastScrollY;

      if (delta > scrollThreshold) {
        // Scrolling down -> hide smoothly
        header.classList.add("is-hidden");
      } else if (delta < -scrollThreshold) {
        // Scrolling up -> pop back in smoothly
        header.classList.remove("is-hidden");
      }

      lastScrollY = currentScrollY;
    },
    { passive: true }
  );
}

function initSmoothScroll() {
  const header = document.querySelector(".hero-header");

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault(); // stop the instant jump

      const headerHeight = header ? header.offsetHeight : 0;
      const targetY =
        targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

      const scrollState = { y: window.scrollY };

      animate(scrollState, {
        y: targetY,
        duration: 900, // 900ms = smooth & deliberate (raise to 1200 for slower)
        ease: "inOutCubic", // slow start, fast middle, soft landing
        onUpdate: () => {
          window.scrollTo(0, scrollState.y);
        },
      });
    });
  });
}