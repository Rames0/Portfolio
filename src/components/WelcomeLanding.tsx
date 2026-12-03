"use client";

import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";

export function PortfolioEntrance({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [show, setShow] = useState(true);
  const [canSkip, setCanSkip] = useState(false);

  const dismiss = useCallback(() => {
    document.documentElement.classList.remove("welcome-first");
    try { sessionStorage.setItem("portfolio-intro-seen", "1"); } catch {}
    setShow(false);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const element = dialog.current;
    if (!show || !element || !root.classList.contains("welcome-first")) {
      root.classList.remove("welcome-first");
      setShow(false);
      return;
    }

    element.showModal();
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    window.addEventListener("portfolio-intro-end", dismiss);
    preference.addEventListener("change", dismiss);
    const elapsed = performance.now() - Number(root.dataset.introStarted);
    const skip = window.setTimeout(() => setCanSkip(true), Math.max(0, 1000 - elapsed));
    return () => {
      clearTimeout(skip);
      window.removeEventListener("portfolio-intro-end", dismiss);
      preference.removeEventListener("change", dismiss);
      element.close();
    };
  }, [show, dismiss]);

  return <>
    {show && <dialog ref={dialog} className="intro-overlay" aria-labelledby="welcome-title" onCancel={dismiss}>
      <div className="intro-grid" aria-hidden="true" />
      <div className="intro-vignette" aria-hidden="true" />
      <div className="intro-stage">
      <p className="intro-eyebrow">Developer portfolio</p>
      <div className="intro-cube-wrap" aria-hidden="true"><div className="intro-cube">
        {["front", "back", "right", "left", "top", "bottom"].map((face, index) =>
          <span key={face} className={`cube-face cube-${face}`}>{["RM", "3D", "</>", "{ }", "NP", "UX"][index]}</span>)}
      </div></div>
      <p id="welcome-title" className="intro-title">
        <span className="intro-line">Ramesh Maharjan</span>
        <span className="intro-line intro-line-accent">Full-Stack Developer</span>
      </p>
      <div className="intro-progress-track welcome-countdown" aria-hidden="true"><div className="intro-progress-bar" /></div>
      {canSkip && <button type="button" className="btn btn-outline" onClick={dismiss}>Skip intro</button>}
    </div>
    </dialog>}
    {children}
  </>;
}
