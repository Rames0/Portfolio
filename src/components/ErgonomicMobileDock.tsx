"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/lib/theme";

const SCROLL_IDLE_MS = 180;

export function ErgonomicMobileDock() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let idleTimer: ReturnType<typeof setTimeout> | undefined;
    let ticking = false;
    let lastY = window.scrollY;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 2) {
        lastY = y;
        setHidden(true);
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => setHidden(false), SCROLL_IDLE_MS);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(idleTimer);
    };
  }, []);

  const isDark = theme === "dark";

  return (
    <nav
      className={`mobile-dock${hidden ? " is-docked-hidden" : ""}`}
      aria-label="Mobile navigation dock"
      aria-hidden={hidden}
    >
      <a href="#hero">
        <i className="fa-solid fa-compass" />
        <span>Top</span>
      </a>
      <a href="#work">
        <i className="fa-solid fa-layer-group" />
        <span>Work</span>
      </a>
      <a href="#stack">
        <i className="fa-solid fa-cube" />
        <span>Stack</span>
      </a>
      {mounted && (
        <button
          type="button"
          onClick={toggleTheme}
          className="dock-theme-btn"
          aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          <i
            className={isDark ? "fa-solid fa-sun" : "fa-solid fa-moon"}
            style={{ color: isDark ? "#fbbf24" : "#0284c7" }}
          />
          <span>{isDark ? "Light" : "Dark"}</span>
        </button>
      )}
      <a href="#contact" className="dock-cta">
        <i className="fa-solid fa-envelope" />
        <span>Contact</span>
      </a>
    </nav>
  );
}
