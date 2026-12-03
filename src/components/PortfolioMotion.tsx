"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isReducedMotionEnabled } from "@/lib/useReducedMotion";

export function PortfolioMotion() {
  useEffect(() => {
    const motionOff = isReducedMotionEnabled();
    const hasGsap = typeof gsap !== "undefined";
    if (hasGsap) gsap.registerPlugin(ScrollTrigger);

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      ("ontouchstart" in window && window.innerWidth < 1024);

    const damp = (current: number, target: number, smoothing: number, dt: number) =>
      current + (target - current) * (1 - Math.exp(-smoothing * dt));
    const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

    const state = {
      scroll: window.scrollY,
      progress: 0,
      velocity: 0,
      lenis: null as Lenis | null,
      locked: true,
      isTouch,
    };

    const updateProgress = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      state.progress = clamp(state.scroll / max, 0, 1);
    };

    const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));
    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

    let lenisInstance: Lenis | null = null;
    let cleanupTicker: (() => void) | null = null;

    if (!motionOff && !isTouch) {
      const lenis = new Lenis({
        duration: 1.25,
        easing: easeOutExpo,
        smoothWheel: true,
        wheelMultiplier: 1.0,
      });
      lenisInstance = lenis;
      state.lenis = lenis;

      state.locked = false;

      lenis.on("scroll", (e: { scroll: number; velocity: number }) => {
        state.scroll = e.scroll;
        state.velocity = e.velocity;
        updateProgress();
        if (hasGsap) ScrollTrigger.update();
      });

      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(500, 33);
      cleanupTicker = () => gsap.ticker.remove(tick);
    } else {
      let lastY = window.scrollY;
      let lastT = performance.now();
      const onScroll = () => {
        const now = performance.now();
        const dt = Math.max(1, now - lastT);
        state.velocity = (((window.scrollY - lastY) / dt) * 16);
        lastY = window.scrollY;
        lastT = now;
        state.scroll = window.scrollY;
        updateProgress();
      };
      window.addEventListener("scroll", onScroll, { passive: true });

      let decayRaf = 0;
      const decay = () => {
        state.velocity *= 0.9;
        decayRaf = requestAnimationFrame(decay);
      };
      decayRaf = requestAnimationFrame(decay);
    }

    const scrollTo = (target: string | number | HTMLElement, opts: { offset?: number; duration?: number; immediate?: boolean } = {}) => {
      const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : (target instanceof HTMLElement ? target : null);
      const offset = opts.offset ?? -72;
      const y = typeof target === "number" ? target : (el ? el.getBoundingClientRect().top + window.scrollY + offset : 0);
      if (state.lenis) {
        state.lenis.scrollTo(y, {
          duration: opts.duration ?? 1.6,
          easing: easeOutQuart,
          immediate: !!opts.immediate,
        });
        return;
      }
      if (opts.immediate || !hasGsap) {
        window.scrollTo(0, y);
        return;
      }
      const from = window.scrollY;
      gsap.to(
        { v: from },
        {
          v: y,
          duration: opts.duration ?? 1.2,
          ease: "power4.out",
          onUpdate: function () {
            const targets = this.targets() as { v: number }[];
            if (targets && targets[0]) window.scrollTo(0, targets[0].v);
          },
        },
      );
    };

    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const a = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id.length < 2 || !document.querySelector(id)) return;
      e.preventDefault();
      scrollTo(id);
      history.replaceState(null, "", id);
    };
    document.addEventListener("click", onAnchorClick);

    // Expose global window.Smooth
    (window as unknown as {
      Smooth?: {
        state: typeof state;
        damp: typeof damp;
        clamp: typeof clamp;
        scrollTo: typeof scrollTo;
        unlock: () => void;
        lock: () => void;
        refresh: () => void;
      };
    }).Smooth = {
      state,
      damp,
      clamp,
      scrollTo,
      unlock() {
        state.locked = false;
        if (state.lenis) state.lenis.start();
        document.documentElement.classList.remove("scroll-locked");
        if (hasGsap) ScrollTrigger.refresh();
      },
      lock() {
        state.locked = true;
        if (state.lenis) state.lenis.stop();
        document.documentElement.classList.add("scroll-locked");
      },
      refresh() {
        if (hasGsap) ScrollTrigger.refresh();
      },
    };

    /* ------------------------------------------------------------------ */
    /* TILT ENGINE                                                         */
    /* ------------------------------------------------------------------ */
    interface TiltItem {
      el: HTMLElement;
      inner: HTMLElement;
      max: number;
      layers: HTMLElement[];
      glare: HTMLElement | null;
      tx: number;
      ty: number;
      cx: number;
      cy: number;
      hover: number;
      hoverT: number;
      rect: DOMRect | null;
      active: boolean;
    }
    const tilts: TiltItem[] = [];
    let tiltRaf = 0;

    if (!motionOff) {
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        if (el.classList.contains("has-tilt")) return;
        const max = parseFloat(el.dataset.tiltMax || "10");
        const inner = document.createElement("div");
        inner.className = "tilt-inner";
        while (el.firstChild) {
          inner.appendChild(el.firstChild);
        }
        el.appendChild(inner);
        el.classList.add("has-tilt");

        const layers = Array.from(inner.querySelectorAll<HTMLElement>("[data-layer]"));
        let glare: HTMLElement | null = null;
        if (el.hasAttribute("data-tilt-glare")) {
          glare = document.createElement("div");
          glare.className = "tilt-glare";
          inner.appendChild(glare);
        }

        const t: TiltItem = {
          el,
          inner,
          max,
          layers,
          glare,
          tx: 0.5,
          ty: 0.5,
          cx: 0.5,
          cy: 0.5,
          hover: 0,
          hoverT: 0,
          rect: null,
          active: false,
        };

        el.addEventListener("pointerenter", () => {
          t.rect = el.getBoundingClientRect();
          t.hoverT = 1;
        });
        el.addEventListener(
          "pointermove",
          (e) => {
            if (!t.rect) t.rect = el.getBoundingClientRect();
            t.tx = Math.min(1, Math.max(0, (e.clientX - t.rect.left) / t.rect.width));
            t.ty = Math.min(1, Math.max(0, (e.clientY - t.rect.top) / t.rect.height));
          },
          { passive: true },
        );
        el.addEventListener("pointerleave", () => {
          t.rect = null;
          t.hoverT = 0;
          t.tx = 0.5;
          t.ty = 0.5;
        });
        tilts.push(t);
      });

      let lastTilt = performance.now();
      const tiltLoop = (now: number) => {
        const dt = Math.min(0.05, (now - lastTilt) / 1000);
        lastTilt = now;
        for (const t of tilts) {
          t.cx = damp(t.cx, t.tx, t.hoverT ? 7.5 : 4, dt);
          t.cy = damp(t.cy, t.ty, t.hoverT ? 7.5 : 4, dt);
          t.hover = damp(t.hover, t.hoverT, 5, dt);
          if (t.hover < 0.002 && !t.hoverT) {
            if (t.active) {
              t.active = false;
              t.inner.style.transform = "";
              t.layers.forEach((l) => {
                l.style.transform = "";
              });
              if (t.glare) t.glare.style.opacity = "0";
            }
            continue;
          }
          t.active = true;
          const rx = (0.5 - t.cy) * t.max * 2 * t.hover;
          const ry = (t.cx - 0.5) * t.max * 2 * t.hover;
          t.inner.style.transform = `perspective(1000px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) translateZ(${(14 * t.hover).toFixed(2)}px)`;
          t.layers.forEach((l) => {
            const z = parseFloat(l.dataset.layer || "30") * t.hover;
            l.style.transform = `translateZ(${z.toFixed(1)}px) translate(${((t.cx - 0.5) * z * 0.25).toFixed(2)}px, ${((t.cy - 0.5) * z * 0.25).toFixed(2)}px)`;
          });
          if (t.glare) {
            t.glare.style.setProperty("--gx", `${(t.cx * 100).toFixed(1)}%`);
            t.glare.style.setProperty("--gy", `${(t.cy * 100).toFixed(1)}%`);
            t.glare.style.opacity = t.hover.toFixed(3);
          }
        }
        tiltRaf = requestAnimationFrame(tiltLoop);
      };
      tiltRaf = requestAnimationFrame(tiltLoop);
    }

    /* ------------------------------------------------------------------ */
    /* SCROLL CHOREOGRAPHY (GSAP ScrollTrigger)                           */
    /* ------------------------------------------------------------------ */
    const ctx = gsap.context(() => {
      if (motionOff || !hasGsap) return;

      // Project thumbnails parallax
      document.querySelectorAll<HTMLElement>(".project-thumb img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -8, scale: 1.18 },
          {
            yPercent: 8,
            scale: 1.18,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest(".project-card"),
              start: "top bottom",
              end: "bottom top",
              scrub: 0.85,
            },
          },
        );
      });

      // Timeline spine growth
      const spine = document.querySelector<HTMLElement>(".timeline-spine");
      if (spine) {
        gsap.fromTo(
          spine,
          { scaleY: 0, transformOrigin: "50% 0%" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".timeline",
              start: "top 85%",
              end: "bottom 60%",
              scrub: 0.8,
            },
          },
        );
      }

    });

    // Velocity skew on main
    let skewRaf = 0;
    if (!motionOff && state.lenis) {
      const main = document.querySelector<HTMLElement>("main");
      if (main) {
        let skew = 0;
        let lastSkew = performance.now();
        const skewLoop = (now: number) => {
          const dt = Math.min(0.05, (now - lastSkew) / 1000);
          lastSkew = now;
          const target = Math.max(-1.8, Math.min(1.8, state.velocity * 0.025));
          skew = damp(skew, target, 6, dt);
          main.style.transform = Math.abs(skew) < 0.001 ? "" : `skewY(${skew.toFixed(3)}deg)`;
          skewRaf = requestAnimationFrame(skewLoop);
        };
        skewRaf = requestAnimationFrame(skewLoop);
      }
    }

    // Hero depth
    let heroRaf = 0;
    if (!motionOff && finePointer) {
      const hero = document.getElementById("hero");
      const chips = Array.from(document.querySelectorAll<HTMLElement>(".float-chip"));
      if (hero) {
        let tx = 0;
        let ty = 0;
        let cx = 0;
        let cy = 0;
        let lastHero = performance.now();
        const onHeroPointer = (e: PointerEvent) => {
          tx = (e.clientX / window.innerWidth - 0.5) * 2;
          ty = (e.clientY / window.innerHeight - 0.5) * 2;
        };
        const onHeroLeave = () => {
          tx = 0;
          ty = 0;
        };
        hero.addEventListener("pointermove", onHeroPointer, { passive: true });
        hero.addEventListener("pointerleave", onHeroLeave);

        const heroLoop = (now: number) => {
          const dt = Math.min(0.05, (now - lastHero) / 1000);
          lastHero = now;
          cx = damp(cx, tx, 3.8, dt);
          cy = damp(cy, ty, 3.8, dt);
          hero.style.setProperty("--px", cx.toFixed(4));
          hero.style.setProperty("--py", cy.toFixed(4));
          chips.forEach((c) => {
            const z = parseFloat(c.dataset.layer || "60");
            c.style.translate = `${(cx * z * 0.35).toFixed(2)}px ${(cy * z * 0.3).toFixed(2)}px`;
          });
          heroRaf = requestAnimationFrame(heroLoop);
        };
        heroRaf = requestAnimationFrame(heroLoop);
      }
    }

    // Cursor glow
    let glowRaf = 0;
    if (!motionOff && finePointer) {
      const glow = document.getElementById("cursor-glow");
      if (glow) {
        let x = window.innerWidth / 2;
        let y = window.innerHeight / 2;
        let tx = x;
        let ty = y;
        let lastGlow = performance.now();
        const onPointer = (e: PointerEvent) => {
          tx = e.clientX;
          ty = e.clientY;
          glow.style.opacity = "1";
        };
        const onMouseLeave = () => {
          glow.style.opacity = "0";
        };
        window.addEventListener("pointermove", onPointer, { passive: true });
        document.addEventListener("mouseleave", onMouseLeave);

        const glowLoop = (now: number) => {
          const dt = Math.min(0.05, (now - lastGlow) / 1000);
          lastGlow = now;
          x = damp(x, tx, 10, dt);
          y = damp(y, ty, 10, dt);
          glow.style.transform = `translate3d(${(x - 210).toFixed(1)}px, ${(y - 210).toFixed(1)}px, 0)`;
          glowRaf = requestAnimationFrame(glowLoop);
        };
        glowRaf = requestAnimationFrame(glowLoop);
      }
    }

    // Global refresh triggers
    const triggerRefresh = () => {
      if (hasGsap) ScrollTrigger.refresh();
    };
    window.addEventListener("intro:done", () => {
      triggerRefresh();
      setTimeout(triggerRefresh, 150);
      setTimeout(triggerRefresh, 700);
      setTimeout(triggerRefresh, 1500);
    });
    window.addEventListener("resize", triggerRefresh);

    return () => {
      ctx.revert();
      if (cleanupTicker) cleanupTicker();
      if (lenisInstance) lenisInstance.destroy();
      cancelAnimationFrame(tiltRaf);
      cancelAnimationFrame(skewRaf);
      cancelAnimationFrame(heroRaf);
      cancelAnimationFrame(glowRaf);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("resize", triggerRefresh);
    };
  }, []);

  return null;
}
