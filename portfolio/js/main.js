/**
 * main.js
 * Core portfolio interactivity:
 *  - Sticky navbar scroll effect
 *  - Mobile menu toggle
 *  - Scroll-reveal animations
 *  - Animated skill bars (IntersectionObserver)
 *  - Smooth anchor scroll
 */

"use strict";

// ─── Navbar scroll effect ─────────────────────────────────────────────────────
(function initNavbar() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  });
})();

// ─── Mobile menu ──────────────────────────────────────────────────────────────
const mobileMenu = document.getElementById("mobileMenu");
const hamburger  = document.getElementById("hamburger");

function toggleMobile() {
  const isOpen = mobileMenu.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  document.body.style.overflow = isOpen ? "hidden" : "";
}

function closeMobile() {
  mobileMenu.classList.remove("open");
  hamburger.classList.remove("open");
  document.body.style.overflow = "";
}

// Close on outside click
document.addEventListener("click", (e) => {
  if (
    mobileMenu.classList.contains("open") &&
    !mobileMenu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    closeMobile();
  }
});

// ─── Scroll-reveal ────────────────────────────────────────────────────────────
(function initReveal() {
  const els = document.querySelectorAll(".reveal");
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  els.forEach((el) => obs.observe(el));
})();

// ─── Skill bars animation ─────────────────────────────────────────────────────
(function initSkillBars() {
  const cards = document.querySelectorAll(".skill-card");

  // Reset all bars to 0
  cards.forEach((card) => {
    card.querySelectorAll(".skill-bar-fill").forEach((bar) => {
      bar.style.width = "0%";
    });
  });

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll(".skill-bar-fill").forEach((bar) => {
            bar.style.width = bar.dataset.w + "%";
          });
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  cards.forEach((card) => obs.observe(card));
})();

// ─── Smooth anchor links ──────────────────────────────────────────────────────
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const top    = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
        closeMobile();
      }
    });
  });
})();

// ─── Expose globals ───────────────────────────────────────────────────────────
window.toggleMobile = toggleMobile;
window.closeMobile  = closeMobile;
