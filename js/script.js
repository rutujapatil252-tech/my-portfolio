/**
 * Portfolio — Phase 1 Foundation
 * Handles intro name animation, responsive navigation, and active section tracking.
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ------------------------------------------------------------------------
     1. Introductory Name Animation
     ------------------------------------------------------------------------ */
  function initIntroAnimation() {
    const overlay = document.getElementById("intro-overlay");
    if (!overlay) {
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-ready");
      return;
    }

    const finishIntro = () => {
      overlay.classList.add("is-exiting");
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-ready");

      window.setTimeout(() => {
        overlay.classList.add("is-hidden");
        overlay.setAttribute("aria-hidden", "true");
      }, prefersReducedMotion ? 20 : 520);
    };

    if (prefersReducedMotion) {
      finishIntro();
      return;
    }

    const startAnimation = () => {
      overlay.classList.add("is-animating");
      // Keep intro visible for ~3 seconds total (2.5s hold + 0.5s exit)
      window.setTimeout(finishIntro, 2500);
    };

    // Wait briefly for the cursive font so it doesn't flash fallback text
    if (document.fonts && document.fonts.ready) {
      let started = false;
      const safeStart = () => {
        if (!started) {
          started = true;
          startAnimation();
        }
      };

      document.fonts.ready.then(safeStart);
      window.setTimeout(safeStart, 400);
    } else {
      startAnimation();
    }
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  function initHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const updateHeaderState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
  }

  /* ------------------------------------------------------------------------
     3. Responsive Mobile Navigation
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggleBtn = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggleBtn || !nav) return;

    const setMenuState = (isOpen) => {
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      nav.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("nav-open", isOpen);
    };

    toggleBtn.addEventListener("click", () => {
      const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenuState(!currentlyOpen);
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest(".nav-link")) {
        setMenuState(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        toggleBtn.getAttribute("aria-expanded") === "true"
      ) {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    document.addEventListener("click", (event) => {
      const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      if (!isOpen) return;

      const clickedInside =
        nav.contains(event.target) || toggleBtn.contains(event.target);
      if (!clickedInside) {
        setMenuState(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        setMenuState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Active Section Highlighting
     ------------------------------------------------------------------------ */
  function initActiveNavTracking() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link[data-section]");
    if (!sections.length || !navLinks.length) return;

    const setActiveLink = (sectionId) => {
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("data-section") === sectionId;
        link.classList.toggle("is-active", isMatch);
        if (isMatch) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const target = link.getAttribute("data-section");
        if (target) setActiveLink(target);
      });
    });

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Footer Current Year
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initIntroAnimation();
    initHeaderScroll();
    initMobileMenu();
    initActiveNavTracking();
    initFooterYear();
  });
})();
