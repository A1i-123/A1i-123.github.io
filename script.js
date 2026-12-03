/* ------------------------------------------------------------------
   CSI205TC Q2 — page behaviour
   1. Dark / light theme with localStorage persistence
   2. Typing effect in the hero
   3. Current year in the footer
   4. Scroll-triggered reveal and active navigation link
   ------------------------------------------------------------------ */

(function () {
  "use strict";

  /* ---------------- 1. theme ---------------- */
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const stored = localStorage.getItem("theme");

  // Respect the OS preference the first time the page is opened.
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const initial = stored || (prefersLight ? "light" : "dark");

  applyTheme(initial);

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (toggle) {
      toggle.textContent = theme === "dark" ? "🌙" : "☀️";
      toggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
    }
  }

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("theme", next);
    });
  }

  /* ---------------- 2. typing effect ---------------- */
  const target = document.getElementById("typed");
  const phrases = [
    "TCP and UDP socket programming.",
    "Packet analysis with Wireshark.",
    "MapReduce and Apache Spark.",
    "Hadoop HDFS on a four-node cluster.",
    "Machine learning with Spark MLlib.",
  ];

  if (target) {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const phrase = phrases[phraseIndex];
      charIndex += deleting ? -1 : 1;
      target.textContent = phrase.slice(0, charIndex);

      let delay = deleting ? 35 : 65;
      if (!deleting && charIndex === phrase.length) {
        delay = 1600;               // hold the completed phrase
        deleting = true;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 350;
      }
      window.setTimeout(tick, delay);
    };

    tick();
  }

  /* ---------------- 3. footer year ---------------- */
  const year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* ---------------- 4. reveal + active link ---------------- */
  const sections = document.querySelectorAll(".section");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "none";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((section) => {
      section.style.opacity = "0";
      section.style.transform = "translateY(16px)";
      section.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      observer.observe(section);
    });
  }

  const navLinks = Array.from(document.querySelectorAll(".nav__links a"));
  const highlight = () => {
    const fromTop = window.scrollY + 120;
    navLinks.forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      const section = document.getElementById(id);
      if (!section) return;
      const active = section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop;
      link.style.color = active ? "var(--accent)" : "";
    });
  };

  window.addEventListener("scroll", highlight, { passive: true });
  highlight();
})();
