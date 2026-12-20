import type { ReactNode } from "react";

export function PortfolioEntrance({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="intro-overlay intro-badge" aria-hidden="true">
        <div className="intro-grid" />
        <div className="intro-vignette" />
        <div className="intro-stage">
          <p className="intro-eyebrow">Developer portfolio</p>
          <div className="intro-cube-wrap" aria-hidden="true">
            <div className="intro-cube">
              {["front", "back", "right", "left", "top", "bottom"].map(
                (face, index) => (
                  <span key={face} className={`cube-face cube-${face}`}>
                    {["RM", "3D", "</>", "{ }", "NP", "UX"][index]}
                  </span>
                ),
              )}
            </div>
          </div>
          <p className="intro-title">
            <span className="intro-line">Ramesh Maharjan</span>
            <span className="intro-line intro-line-accent">
              Full-Stack Developer
            </span>
          </p>
          <div className="intro-progress-track">
            <div className="intro-progress-bar" />
          </div>
        </div>
      </div>
      {children}
    </>
  );
}
