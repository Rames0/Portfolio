import type { Metadata } from "next";
import "./globals.css";
import "./portfolio-3d.css";
import ClientBody from "./ClientBody";
import { GoogleAnalytics, MicrosoftClarity } from "./analytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://rameshmaharjan.info.np"),
  title: {
    default: "Ramesh Maharjan | Full-Stack Engineer",
    template: "%s | Ramesh Maharjan",
  },
  description:
    "Ramesh Maharjan is a Full-Stack Engineer and Creative Technologist in Kathmandu, Nepal. Specializing in high-performance React, Next.js, Node.js, Laravel, and WebGL architectures.",
  keywords: [
    "Ramesh Maharjan",
    "Full-Stack Engineer Nepal",
    "Next.js Developer Kathmandu",
    "React Architect",
    "TypeScript Developer",
    "Laravel API Engineer",
    "Nepal Incubation & Research Center",
    "Creative Technologist",
    "PostgreSQL",
    "Enterprise System Architecture",
    "Generative Web UI",
  ],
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
    title: "Ramesh Maharjan | Full-Stack Engineer",
    description:
      "Explore the technical portfolio of Ramesh Maharjan. Showcasing resilient systems, Next.js / React ecosystems, backend API design in Laravel/Java, and tactile web experiments.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@rameshdev",
    creator: "@rameshdev",
    title: "Ramesh Maharjan | Generative UI & Full-Stack Engineer",
    description:
      "Explore my interactive developer portfolio covering resilient backends (Laravel/Django) and tactile web frontends (Next.js/React).",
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
              "@graph": [
                {
                  "@type": "ProfilePage",
                  "@id": "https://rameshmaharjan.info.np/#webpage",
                  url: "https://rameshmaharjan.info.np",
                  name: "Ramesh Maharjan | Full-Stack Engineer",
                  description:
                    "Portfolio of Ramesh Maharjan, a full-stack developer in Kathmandu specializing in Next.js, React, Laravel, and enterprise architecture.",
                  isPartOf: { "@id": "https://rameshmaharjan.info.np/#website" },
                  mainEntity: { "@id": "https://rameshmaharjan.info.np/#person" },
                  about: { "@id": "https://rameshmaharjan.info.np/#person" },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://rameshmaharjan.info.np/#website",
                  url: "https://rameshmaharjan.info.np",
                  name: "Ramesh Maharjan - Engineering Portfolio",
                  publisher: { "@id": "https://rameshmaharjan.info.np/#person" },
                  inLanguage: "en-US",
                },
                {
                  "@type": "Person",
                  "@id": "https://rameshmaharjan.info.np/#person",
                  name: "Ramesh Maharjan",
                  alternateName: "ramesh0",
                  jobTitle: ["Full-Stack Engineer", "Creative Technologist"],
                  url: "https://rameshmaharjan.info.np",
                  image: "https://rameshmaharjan.info.np/Profile.jpeg",
                  description:
                    "Full-Stack Engineer based in Kathmandu, Nepal. Specialist in React.js, Next.js frontends, and Laravel, Node.js backend architectures.",
                  sameAs: [
                    "https://github.com/Rames0",
                    "https://www.linkedin.com/in/ramesh-mhr-1b0514337",
                    "https://twitter.com/rameshdev",
                    "https://www.rameshmaharjan.info.np/",
                  ],
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Kathmandu",
                    addressRegion: "Bagmati",
                    addressCountry: "NP",
                  },
                  email: "mhrjan0@gmail.com",
                  alumniOf: {
                    "@type": "CollegeOrUniversity",
                    name: "Tribhuvan University",
                  },
                  worksFor: {
                    "@type": "Organization",
                    name: "Nepal Incubation & Research Center",
                  },
                  knowsAbout: [
                    "Full-Stack Web Development",
                    "System Architecture",
                    "TypeScript",
                    "React.js",
                    "Next.js",
                    "Laravel (PHP)",
                    "Python Django",
                    "PostgreSQL",
                    "MariaDB",
                    "Web Audio API",
                    "Hardware-level Interaction",
                  ],
                },
                {
                  "@type": "SoftwareApplication",
                  "@id": "https://rameshmaharjan.info.np/#speaker-cleaner",
                  name: "Zero-Harm Acoustic Speaker Cleaner Engine",
                  applicationCategory: "MultimediaApplication",
                  creator: { "@id": "https://rameshmaharjan.info.np/#person" },
                  operatingSystem: "Web",
                  description:
                    "A hardware-safe web utility utilizing Web Audio API algorithms, Butterworth filters, and Helmholtz resonance to eject water and particulate debris from mobile speakers.",
                },
                {
                  "@type": "CreativeWork",
                  "@id": "https://rameshmaharjan.info.np/#gwp-portal",
                  name: "GWP - Government Web Portal",
                  genre: "Civic Public Infrastructure",
                  creator: { "@id": "https://rameshmaharjan.info.np/#person" },
                  abstract:
                    "Secure, highly-available centralized portal consolidating 50+ government services for citizens with strict WCAG compliance and RBAC access, built on Java and Grails.",
                  text: "Java, Grails Engine, Spring Security, MariaDB, HTML/CSS",
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body suppressHydrationWarning className="antialiased is-intro">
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
