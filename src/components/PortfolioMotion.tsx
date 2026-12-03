"use client";

import { useEffect } from "react";
import { isReducedMotionEnabled } from "@/lib/useReducedMotion";

export function PortfolioMotion() {
  useEffect(() => {
    if (isReducedMotionEnabled()) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.animate(
          [{ opacity: 0.85, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
          { duration: 220, easing: "ease-out" },
        );
      }
    });
    document.querySelectorAll("#work [data-reveal], #experience [data-reveal], #capabilities [data-reveal]").forEach(el => observer.observe(el));

    const media = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let cleanup = () => {};
    function configure() {
      cleanup();
      if (!media.matches || navigator.maxTouchPoints > 0) return;
      const controller = new AbortController();
      const options = { passive: true, signal: controller.signal };
      const glow = document.getElementById("cursor-glow");
      const hero = document.getElementById("hero");
      let active: HTMLElement | null = null;
      let bounds: DOMRect | null = null;
      let layers: HTMLElement[] = [];
      let glare: HTMLElement | null = null;
      let frame = 0;
      let x = 0;
      let y = 0;
      let overHero = false;

      function leave() {
        active?.style.removeProperty("transform");
        active?.classList.remove("tilting");
        for (const layer of layers) layer.style.removeProperty("transform");
        glare?.remove();
        active = bounds = glare = null;
        layers = [];
      }
      function draw() {
        frame = 0;
        if (glow) {
          glow.style.opacity = "1";
          glow.style.transform = `translate3d(${x - 210}px,${y - 210}px,0)`;
        }
        if (hero && overHero) {
          hero.style.setProperty("--px", String(x / innerWidth * 2 - 1));
          hero.style.setProperty("--py", String(y / innerHeight * 2 - 1));
        }
        if (!active || !bounds) return;
        const dx = Math.max(-0.5, Math.min(0.5, (x - bounds.left) / bounds.width - 0.5));
        const dy = Math.max(-0.5, Math.min(0.5, (y - bounds.top) / bounds.height - 0.5));
        const max = Number(active.dataset.tiltMax || 10);
        active.style.transform = `perspective(1000px) rotateX(${-dy * max * 2}deg) rotateY(${dx * max * 2}deg)`;
        for (const layer of layers) layer.style.transform = `translateZ(${Number(layer.dataset.layer)}px)`;
        if (glare) glare.style.transform = `translate(${dx * 60}%, ${dy * 60}%)`;
      }
      function move(event: PointerEvent) {
        x = event.clientX;
        y = event.clientY;
        if (!frame) frame = requestAnimationFrame(draw);
      }
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach(card => {
        card.addEventListener("pointerenter", event => {
          leave();
          active = card;
          bounds = card.getBoundingClientRect();
          card.classList.add("tilting");
          layers = Array.from(card.querySelectorAll<HTMLElement>("[data-layer]"));
          if (card.hasAttribute("data-tilt-glare")) {
            glare = document.createElement("span");
            glare.className = "tilt-glare";
            glare.setAttribute("aria-hidden", "true");
            card.appendChild(glare);
          }
          move(event);
        }, options);
        card.addEventListener("pointerleave", leave, options);
      });
      window.addEventListener("scroll", leave, options);
      hero?.addEventListener("pointerenter", () => { overHero = true; }, options);
      hero?.addEventListener("pointerleave", () => {
        overHero = false;
        hero.style.removeProperty("--px");
        hero.style.removeProperty("--py");
      }, options);
      window.addEventListener("pointermove", move, options);
      document.addEventListener("pointerleave", () => {
        cancelAnimationFrame(frame);
        frame = 0;
        if (glow) glow.style.opacity = "0";
        leave();
      }, options);
      cleanup = () => {
        controller.abort();
        cancelAnimationFrame(frame);
        if (glow) glow.style.opacity = "0";
        leave();
      };
    }
    configure();
    media.addEventListener("change", configure);
    return () => {
      observer.disconnect();
      cleanup();
      media.removeEventListener("change", configure);
    };
  }, []);
  return null;
}
