(() => {
  "use strict";

  const initTextZoom = (options = {}) => {
    const hero = document.querySelector(options.heroSelector || ".hero");
    const title = document.querySelector(options.titleSelector || ".hero h1");
    const media = hero && hero.querySelector(".hero__media");
    const video = media && media.querySelector("video");
    const intro = document.querySelector(options.introSelector || ".intro");
    if (!hero || !title || !media || !intro || !window.gsap || !window.ScrollTrigger) return;

    document.fonts.ready.then(() => {
      const focusRange = document.createRange();
      const textWalker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
      const textNodes = [];

      while (textWalker.nextNode()) textNodes.push(textWalker.currentNode);

      const titleText = textNodes.map((node) => node.textContent).join("");
      const trimmedText = titleText.trim();
      const ukIndex = titleText.toLowerCase().indexOf("uk");
      let focusIndex = ukIndex !== -1 ? ukIndex : titleText.toLowerCase().indexOf("k");
      if (focusIndex < 0) focusIndex = titleText.indexOf(trimmedText) + Math.floor(trimmedText.length / 2);

      let textOffset = 0;
      let uNode = null;
      let uOffset = 0;
      let kNode = null;
      let kOffset = 0;
      for (const node of textNodes) {
        const nodeEnd = textOffset + node.textContent.length;
        if (!uNode && focusIndex < nodeEnd) {
          uNode = node;
          uOffset = focusIndex - textOffset;
        }
        if (!kNode && focusIndex + 1 < nodeEnd) {
          kNode = node;
          kOffset = focusIndex + 2 - textOffset;
        }
        textOffset = nodeEnd;
      }

      if (uNode && kNode) {
        focusRange.setStart(uNode, uOffset);
        focusRange.setEnd(kNode, kOffset);
      } else {
        focusRange.setStart(title, 0);
        focusRange.setEnd(title, 1);
      }

      const targetFontSize = Math.max(
        window.innerHeight * 0.82,
        parseFloat(window.getComputedStyle(title).fontSize)
      );
      const originalFontSize = title.style.fontSize;
      window.gsap.set(title, {
        x: 0,
        y: 0,
        scale: 1,
        transformOrigin: "50% 50%",
      });
      title.style.fontSize = `${targetFontSize}px`;
      const targetFocusBounds = focusRange.getBoundingClientRect();
      const titleBounds = title.getBoundingClientRect();
      const focusX = targetFocusBounds.left + targetFocusBounds.width / 2;
      const focusY = targetFocusBounds.top + targetFocusBounds.height / 2;
      const targetX = window.innerWidth / 2 - focusX;
      const targetY = window.innerHeight * 0.4 - focusY - window.scrollY;
      const transformOrigin = `${focusX - titleBounds.left}px ${focusY - titleBounds.top}px`;
      title.style.fontSize = originalFontSize;

      intro.classList.add("has-scroll-zoom");
      const introContent = intro.querySelectorAll(".focus__title, .focus__copy");
      window.gsap.set(intro, { opacity: 0 });
      window.gsap.set(introContent, { opacity: 0, y: 32 });

      const timeline = window.gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: () => options.scrollEnd || `+=${hero.offsetHeight - window.innerHeight * 0.3}`,
          scrub: 0.6,
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(title, {
          fontSize: `${targetFontSize}px`,
          x: targetX,
          y: targetY,
          filter: "brightness(1) contrast(2.1)",
          transformOrigin,
          ease: "none",
          duration: 0.5,
        })
        .to(
          title,
          {
            scale: 12,
            ease: "none",
            duration: 0.5,
          },
          0.5
        )
        .fromTo(
          ".hero .eyebrow, .hero__portfolio, .hero__link",
          {
            opacity: 1,
          },
          {
            opacity: 0,
            ease: "none",
            duration: 0.18,
          },
          0
        )
        .to(
          media,
          {
            "--hero-darken": 0.72,
            ease: "none",
            duration: 0.8,
          },
          0
        )
        .to(
          video,
          {
            filter: "blur(10px) brightness(0.55) saturate(0.65)",
            scale: 1.08,
            ease: "none",
            duration: 0.8,
          },
          0
        )
        .to(
          intro,
          {
            opacity: 1,
            ease: "none",
            duration: 0.24,
          },
          0.52
        )
        .to(
          introContent,
          {
            opacity: 1,
            y: 0,
            stagger: 0.025,
            ease: "none",
            duration: 0.22,
          },
          0.58
        );
    });
  };

  window.SakulxTextZoom = { init: initTextZoom };
})();
