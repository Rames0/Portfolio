"use client";

import { type ReactNode, useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

export function PortfolioEntrance({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const [show, setShow] = useState(false);
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (reduced || params.has("skip") || params.has("static")) return;
    setShow(true);
    const skip = window.setTimeout(() => setCanSkip(true), 1000);
    const end = window.setTimeout(() => setShow(false), 3500);
    return () => { clearTimeout(skip); clearTimeout(end); };
  }, [reduced]);

  return <>
    {show && !reduced && <aside className="intro-preview" aria-label="Portfolio intro">
      <div className="intro-cube-wrap" aria-hidden="true"><div className="intro-cube">
        {["front", "back", "right", "left", "top", "bottom"].map((face, index) =>
          <span key={face} className={`cube-face cube-${face}`}>{["RM", "3D", "</>", "{ }", "NP", "UX"][index]}</span>)}
      </div></div>
      {canSkip && <button type="button" className="btn btn-outline" onClick={() => setShow(false)}>Skip intro</button>}
    </aside>}
    {children}
  </>;
}
