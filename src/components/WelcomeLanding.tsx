"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

export function PortfolioEntrance({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [show, setShow] = useState(true);
  const [canSkip, setCanSkip] = useState(false);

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
    const dismiss = () => setShow(false);
    preference.addEventListener("change", dismiss);
    const skip = window.setTimeout(() => setCanSkip(true), 1000);
    const end = window.setTimeout(dismiss, 3500);
    return () => {
      clearTimeout(skip);
      clearTimeout(end);
      preference.removeEventListener("change", dismiss);
      element.close();
    };
  }, [show]);

  return <>
    {show && <dialog ref={dialog} className="intro-overlay" aria-labelledby="welcome-title" onCancel={() => setShow(false)}>
      <div className="intro-grid" aria-hidden="true" />
      <div className="intro-vignette" aria-hidden="true" />
      <div className="intro-stage">
      <p className="intro-eyebrow">Ramesh Maharjan &middot; Full-Stack Developer</p>
      <div className="intro-cube-wrap" aria-hidden="true"><div className="intro-cube">
        {["front", "back", "right", "left", "top", "bottom"].map((face, index) =>
          <span key={face} className={`cube-face cube-${face}`}>{["RM", "3D", "</>", "{ }", "NP", "UX"][index]}</span>)}
      </div></div>
      <p id="welcome-title" className="intro-title">
        <span className="intro-line">Building web apps</span>
        <span className="intro-line intro-line-accent">in Kathmandu.</span>
      </p>
      <div className="intro-progress-track welcome-countdown" aria-hidden="true"><div className="intro-progress-bar" /></div>
      {canSkip && <button type="button" className="btn btn-outline" onClick={() => setShow(false)}>Skip intro</button>}
    </div>
    </dialog>}
    {children}
  </>;
}
