"use client";

import { useEffect } from "react";
import { ThemeProvider } from "@/lib/theme";

export default function ClientBody({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.querySelectorAll<HTMLLinkElement>("link[data-portfolio-styles]").forEach(link => {
      link.media = "all";
    });
  }, []);
  return (
    <ThemeProvider>
      <div className="antialiased min-h-screen">{children}</div>
    </ThemeProvider>
  );
}
