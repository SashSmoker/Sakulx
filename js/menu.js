(() => {
  "use strict";

  const initMenu = (options = {}) => {
    const nav = document.querySelector(options.menuSelector || "[data-menu]");
    const toggle = document.querySelector(options.toggleSelector || "[data-menu-toggle]");
    const closeButton = nav?.querySelector("[data-menu-close]");
    if (!nav || !toggle) return;

    document.querySelectorAll(".menu-toggle__label, .header-social > span").forEach((text) => {
      const label = text.textContent.trim();
      text.textContent = "";
      text.setAttribute("aria-label", label);

      [...label].forEach((character, index) => {
        const letter = document.createElement("span");
        letter.className = "wave-letter";
        letter.setAttribute("aria-hidden", "true");
        letter.style.setProperty("--letter-index", index);
        letter.textContent = character === " " ? "\u00a0" : character;
        text.appendChild(letter);
      });
    });

    const close = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      nav.querySelectorAll("details[open]").forEach((details) => {
        details.removeAttribute("open");
      });
    };

    const open = () => {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
    };

    close();

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      isOpen ? close() : open();
    });

    closeButton?.addEventListener("click", close);

    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) close();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) close();
    }, { passive: true });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll('a[href^="#"], [data-scroll-to]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const dataTarget = link.getAttribute("data-scroll-to");
        const href = link.getAttribute("href") || "";
        const targetId = dataTarget || (href.startsWith("#") && href.length > 1 ? href.slice(1) : "");
        const target = targetId ? document.getElementById(targetId) : null;

        if (!target) {
          if (href.startsWith("#")) {
            event.preventDefault();
            close();
          }
          return;
        }

        event.preventDefault();
        close();

        const offset = targetId === "inicio" || targetId === "estilo"
          ? 0
          : (options.headerOffset || 72);
        const targetTop = targetId === "inicio"
          ? 0
          : Math.max(
              0,
              target.getBoundingClientRect().top + window.scrollY - offset
            );
        const top = targetTop;

        window.scrollTo({
          top,
          behavior: reducedMotion ? "auto" : "smooth",
        });
      });
    });
  };

  window.SakulxMenu = { init: initMenu };
})();
