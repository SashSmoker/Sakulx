(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector("[data-header]");
  const heroVideo = document.querySelector("[data-hero-video]");

  const updateHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  if (heroVideo && reduceMotion) {
    heroVideo.pause();
  }

  if (reduceMotion || typeof window.gsap === "undefined") {
    window.SakulxMenu?.init({
      menuSelector: "[data-menu]",
      toggleSelector: "[data-menu-toggle]",
      headerOffset: 72,
    });
    return;
  }

  window.gsap.registerPlugin(window.ScrollTrigger);

  window.SakulxMenu?.init({
    menuSelector: "[data-menu]",
    toggleSelector: "[data-menu-toggle]",
    headerOffset: 72,
  });

  window.SakulxTextZoom?.init({
    heroSelector: ".hero",
    titleSelector: ".hero h1",
  });

  window.gsap.fromTo(
    document.querySelectorAll(
      ".brand, .hero .eyebrow, .hero__portfolio, .hero__link"
    ),
    { y: 8, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.21,
      stagger: 0.025,
      ease: "power2.out",
      clearProps: "transform",
    }
  );

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    if (element.closest(".hero, .intro")) return;

    window.gsap.fromTo(
      element,
      { y: 8, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.21,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true,
        },
      }
    );
  });
})();
