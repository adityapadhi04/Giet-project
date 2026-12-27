// GIET University — Explore GIET Interactive Campus Slider
(function () {
  "use strict";

  const EXPLORE_SLIDES = [
    {
      image: "assets/explore/slide-1.jpg",
      small: "assets/explore/slide-1-sm.jpg",
      title: "Virtual Campus Tour",
      subtitle: "Explore the GIET University campus in 360° from anywhere.",
      alt: "Aerial view of GIET University campus surrounded by greenery and hills in Gunupur",
      isTour: true,
    },
    {
      image: "assets/explore/slide-2.jpg",
      small: "assets/explore/slide-2-sm.jpg",
      title: "Our campus",
      subtitle: "Academic blocks and landscaped gardens framed by the hills of Gunupur.",
      alt: "Main stepped academic building at GIET University with gardens and green hills behind",
    },
    {
      image: "assets/explore/slide-3.jpg",
      small: "assets/explore/slide-3-sm.jpg",
      title: "Academic spaces",
      subtitle: "Modern multi-storey learning blocks across engineering and sciences.",
      alt: "Multi-storey white and blue academic block with pillars at GIET University",
    },
    {
      image: "assets/explore/slide-4.jpg",
      small: "assets/explore/slide-4-sm.jpg",
      title: "Green spaces in Gunupur",
      subtitle: "Walkways, flower beds and the central campus fountain.",
      alt: "Central fountain, flower-lined walkway and academic building at GIET University",
    },
  ];

  document.addEventListener("DOMContentLoaded", () => {
    const root = document.getElementById("explore-slider");
    if (!root || EXPLORE_SLIDES.length === 0) return;
    initExploreSlider(root, EXPLORE_SLIDES);
  });

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function initExploreSlider(root, slides) {
    const icon360 =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><line x1="12" y1="3" x2="12" y2="21"/></svg>';
    const arrowUpRight =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>';
    const pauseSvg =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    const playSvg =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';

    const slidesTrack = document.createElement("div");
    slidesTrack.className = "explore-slides";

    const slideElements = slides.map((slide, index) => {
      const figure = document.createElement("figure");
      figure.className = `explore-slide${index === 0 ? " is-active" : ""}`;
      figure.setAttribute("aria-hidden", String(index !== 0));

      const img = document.createElement("img");
      img.src = slide.image;
      img.srcset = `${slide.small} 640w, ${slide.image} 1600w`;
      img.sizes = "(max-width: 640px) 100vw, 1180px";
      img.alt = slide.alt;
      img.decoding = "async";
      if (index === 0) {
        img.loading = "eager";
        img.setAttribute("fetchpriority", "high");
      } else {
        img.loading = "lazy";
      }

      img.addEventListener("error", () => {
        img.hidden = true;
      });

      const scrim = document.createElement("div");
      scrim.className = "explore-scrim";
      scrim.setAttribute("aria-hidden", "true");

      figure.append(img, scrim);

      if (slide.isTour) {
        const chip = document.createElement("a");
        chip.href = "tour.html";
        chip.className = "explore-tour-chip";
        chip.innerHTML = `${icon360}<span>Virtual Campus Tour</span>${arrowUpRight}`;
        figure.appendChild(chip);
      }

      const caption = document.createElement("figcaption");
      caption.className = "explore-caption";

      const titleEl = document.createElement("h3");
      titleEl.className = "explore-slide-title";
      titleEl.textContent = slide.title;

      const subEl = document.createElement("p");
      subEl.className = "explore-slide-sub";
      subEl.textContent = slide.subtitle;

      caption.append(titleEl, subEl);

      if (slide.isTour) {
        const cta = document.createElement("a");
        cta.href = "tour.html";
        cta.className = "btn btn-accent explore-tour-btn";
        cta.textContent = "Start 360 tour";
        caption.appendChild(cta);
      }

      figure.appendChild(caption);
      slidesTrack.appendChild(figure);
      return figure;
    });

    // Top-right controls: dots, pause, prev, next
    const controls = document.createElement("div");
    controls.className = "explore-controls";

    const dotsWrap = document.createElement("div");
    dotsWrap.className = "explore-dots";

    const dotButtons = slides.map((slide, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `explore-dot${index === 0 ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `Go to slide ${index + 1}: ${slide.title}`);
      dot.setAttribute("aria-current", String(index === 0));
      dot.addEventListener("click", () => {
        goTo(index);
      });
      dotsWrap.appendChild(dot);
      return dot;
    });

    const pauseBtn = document.createElement("button");
    pauseBtn.type = "button";
    pauseBtn.className = "explore-ctrl-btn";
    pauseBtn.setAttribute("aria-label", "Pause slideshow");
    pauseBtn.setAttribute("aria-pressed", "false");
    pauseBtn.innerHTML = pauseSvg;

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "explore-ctrl-btn";
    prevBtn.setAttribute("aria-label", "Previous slide");
    prevBtn.innerHTML = "&#8592;";

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "explore-ctrl-btn";
    nextBtn.setAttribute("aria-label", "Next slide");
    nextBtn.innerHTML = "&#8594;";

    controls.append(dotsWrap, pauseBtn, prevBtn, nextBtn);

    const status = document.createElement("p");
    status.className = "sr-only";
    status.setAttribute("aria-live", "polite");

    root.replaceChildren(slidesTrack, controls, status);

    let current = 0;
    let userPaused = prefersReducedMotion();
    let isHovered = false;
    let isFocused = false;
    let timerId = null;

    function updatePauseButton() {
      pauseBtn.setAttribute("aria-pressed", String(userPaused));
      pauseBtn.setAttribute("aria-label", userPaused ? "Play slideshow" : "Pause slideshow");
      pauseBtn.innerHTML = userPaused ? playSvg : pauseSvg;
    }

    function goTo(index, announce = false) {
      const nextIndex = ((index % slides.length) + slides.length) % slides.length;
      if (nextIndex === current) return;

      slideElements[current].classList.remove("is-active");
      slideElements[current].setAttribute("aria-hidden", "true");
      dotButtons[current].classList.remove("is-active");
      dotButtons[current].setAttribute("aria-current", "false");

      current = nextIndex;

      slideElements[current].classList.add("is-active");
      slideElements[current].setAttribute("aria-hidden", "false");
      dotButtons[current].classList.add("is-active");
      dotButtons[current].setAttribute("aria-current", "true");

      if (announce) {
        status.textContent = `Slide ${current + 1} of ${slides.length}: ${slides[current].title}`;
      }

      scheduleNext();
    }

    function canAutoAdvance() {
      return !userPaused && !isHovered && !isFocused && !prefersReducedMotion();
    }

    function scheduleNext() {
      clearTimeout(timerId);
      if (!canAutoAdvance()) return;
      timerId = setTimeout(() => {
        goTo(current + 1, false);
      }, 6000);
    }

    prevBtn.addEventListener("click", () => goTo(current - 1, true));
    nextBtn.addEventListener("click", () => goTo(current + 1, true));

    pauseBtn.addEventListener("click", () => {
      userPaused = !userPaused;
      updatePauseButton();
      scheduleNext();
    });

    root.addEventListener("mouseenter", () => {
      isHovered = true;
      clearTimeout(timerId);
    });

    root.addEventListener("mouseleave", () => {
      isHovered = false;
      scheduleNext();
    });

    root.addEventListener("focusin", () => {
      isFocused = true;
      clearTimeout(timerId);
    });

    root.addEventListener("focusout", (event) => {
      if (!root.contains(event.relatedTarget)) {
        isFocused = false;
        scheduleNext();
      }
    });

    root.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(current + 1, true);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(current - 1, true);
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;

    root.addEventListener(
      "touchstart",
      (event) => {
        if (!event.touches || event.touches.length === 0) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
      },
      { passive: true }
    );

    root.addEventListener(
      "touchend",
      (event) => {
        if (!event.changedTouches || event.changedTouches.length === 0) return;
        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          goTo(dx < 0 ? current + 1 : current - 1, true);
        }
      },
      { passive: true }
    );

    updatePauseButton();
    scheduleNext();
  }
})();
