import type { Metadata } from "next";
import "./globals.css";
import "./portfolio-3d.css";
import ClientBody from "./ClientBody";
import { GoogleAnalytics, MicrosoftClarity } from "./analytics";

const description = "Ramesh Maharjan is a full-stack developer at NIRC Nepal. Explore his restaurant POS, multilingual directory, and web interface projects.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rameshmaharjan.info.np"),
  title: {
    default: "Ramesh Maharjan | Full-Stack Developer",
    template: "%s | Ramesh Maharjan",
  },
  description,
  keywords: ["Ramesh Maharjan", "Full-Stack Developer Nepal", "NIRC Nepal", "Next.js"],
  authors: [{ name: "Ramesh Maharjan", url: "https://rameshmaharjan.info.np" }],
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
    url: "https://rameshmaharjan.info.np",
    siteName: "Ramesh Maharjan — Engineering Portfolio",
    title: "Ramesh Maharjan | Full-Stack Developer",
    description,
  },
  twitter: {
    card: "summary_large_image",
    site: "@rameshdev",
    creator: "@rameshdev",
    title: "Ramesh Maharjan | Full-Stack Developer",
    description,
  },
  alternates: {
    canonical: "https://rameshmaharjan.info.np",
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
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/css/all.min.css"
        />
        <script
          id="motion-init"
          dangerouslySetInnerHTML={{
            __html:
              '(function(){var p=new URLSearchParams(location.search).get("motion");if(p==="off"){document.documentElement.classList.add("motion-off");}else{document.documentElement.classList.remove("motion-off");}})()',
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
              "@id": "https://rameshmaharjan.info.np/#person",
              name: "Ramesh Maharjan",
              jobTitle: "Full-Stack Developer",
              url: "https://rameshmaharjan.info.np",
              image: "https://rameshmaharjan.info.np/Profile.jpeg",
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
