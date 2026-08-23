/* ============================================================
   TROOP WEBSITE — MAIN JAVASCRIPT
   ============================================================
   This file handles:
   1. Mobile navigation toggle
   2. Mobile dropdown accordion
   3. Desktop dropdown keyboard accessibility
   4. Current year in footer
   ============================================================ */

(function () {
  "use strict";

  /* ============================================================
     1. MOBILE NAVIGATION TOGGLE
     ============================================================ */
  const navToggle = document.querySelector(".nav-toggle");
  const mobileNav = document.querySelector(".mobile-nav");

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = mobileNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    // Close mobile nav when a link is clicked
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  /* ============================================================
     2. MOBILE DROPDOWN ACCORDION
     ============================================================ */
  const mobileDropdownToggles = document.querySelectorAll(".mobile-dropdown-toggle");

  mobileDropdownToggles.forEach(function (toggle) {
    toggle.addEventListener("click", function () {
      const dropdown = toggle.nextElementSibling;
      if (!dropdown) return;

      const isOpen = dropdown.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  });

  /* ============================================================
     3. DESKTOP DROPDOWN KEYBOARD ACCESSIBILITY
     ============================================================ */
  // The CSS handles showing the dropdown on hover and when the
  // toggle button receives focus. This JS adds click-to-toggle
  // behavior for mouse users who prefer clicking.
  const desktopDropdownToggles = document.querySelectorAll(".nav-dropdown-toggle");

  desktopDropdownToggles.forEach(function (toggle) {
    toggle.addEventListener("click", function () {
      const dropdown = toggle.nextElementSibling;
      if (!dropdown) return;

      const isVisible = dropdown.style.visibility === "visible";
      dropdown.style.opacity = isVisible ? "0" : "1";
      dropdown.style.visibility = isVisible ? "hidden" : "visible";
      dropdown.style.transform = isVisible ? "translateY(-4px)" : "translateY(0)";
      toggle.setAttribute("aria-expanded", String(!isVisible));
    });
  });

  /* ============================================================
     4. CURRENT YEAR IN FOOTER
     ============================================================ */
  const yearElement = document.querySelector(".footer-year");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
})();