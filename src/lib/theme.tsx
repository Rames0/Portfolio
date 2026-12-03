"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { isReducedMotionEnabled } from "./useReducedMotion";
import { soundEngine } from "@/lib/haptics";

export type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: (event: React.MouseEvent<HTMLButtonElement>) => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = "ramesh_portfolio_theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const switching = React.useRef(false);

  useEffect(() => {
    // Read saved preference or system preference
    const saved = localStorage.getItem(STORAGE_KEY) as Theme | null;
    let initial: Theme = "dark";

    if (saved === "light" || saved === "dark") {
      initial = saved;
    } else if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: light)").matches
    ) {
      initial = "light";
    }

    setThemeState(initial);
    applyTheme(initial);

  }, []);

  const applyTheme = (t: Theme) => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.setAttribute("data-theme", t);
    if (t === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  };

  const setTheme = (t: Theme) => {
    setThemeState(t);
    applyTheme(t);
    window.dispatchEvent(new CustomEvent("theme:change", { detail: { theme: t } }));
    try {
      localStorage.setItem(STORAGE_KEY, t);
    } catch {}
  };

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (switching.current) return;
    const next = theme === "dark" ? "light" : "dark";
    soundEngine.modeSwitch();
    if (isReducedMotionEnabled()) {
      setTheme(next);
      return;
    }
    const root = document.documentElement;
    if (typeof document.startViewTransition !== "function") {
      root.classList.add("theme-fade");
      setTheme(next);
      window.setTimeout(() => root.classList.remove("theme-fade"), 400);
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.detail ? event.clientX : bounds.left + bounds.width / 2;
    const y = event.detail ? event.clientY : bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    switching.current = true;
    const transition = document.startViewTransition(() => flushSync(() => setTheme(next)));
    transition.ready.then(() => {
      const origin = `at ${x}px ${y}px`;
      root.animate(
        { clipPath: [`circle(0px ${origin})`, `circle(${radius}px ${origin})`] },
        { duration: 550, easing: "cubic-bezier(0.33, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    }).catch(() => {});
    transition.finished.finally(() => { switching.current = false; });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    return {
      theme: "dark",
      toggleTheme: () => {},
      setTheme: () => {},
    };
  }
  return context;
}
