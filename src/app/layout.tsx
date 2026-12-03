import type { Metadata } from "next";
import "./globals.css";
import "./portfolio-3d.css";
import ClientBody from "./ClientBody";
import { GoogleAnalytics, MicrosoftClarity } from "./analytics";

const description = "Explore Ramesh Maharjan's portfolio. Based in Kathmandu, he builds full-stack applications at NIRC Nepal using Grails, MySQL, Node.js, and Next.js.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rameshmaharjan.info.np"),
  title: {
    default: "Ramesh Maharjan | Full-Stack Developer",
    template: "%s | Ramesh Maharjan",
  },
  description,
  keywords: ["Ramesh Maharjan", "Full-Stack Developer Nepal", "NIRC Nepal", "Next.js"],
  authors: [{ name: "Ramesh Maharjan", url: "https://www.rameshmaharjan.info.np" }],
  creator: "Ramesh Maharjan",
  publisher: "Ramesh Maharjan",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://www.rameshmaharjan.info.np",
    siteName: "Ramesh Maharjan — Engineering Portfolio",
    title: "Ramesh Maharjan | Full-Stack Developer",
    description,
  },
  twitter: {
    card: "summary_large_image",
    images: [{ url: "/opengraph-image", alt: "Ramesh Maharjan, full-stack developer in Kathmandu" }],
    title: "Ramesh Maharjan | Full-Stack Developer",
    description,
  },
  alternates: {
    canonical: "https://www.rameshmaharjan.info.np",
  },
  verification: {
    google: "tBq-YUyYidrrfTTz27-QIGCEGhowp57xv6X4szIFoc8",
  },
  category: "technology",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a0c10",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="dark" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;600&display=swap"
          rel="stylesheet" media="print" data-portfolio-styles=""
        />
        <link
          rel="stylesheet" media="print" data-portfolio-styles=""
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/css/all.min.css"
        />
        <script
          id="motion-init"
          dangerouslySetInnerHTML={{
            __html:
              `(() => {
                const root = document.documentElement;
                const params = new URLSearchParams(location.search);
                const motionOff = params.get("motion") === "off";
                root.classList.toggle("motion-off", motionOff);
                try { if (sessionStorage.getItem("portfolio-intro-seen") === "1") return; } catch {}
                if (location.pathname === "/" && !params.has("skip") && !params.has("static") &&
                    !motionOff && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
                  root.classList.add("welcome-first");
                  // Release the page even if the application bundle fails to hydrate.
                  root.dataset.introStarted = String(performance.now());
                  setTimeout(() => {
                    if (!root.classList.contains("welcome-first")) return;
                    root.classList.remove("welcome-first");
                    try { sessionStorage.setItem("portfolio-intro-seen", "1"); } catch {}
                    window.dispatchEvent(new Event("portfolio-intro-end"));
                  }, 3000);
                }
              })()`,
          }}
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem("ramesh_portfolio_theme");var d=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";var t=s||d;document.documentElement.setAttribute("data-theme",t);if(t==="dark"){document.documentElement.classList.add("dark");document.documentElement.classList.remove("light");}else{document.documentElement.classList.add("light");document.documentElement.classList.remove("dark");}}catch(e){}})()`,
          }}
        />

        <script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": "https://www.rameshmaharjan.info.np/#person",
              name: "Ramesh Maharjan",
              jobTitle: "Full-Stack Developer",
              url: "https://www.rameshmaharjan.info.np",
              image: "https://www.rameshmaharjan.info.np/Profile.jpeg",
              worksFor: { "@type": "Organization", name: "NIRC Nepal" },
              alumniOf: { "@type": "CollegeOrUniversity", name: "Tribhuvan University" },
              sameAs: ["https://github.com/Rames0", "https://www.linkedin.com/in/ramesh-mhr-1b0514337"],
            }).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
        {process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID && (
          <MicrosoftClarity
            clarityId={process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID}
          />
        )}
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}
