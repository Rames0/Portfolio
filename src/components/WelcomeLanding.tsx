import type { ReactNode } from "react";

export function PortfolioEntrance({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="intro-badge" aria-hidden="true">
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
      </div>
      {children}
    </>
  );
}
