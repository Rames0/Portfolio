"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

export function isReducedMotionEnabled() {
  return window.matchMedia(query).matches ||
    new URLSearchParams(window.location.search).get("motion") === "off";
}

function subscribe(update: () => void) {
  const preference = window.matchMedia(query);
  preference.addEventListener("change", update);
  return () => preference.removeEventListener("change", update);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, isReducedMotionEnabled, () => true);
}

export const useMotionOff = usePrefersReducedMotion;
