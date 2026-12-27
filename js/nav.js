// GIET University — Shared Header & Navigation Renderer
// Reads window.GIET_NAV_DATA from js/nav-data.js and renders identical navigation on index.html and btech-cse.html.
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("site-header");
    const data = window.GIET_NAV_DATA;
    if (!header || !data) return;

    const currentPage = getCurrentPage();
    renderHeader(header, data, currentPage);
    initStickyScrollState(header);
    initQuickDropdowns(header, data);
    initOverlayMenu(header);
    initFinderLinks(header);
  });

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function getCurrentPage() {
    const path = window.location.pathname.toLowerCase();
    if (path.endsWith("btech-cse.html")) return "btech-cse";
    return "home";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildLinkAttrs(href) {
    if (href === "#") {
      return ' data-verify="true" aria-disabled="true"';
    }
    return "";
  }

  function buildLinkHref(item, currentPage) {
    if (item.finderLevel) {
      return currentPage === "home"
        ? `#programmes`
        : `index.html?level=${encodeURIComponent(item.finderLevel)}#programmes`;
    }
    return item.href || "#";
  }

  function renderHeader(header, data, currentPage) {
    const chevronSvg =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
    const menuSvg =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    const closeSvg =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

    const quickItemsHtml = data.quickMenus
      .map((menu) => {
        const isCurrentSection = currentPage === "btech-cse" && menu.id === "programmes";
        const linksHtml = menu.links
          .map((link) => {
            const href = buildLinkHref(link, currentPage);
            const levelAttr = link.finderLevel ? ` data-finder-level="${escapeHtml(link.finderLevel)}"` : "";
            return `
              <li>
                <a href="${escapeHtml(href)}" class="nav-dd-link"${levelAttr}${buildLinkAttrs(href)}>
                  <span class="nav-dd-title">${escapeHtml(link.title)}</span>
                  <span class="nav-dd-desc">${escapeHtml(link.desc)}</span>
                </a>
              </li>`;
          })
          .join("");

        const ctaHref = buildLinkHref(
          { href: menu.ctaHref, finderLevel: menu.finderLevel },
          currentPage
        );
        const ctaLevelAttr = menu.finderLevel ? ` data-finder-level="${escapeHtml(menu.finderLevel)}"` : "";

        return `
          <li class="nav-quick-item" data-menu-id="${escapeHtml(menu.id)}">
            <button
              type="button"
              class="nav-pill nav-quick-trigger${isCurrentSection ? " is-current" : ""}"
              id="nav-trigger-${escapeHtml(menu.id)}"
              aria-expanded="false"
              aria-controls="nav-dropdown-${escapeHtml(menu.id)}"
              ${isCurrentSection ? 'aria-current="page"' : ""}
            >
              <span>${escapeHtml(menu.label)}</span>
              ${chevronSvg}
            </button>
            <div
              class="nav-dropdown"
              id="nav-dropdown-${escapeHtml(menu.id)}"
              role="region"
              aria-label="${escapeHtml(menu.label)} links"
              hidden
            >
              <ul class="nav-dd-list">
                ${linksHtml}
              </ul>
              <div class="nav-dd-footer">
                <a href="${escapeHtml(ctaHref)}" class="nav-dd-footer-link"${ctaLevelAttr}${buildLinkAttrs(ctaHref)}>
                  <span>${escapeHtml(menu.ctaLabel)}</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          </li>`;
      })
      .join("");

    // Mobile-only quick groups (Programmes, Admissions, Placements) inside overlay
    const mobileQuickGroupsHtml = data.quickMenus
      .map((menu) => {
        const panelId = `overlay-panel-quick-${menu.id}`;
        const itemsHtml = menu.links
          .map((link) => {
            const href = buildLinkHref(link, currentPage);
            const levelAttr = link.finderLevel ? ` data-finder-level="${escapeHtml(link.finderLevel)}"` : "";
            return `<li><a href="${escapeHtml(href)}" class="overlay-link"${levelAttr}${buildLinkAttrs(href)}>${escapeHtml(link.title)}</a></li>`;
          })
          .join("");
        const ctaHref = buildLinkHref(
          { href: menu.ctaHref, finderLevel: menu.finderLevel },
          currentPage
        );
        const ctaLevelAttr = menu.finderLevel ? ` data-finder-level="${escapeHtml(menu.finderLevel)}"` : "";

        return `
          <div class="overlay-group overlay-group-mobile-only" data-overlay-group>
            <button type="button" class="overlay-acc-btn" aria-expanded="false" aria-controls="${escapeHtml(panelId)}">
              <span>${escapeHtml(menu.label)}</span>
              ${chevronSvg}
            </button>
            <div class="overlay-group-panel" id="${escapeHtml(panelId)}">
              <ul class="overlay-link-list">
                ${itemsHtml}
                <li><a href="${escapeHtml(ctaHref)}" class="overlay-link overlay-link-accent"${ctaLevelAttr}${buildLinkAttrs(ctaHref)}>${escapeHtml(menu.ctaLabel)}</a></li>
              </ul>
            </div>
          </div>`;
      })
      .join("");

    // Desktop + mobile 6 main groups
    const menuGroupsHtml = data.menuGroups
      .map((group) => {
        const panelId = `overlay-panel-${group.id}`;
        const linksHtml = group.links
          .map(
            (link) =>
              `<li><a href="${escapeHtml(link.href)}" class="overlay-link"${buildLinkAttrs(link.href)}>${escapeHtml(link.label)}</a></li>`
          )
          .join("");

        return `
          <div class="overlay-group" data-overlay-group>
            <h3 class="overlay-group-heading">${escapeHtml(group.heading)}</h3>
            <button type="button" class="overlay-acc-btn" aria-expanded="false" aria-controls="${escapeHtml(panelId)}">
              <span>${escapeHtml(group.heading)}</span>
              ${chevronSvg}
            </button>
            <div class="overlay-group-panel" id="${escapeHtml(panelId)}">
              <ul class="overlay-link-list">
                ${linksHtml}
              </ul>
            </div>
          </div>`;
      })
      .join("");

    const bottomLinksHtml = data.overlayBottom.links
      .map(
        (link) =>
          `<a href="${escapeHtml(link.href)}" class="overlay-bottom-link"${buildLinkAttrs(link.href)}>${escapeHtml(link.label)}</a>`
      )
      .join("");

    const wordmarkCurrent = currentPage === "home" ? ' aria-current="page"' : "";

    header.innerHTML = `
      <div class="container nav-bar-inner">
        <nav class="nav-primary" aria-label="Primary">
          <ul class="nav-quick-list">
            ${quickItemsHtml}
          </ul>
        </nav>

        <a href="${escapeHtml(data.brand.href)}" class="nav-wordmark" aria-label="${escapeHtml(data.brand.label)}"${wordmarkCurrent}>
          GIET<span class="wm-long"> University</span>
        </a>

        <button
          type="button"
          class="nav-pill nav-menu-btn"
          id="nav-menu-btn"
          aria-expanded="false"
          aria-controls="nav-overlay"
        >
          ${menuSvg}
          <span>Menu</span>
        </button>
      </div>

      <div
        class="nav-overlay"
        id="nav-overlay"
        role="dialog"
        aria-modal="true"
        aria-labelledby="nav-overlay-title"
        hidden
      >
        <div class="nav-overlay-backdrop" id="nav-overlay-backdrop"></div>
        <div class="nav-overlay-sheet" id="nav-overlay-sheet">
          <div class="container nav-overlay-container">
            <div class="nav-overlay-top">
              <h2 id="nav-overlay-title" class="nav-overlay-title">${escapeHtml(data.brand.label)}</h2>
              <button type="button" class="nav-overlay-close" id="nav-overlay-close" aria-label="Close navigation menu">
                ${closeSvg}
                <span>Close</span>
              </button>
            </div>

            <div class="nav-overlay-scroll">
              <div class="nav-overlay-grid" id="nav-overlay-grid">
                ${mobileQuickGroupsHtml}
                ${menuGroupsHtml}
              </div>
            </div>

            <div class="nav-overlay-bottom">
              <div class="nav-overlay-bottom-links">
                ${bottomLinksHtml}
              </div>
              <a href="${escapeHtml(data.overlayBottom.helplineHref)}" class="nav-overlay-helpline">
                <span>${escapeHtml(data.overlayBottom.helplineLabel)}:</span>
                <strong>${escapeHtml(data.overlayBottom.helplineDisplay)}</strong>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function initStickyScrollState(header) {
    const wmLong = header.querySelector(".wm-long");
    let ticking = false;

    function measureWordmark() {
      if (!wmLong) return;
      wmLong.style.maxWidth = "none";
      const fullWidth = Math.ceil(wmLong.scrollWidth);
      wmLong.style.maxWidth = "";
      header.style.setProperty("--wm-max-w", `${fullWidth}px`);
    }

    function applyScroll() {
      ticking = false;
      const rawP = Math.min(1, Math.max(0, window.scrollY / 120));
      const p = prefersReducedMotion() ? (rawP >= 0.5 ? 1 : 0) : rawP;
      const headerHeight = 88 - 24 * p;

      header.style.setProperty("--p", p.toFixed(4));
      header.classList.toggle("is-scrolled", rawP >= 0.5);
      document.documentElement.style.setProperty("--header-h", `${headerHeight.toFixed(2)}px`);
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(applyScroll);
    }

    measureWordmark();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureWordmark);
    }
    window.addEventListener("resize", measureWordmark);
    window.addEventListener("scroll", onScroll, { passive: true });
    applyScroll();
  }

  function initQuickDropdowns(header) {
    const items = Array.from(header.querySelectorAll(".nav-quick-item"));
    if (items.length === 0) return;

    let openItem = null;
    let closeTimer = null;

    function closeAll(restoreFocus = false) {
      if (!openItem) return;
      const trigger = openItem.querySelector(".nav-quick-trigger");
      const panel = openItem.querySelector(".nav-dropdown");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
      if (panel) panel.hidden = true;
      openItem.classList.remove("is-open");
      if (restoreFocus && trigger) trigger.focus();
      openItem = null;
    }

    function openMenu(item) {
      clearTimeout(closeTimer);
      if (openItem && openItem !== item) {
        closeAll(false);
      }
      const trigger = item.querySelector(".nav-quick-trigger");
      const panel = item.querySelector(".nav-dropdown");
      if (!trigger || !panel) return;

      panel.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      item.classList.add("is-open");
      openItem = item;
    }

    function scheduleClose() {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => closeAll(false), 160);
    }

    items.forEach((item, index) => {
      const trigger = item.querySelector(".nav-quick-trigger");
      const panel = item.querySelector(".nav-dropdown");
      if (!trigger || !panel) return;

      item.addEventListener("mouseenter", () => {
        if (window.matchMedia("(hover: hover)").matches) {
          openMenu(item);
        }
      });

      item.addEventListener("mouseleave", () => {
        if (window.matchMedia("(hover: hover)").matches) {
          scheduleClose();
        }
      });

      trigger.addEventListener("click", (event) => {
        event.stopPropagation();
        if (openItem === item) {
          closeAll(false);
        } else {
          openMenu(item);
        }
      });

      trigger.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          const next = items[(index + 1) % items.length];
          const nextTrigger = next.querySelector(".nav-quick-trigger");
          if (openItem) openMenu(next);
          if (nextTrigger) nextTrigger.focus();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          const prev = items[(index - 1 + items.length) % items.length];
          const prevTrigger = prev.querySelector(".nav-quick-trigger");
          if (openItem) openMenu(prev);
          if (prevTrigger) prevTrigger.focus();
        } else if (event.key === "ArrowDown") {
          event.preventDefault();
          openMenu(item);
          const firstLink = panel.querySelector("a");
          if (firstLink) firstLink.focus();
        } else if (event.key === "Escape" && openItem === item) {
          event.preventDefault();
          closeAll(true);
        }
      });

      panel.addEventListener("keydown", (event) => {
        const panelLinks = Array.from(panel.querySelectorAll("a"));
        const activeIdx = panelLinks.indexOf(document.activeElement);

        if (event.key === "Escape") {
          event.preventDefault();
          closeAll(true);
        } else if (event.key === "ArrowDown" && panelLinks.length > 0) {
          event.preventDefault();
          panelLinks[(activeIdx + 1) % panelLinks.length].focus();
        } else if (event.key === "ArrowUp" && panelLinks.length > 0) {
          event.preventDefault();
          if (activeIdx <= 0) {
            trigger.focus();
          } else {
            panelLinks[activeIdx - 1].focus();
          }
        }
      });
    });

    document.addEventListener("click", (event) => {
      if (openItem && !openItem.contains(event.target)) {
        closeAll(false);
      }
    });

    document.addEventListener("focusin", (event) => {
      if (openItem && !openItem.contains(event.target)) {
        closeAll(false);
      }
    });

    header._closeQuickDropdowns = closeAll;
  }

  function initOverlayMenu(header) {
    const overlay = document.getElementById("nav-overlay");
    const backdrop = document.getElementById("nav-overlay-backdrop");
    const sheet = document.getElementById("nav-overlay-sheet");
    const scrollArea = overlay ? overlay.querySelector(".nav-overlay-scroll") : null;
    const menuBtn = document.getElementById("nav-menu-btn");
    const closeBtn = document.getElementById("nav-overlay-close");
    const groups = Array.from(header.querySelectorAll("[data-overlay-group]"));

    if (!overlay || !sheet || !menuBtn || !closeBtn) return;

    const mobileQuery = window.matchMedia("(max-width: 63.99rem)");
    let isOpen = false;
    let closeTimer = null;

    function syncAccordions() {
      const isMobile = mobileQuery.matches;

      groups.forEach((group) => {
        const btn = group.querySelector(".overlay-acc-btn");
        const panel = group.querySelector(".overlay-group-panel");
        if (!btn || !panel) return;

        if (!isMobile) {
          panel.hidden = false;
        } else {
          const expanded = btn.getAttribute("aria-expanded") === "true";
          panel.hidden = !expanded;
        }
      });
    }

    groups.forEach((group) => {
      const btn = group.querySelector(".overlay-acc-btn");
      const panel = group.querySelector(".overlay-group-panel");
      if (!btn || !panel) return;

      btn.addEventListener("click", () => {
        if (!mobileQuery.matches) return;
        const nextExpanded = btn.getAttribute("aria-expanded") !== "true";
        btn.setAttribute("aria-expanded", String(nextExpanded));
        panel.hidden = !nextExpanded;
      });
    });

    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", syncAccordions);
    } else {
      window.addEventListener("resize", syncAccordions);
    }
    syncAccordions();

    function getFocusableElements() {
      const candidates = Array.from(
        overlay.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      return candidates.filter((el) => {
        if (el.hidden || el.closest("[hidden]")) return false;
        const style = window.getComputedStyle(el);
        return style.display !== "none" && style.visibility !== "hidden";
      });
    }

    function openOverlay() {
      if (typeof header._closeQuickDropdowns === "function") {
        header._closeQuickDropdowns(false);
      }

      clearTimeout(closeTimer);
      isOpen = true;
      overlay.hidden = false;
      if (scrollArea) scrollArea.scrollTop = 0;

      if (!prefersReducedMotion()) {
        requestAnimationFrame(() => {
          overlay.classList.add("is-active");
        });
      } else {
        overlay.classList.add("is-active");
      }

      menuBtn.setAttribute("aria-expanded", "true");
      document.documentElement.classList.add("nav-scroll-locked");
      document.body.classList.add("nav-scroll-locked");

      syncAccordions();

      requestAnimationFrame(() => {
        closeBtn.focus();
      });
    }

    function closeOverlay(restoreFocus = true) {
      if (!isOpen) return;
      isOpen = false;
      overlay.classList.remove("is-active");

      menuBtn.setAttribute("aria-expanded", "false");
      document.documentElement.classList.remove("nav-scroll-locked");
      document.body.classList.remove("nav-scroll-locked");

      const finishClose = () => {
        if (!isOpen) overlay.hidden = true;
      };

      if (prefersReducedMotion()) {
        finishClose();
      } else {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(finishClose, 280);
      }

      if (restoreFocus) {
        menuBtn.focus();
      }
    }

    menuBtn.addEventListener("click", () => {
      if (isOpen) closeOverlay(true);
      else openOverlay();
    });

    closeBtn.addEventListener("click", () => closeOverlay(true));
    if (backdrop) {
      backdrop.addEventListener("click", () => closeOverlay(true));
    }

    overlay.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (link && !link.dataset.finderLevel && link.getAttribute("href") !== "#") {
        closeOverlay(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (!isOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeOverlay(true);
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusableElements();
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    header._closeOverlayMenu = closeOverlay;
  }

  function initFinderLinks(header) {
    header.addEventListener("click", (event) => {
      const link = event.target.closest("[data-finder-level]");
      if (!link) return;

      const level = link.dataset.finderLevel;
      const targetTab = document.getElementById(`tab-${level}`);
      const finderSection = document.getElementById("programmes");

      if (!targetTab || !finderSection) return; // On btech-cse.html, let normal navigation to index.html?level=...#programmes occur

      event.preventDefault();
      if (typeof header._closeQuickDropdowns === "function") {
        header._closeQuickDropdowns(false);
      }
      if (typeof header._closeOverlayMenu === "function") {
        header._closeOverlayMenu(false);
      }

      targetTab.click();
      finderSection.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    });
  }
})();
