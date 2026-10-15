"use client";

import { ScrollTypewriter } from "./ScrollTypewriter";

export interface ScrollTypingSectionHeaderProps {
  tag: string;
  title: string;
  lead: string;
  className?: string;
}

export function ScrollTypingSectionHeader({
  tag,
  title,
  lead,
  className = "",
}: ScrollTypingSectionHeaderProps) {
  return (
    <header className={`section-header-block ${className}`}>
      <div className="section-tag">
        <span className="line" aria-hidden="true" />
        <ScrollTypewriter text={tag} as="span" speed={18} delay={0} />
      </div>
      {/* Keep meaningful content readable without scrolling or animation. */}
      <h2 className="section-title">{title}</h2>
      <p className="section-lead">{lead}</p>
    </header>
  );
}
