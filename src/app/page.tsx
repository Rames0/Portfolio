"use client";

import { FormEvent, useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { recommendations } from "@/lib/recommendations";
import { createResume } from "@/lib/createResume";
import Image from "next/image";
import profilePic from "../../public/Profile.jpeg";
import ambienceImg from "../../public/Ambience.png";
import gwpImg from "../../public/GWP.png";
import kansaiImg from "../../public/Kansai.png";
import lucazImg from "../../public/Lucaz.png";
import rakminaImg from "../../public/Rakmina.png";
import samImg from "../../public/Sam.png";
import xoditorImg from "../../public/Xoditor.png";
import faviconSvg from "../../public/favicon.svg";

import dynamic from "next/dynamic";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
const AntigravityBackground = dynamic(() => import("@/components/AntigravityBackground").then(m => m.AntigravityBackground), { ssr: false });
import { ErgonomicMobileDock } from "@/components/ErgonomicMobileDock";

import { PortfolioEntrance } from "@/components/WelcomeLanding";
import { PortfolioMotion } from "@/components/PortfolioMotion";
import { FloatingTechIcons } from "@/components/FloatingTechIcons";
import { LightningPortrait } from "@/components/LightningPortrait";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ScrollTypingSectionHeader } from "@/components/ScrollTypingSectionHeader";
import { ScrollTypewriter } from "@/components/ScrollTypewriter";

const featuredPlatforms = [
  {
    category: "HOSPITALITY & REAL-TIME CONCURRENCY",
    title: "Restaurant Management System",
    subtitle: "Restaurant ordering and kitchen display",
    image: lucazImg,
    tags: [
      "Next.js",
      "MariaDB",
      "Node.js WebSockets",
      "Local-First Queue",
    ],
    role: "Full-stack developer",
    problem: "Kitchen staff need to see orders entered at the counter.",
    built: "Connected the order screen and kitchen display using WebSockets.",
    result: "Counter staff can keep entering orders during a connection drop. The order screen queues their changes.",
    caseStudy: {
      challenge: "Counter orders need to reach the kitchen, even when a connection drops.",
      decision: "I connected the order screen and kitchen display with WebSockets and queued changes locally. [ADD: restaurant sync trade-off considered]",
      reflection: "[ADD: restaurant change you would make and why]",
    },
    link: "https://lucazsoft.com/login",
  },
  {
    category: "BUSINESS WEBSITE",
    title: "Ambience Infosys",
    subtitle: "Corporate Software & Engineering Solutions Portal",
    image: ambienceImg,
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
    ],
    role: "Full-stack developer",
    problem: "Visitors need to understand the company’s services.",
    built: "Built service pages and an inquiry interface.",
    result: "Visitors can open a service description and send the team an inquiry from the same site.",
    link: "https://ambienceinfosys.com.np/",
  },
  {
    category: "MULTILINGUAL ACADEMIC DIRECTORY",
    title: "Rakmina Consultancy",
    subtitle: "Multilingual Global Academic Directory",
    image: rakminaImg,
    // [CONFIRM RAKMINA DATABASE] before naming a database or index.
    tags: ["Multilingual routing", "Directory search"],
    role: "Full-stack developer",
    problem: "Prospective students need to find study options in their language.",
    built: "Built multilingual directory views and search.",
    result: "Students can open a study listing from search and read it in their selected language.",
    caseStudy: {
      challenge: "Students need to move from search results to a listing in their chosen language.",
      decision: "I used locale-specific routes for browsing and search. [ADD: Rakmina routing trade-off considered]",
      reflection: "[ADD: Rakmina change you would make and why]",
    },
    link: "https://rakmina.nirc.com.np/",
  },
  {
    category: "GOVERNMENT SERVICES",
    title: "GWP | Government Public Services Portal",
    image: gwpImg,
    tags: [
      "Java",
      "Grails",
      "HTML",
      "JavaScript",
      "MySQL",
    ],
    role: "Full-stack developer (Grails and MySQL)",
    problem: "Government employees need a shared workspace to handle citizen requests.",
    built: "Developed the frontend and backend for the government employee portal.",
    result: "Government employees have one workspace for handling citizen requests.",
    link: null,
  },
  {
    category: "EDUCATION & ADMISSIONS PORTAL",
    title: "Kansai Japanese Language School",
    subtitle: "Academic Advisory & Course Enrollment Portal",
    image: kansaiImg,
    tags: ["Next.js", "MariaDB", "Tailwind CSS", "Node.js"],
    role: "Full-stack developer",
    problem: "Applicants need guidance through course enrollment.",
    built: "Built a multi-step intake form with field validation.",
    result: "Applicants see which field needs attention while completing the enrollment form.",
    link: "https://kansaijapaneselanguage.com.np/",
  },
  {
    category: "EXPERIMENTAL 3D & KINETIC WEB",
    title: "Sam Maharjan Creative Folio",
    subtitle: "Experimental Creative Technologist Folio",
    image: samImg,
    tags: ["Next.js 16", "Three.js", "WebGL Shaders", "Framer Motion"],
    role: "Full-stack developer",
    problem: "The portfolio needed a distinctive way to present creative work.",
    built: "Combined typography with interactive Three.js scenes.",
    result: "Visitors experience the work through interactive Three.js scenes alongside the portfolio typography.",
    link: "https://sammaharjan.com.np/home/",
  },
  {
    category: "EMBEDDABLE DOCUMENT EDITOR",
    title: "Xoditor",
    subtitle: "Rich Text, Tables, and Editable HTML",
    image: xoditorImg,
    tags: ["Vanilla JavaScript", "CodeMirror", "HTML Source", "Nepali Fonts"],
    role: "Frontend developer",
    problem: "Authors need rich text and direct access to the underlying HTML.",
    built: "Built table editing, Nepali font controls, and a CodeMirror source view.",
    result: "Authors can edit a table visually, then switch to its HTML source in the same document.",
    link: "https://xoditor.rameshmaharjan.info.np/",
  },
];

const capabilities = [
  { index: "01", icon: "fa-solid fa-code", title: "Web interfaces", desc: "Built React service pages for Ambience Infosys and a browser editor for Xoditor." },
  { index: "02", icon: "fa-solid fa-microchip", title: "Order updates", desc: "Connected counter orders to the restaurant kitchen display using WebSockets." },
  { index: "03", icon: "fa-solid fa-language", title: "Multilingual navigation", desc: "Developed directory search and language-specific routes for Rakmina." },
  { index: "04", icon: "fa-solid fa-cube", title: "Creative development", desc: "Used Three.js to bring interactive scenes into a creative portfolio." },
];

export default function Home() {
  const reduced = usePrefersReducedMotion();
  const [flipped, setFlipped] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const ready = () => setLoaded(true);
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true });
    return () => window.removeEventListener("load", ready);
  }, []);

  const [isDownloadingCV, setIsDownloadingCV] = useState(false);
  const [cvError, setCvError] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [formStatusType, setFormStatusType] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);

  useEffect(() => {
    const header = document.getElementById("site-header");
    const progress = document.getElementById("scroll-progress");
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav-link"));

    let shownProgress = 0;
    let rafId = 0;

    const onScroll = () => {
      const winSmooth = (window as unknown as { Smooth?: { state?: { scroll: number; progress: number } } }).Smooth;
      const S = winSmooth?.state;
      const y = S ? S.scroll : window.scrollY;
      if (header) {
        header.classList.toggle("is-scrolled", y > 10);
      }
      const target = S
        ? S.progress
        : (() => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            return max > 0 ? Math.min(1, y / max) : 0;
          })();
      shownProgress += (target - shownProgress) * 0.15;
      if (progress) {
        progress.style.transform = `scaleX(${shownProgress.toFixed(4)})`;
      }
      rafId = requestAnimationFrame(onScroll);
    };
    rafId = requestAnimationFrame(onScroll);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    // Active nav link highlight
    const sections = navLinks
      .map((a) => {
        const href = a.getAttribute("href");
        return href?.startsWith("#")
          ? document.getElementById(href.slice(1))
          : null;
      })
      .filter((section): section is HTMLElement => section !== null);

    const updateActiveNav = () => {
      navLinks.forEach((link) => link.removeAttribute("aria-current"));
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      if (scrollY + winHeight >= docHeight - 70) {
        navLinks.forEach((a) => {
          const active = a.getAttribute("href") === "#contact";
          a.classList.toggle("is-active", active);
          if (active) a.setAttribute("aria-current", "location");
        });
        return;
      }

      if (scrollY < 180) {
        navLinks.forEach((a) => a.classList.remove("is-active"));
        return;
      }

      let currentId = "";
      for (const sec of sections) {
        const top = sec.getBoundingClientRect().top;
        if (top <= 140) {
          currentId = sec.id;
        }
      }

      navLinks.forEach((a) => {
        const active = a.getAttribute("href") === `#${currentId}`;
        a.classList.toggle("is-active", active);
        if (active) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", updateActiveNav);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const winSmooth = (window as unknown as { Smooth?: { scrollTo: (target: string) => void } }).Smooth;
    if (winSmooth?.scrollTo) {
      winSmooth.scrollTo(href);
    } else {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }
    }
    history.replaceState(null, "", href);
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav-link"));
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === href));
  };

  const downloadCV = async () => {
    if (isDownloadingCV) return;
    setIsDownloadingCV(true);
    setCvError("");
    try {
      await createResume();
    } catch {
      setCvError("The CV could not be downloaded. Please try again.");
    } finally {
      setIsDownloadingCV(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("mhrjan0@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = "mailto:mhrjan0@gmail.com";
    }
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setFallbackMailto(null);
    const form = e.currentTarget;
    const formData = new FormData(form);
    if (formData.get("website")) {
      setFormStatusType("error");
      setFormStatus("Message could not be submitted.");
      return;
    }
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5) {
      setFormStatusType("error");
      setFormStatus("Please fill in your name, a valid email, and a message.");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    setIsSubmitting(true);
    setFormStatusType("loading");
    setFormStatus("Sending message via EmailJS…");

    const mailtoUrl = `mailto:mhrjan0@gmail.com?subject=${encodeURIComponent(
      subject || "Portfolio Inquiry",
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error("Missing EmailJS environment configuration");
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: name,
          from_name: name,
          user_name: name,
          email: email,
          user_email: email,
          reply_to: email,
          from_email: email,
          subject: subject || "New Portfolio Inquiry",
          message: message,
        },
        publicKey,
      );

      setFormStatusType("success");
      setFallbackMailto(null);
      setFormStatus("✓ Message sent successfully! I will get back to you shortly.");
      form.reset();
    } catch (err: unknown) {
      const errObj = err as { status?: number; text?: string; message?: string } | null;
      const errorText = errObj?.text || errObj?.message || JSON.stringify(err);
      console.error("EmailJS transmission error:", errorText);

      setFormStatusType("error");
      setFallbackMailto(mailtoUrl);

      setFormStatus(
        "Your message could not be sent. Please use the email link below to contact me directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PortfolioEntrance>
      {/* 3D WebGL Background Canvas & Glow */}
      {loaded && !reduced && <AntigravityBackground />}
      <div id="scroll-progress" className="scroll-progress" aria-hidden="true" />
      <div id="cursor-glow" className="cursor-glow" aria-hidden="true" />

      {/* Tilt, Skew, GSAP Scroll Scenes */}
      {!reduced && <PortfolioMotion />}

      {/* Main Site Container */}
      <div id="site" className="site">
        {/* Header */}
        <header className="site-header" id="site-header">
          <div className="container header-inner">
            <a
              href="#hero"
              className="brand"
              aria-label="Ramesh Maharjan — Home"
              onClick={(e) => handleNavClick(e, "#hero")}
            >
              <span className="brand-logo tilt-3d" data-tilt>
                <Image src={faviconSvg} alt="" width={38} height={38} priority />
              </span>
              <span className="brand-text">
                <strong>Ramesh Maharjan</strong>
                <small>Full-Stack Developer</small>
              </span>
            </a>

            <nav
              className={`site-nav ${mobileMenuOpen ? "is-open" : ""}`}
              id="site-nav"
              aria-label="Main navigation"
            >
              <a href="#work" className="nav-link" onClick={(e) => handleNavClick(e, "#work")}>
                <span data-text="Work">Work</span>
              </a>
              <a href="#experience" className="nav-link" onClick={(e) => handleNavClick(e, "#experience")}>
                <span data-text="Experience">Experience</span>
              </a>
              <a href="#capabilities" className="nav-link" onClick={(e) => handleNavClick(e, "#capabilities")}>
                <span data-text="Capabilities">Capabilities</span>
              </a>
              <a href="#stack" className="nav-link" onClick={(e) => handleNavClick(e, "#stack")}>
                <span data-text="Stack">Stack</span>
              </a>
              <a href="#contact" className="nav-link" onClick={(e) => handleNavClick(e, "#contact")}>
                <span data-text="Contact">Contact</span>
              </a>
            </nav>

            <div className="header-actions">
              <ThemeToggle />
              <a
                href="#contact"
                className="btn btn-outline btn-sm hide-mobile"
                onClick={(e) => handleNavClick(e, "#contact")}
              >
                <i className="fa-solid fa-paper-plane" />
                <span>Hire Me</span>
              </a>
              <button
                type="button"
                className="menu-toggle"
                id="menu-toggle"
                aria-expanded={mobileMenuOpen}
                aria-controls="site-nav"
                aria-label="Toggle navigation menu"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </header>

        {mobileMenuOpen && (
          <div
            className="nav-backdrop"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        <main id="main">
          {/* ============ HERO ============ */}
          <section className="hero" id="hero">
            <div className="container hero-grid">
              <div className="hero-copy" data-reveal="left">
                <div className="status-pill">
                  <span className="status-dot" />
                  <span>AVAILABLE FOR COMMISSIONS · KATHMANDU, NEPAL</span>
                </div>

                <h1 className="hero-title">
                  <span className="title-3d" data-depth>Ramesh Maharjan</span>{" "}
                  <span className="title-3d gradient-text" data-depth>Full-Stack Developer</span>
                </h1>

                <ScrollTypewriter
                  as="p"
                  className="hero-sub"
                  text="I work at NIRC Nepal, where I’ve built web applications since 2024. I graduated from Tribhuvan University with a BCA in 2025."
                  speed={16}
                  delay={180}
                />

                {cvError && <p role="alert">{cvError}</p>}
                <div className="hero-actions">
                  <button
                    type="button"
                    onClick={downloadCV}
                    disabled={isDownloadingCV}
                    aria-busy={isDownloadingCV}
                    className="btn btn-outline btn-3d"
                  >
                    <i className="fa-solid fa-download" aria-hidden="true" />
                    <span>{isDownloadingCV ? "Preparing CV…" : "Download CV"}</span>
                  </button>
                  <a href="#work" className="btn btn-primary btn-3d">
                    <i className="fa-solid fa-layer-group" />
                    <span>Explore Selected Work</span>
                  </a>
                  <a href="#contact" className="btn btn-outline btn-3d">
                    <i className="fa-solid fa-envelope" />
                    <span>Get in Touch</span>
                  </a>
                  <a
                    href="https://github.com/Rames0#js-pinned-items-reorder-container"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost btn-3d"
                  >
                    <i className="fa-brands fa-github" />
                    <span>GitHub pinned repositories</span>
                  </a>
                </div>
              </div>

              <div className="hero-visual" data-reveal="right">
                <div className="portrait-scene" id="portrait-scene">
                  {reduced ? <figure className="portrait-card">
                    <div className="portrait-frame">
                      <Image src={profilePic} alt="Ramesh Maharjan" width={480} height={560} className="portrait-img" priority />
                    </div>
                    <figcaption className="portrait-meta">
                      <strong>RAMESH MAHARJAN</strong><span>KATHMANDU, NEPAL</span>
                    </figcaption>
                  </figure> : <LightningPortrait image={profilePic} alt="Ramesh Maharjan" name="RAMESH MAHARJAN" location="KATHMANDU, NEPAL" />}
                  <div className="portrait-orbit orbit-a" aria-hidden="true" />
                  <div className="portrait-orbit orbit-b" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="container">
              <ul className="stats-strip" aria-label="Background">
                <li><strong>2024–present</strong><br />Full-Stack Developer at NIRC Nepal</li>
                <li><strong>2025</strong><br />BCA, Tribhuvan University</li>
              </ul>
            </div>

            <a href="#work" className="scroll-hint" aria-label="Scroll to selected work">
              <span className="mouse">
                <span />
              </span>
            </a>
          </section>

          {/* ============ WORK ============ */}
          <section className="section" id="work">
            <div className="container">
              <ScrollTypingSectionHeader
                className="section-head"
                tag="01 · SELECTED WORK"
                title="Web Applications Built by Ramesh Maharjan"
                lead="My work includes full-stack applications for restaurants, businesses, schools, and government offices, plus Xoditor, a document editor that runs entirely in the browser."
              />

              <div className="projects-grid">
                {featuredPlatforms.map((project) => (
                  <article
                    key={project.title}
                    className="project-card"
                    data-tilt
                    data-tilt-max="10"
                    data-tilt-glare
                    data-reveal="up"
                  >
                    <div className="project-thumb" data-layer="30">
                      <Image
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        width={project.image.width}
                        height={project.image.height}
                        sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="project-body">
                      <span className="project-kicker">{project.category}</span>
                      <div className="tag-row">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <h3 data-layer="20">{project.title}</h3>
                      {project.subtitle && <p className="project-sub">{project.subtitle}</p>}
                      <dl className="case-facts">
                        <dt>Role</dt><dd>{project.role}</dd>
                        <dt>Problem</dt><dd>{project.problem}</dd>
                        <dt>What I built</dt><dd>{project.built}</dd>
                        <dt>Result</dt><dd>{project.result}</dd>
                      </dl>
                      {project.caseStudy && <details><summary>Read case study</summary><dl className="case-facts">
                        <dt>Challenge</dt><dd>{project.caseStudy.challenge}</dd>
                        <dt>Decision</dt><dd>{project.caseStudy.decision}</dd>
                        <dt>What I’d do differently</dt><dd>{project.caseStudy.reflection}</dd>
                      </dl></details>}
                      {project.link ? <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                      >
                        View project <i className="fa-solid fa-arrow-up-right" />
                      </a> : <span>Private project</span>}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ============ EXPERIENCE ============ */}
          <section className="section" id="experience">
            <div className="container">
              <ScrollTypingSectionHeader
                className="section-head"
                tag="02 · CAREER TIMELINE"
                title="Professional Experience & Education"
                lead="My software development experience at NIRC Nepal and education in computer applications."
              />

              <div className="timeline">
                <div className="timeline-spine" aria-hidden="true" />

                <article className="journey-card" data-tilt data-tilt-max="6" data-reveal="left">
                  <span className="journey-node" aria-hidden="true" />
                  <span className="journey-badge">
                    <i className="fa-solid fa-briefcase" /> 2024 — PRESENT · ACTIVE EMPLOYMENT
                  </span>
                  <h3>Full-Stack Developer</h3>
                  <p className="journey-org">Nepal Incubation &amp; Research Center (NIRC Nepal)</p>
                  <ul className="journey-bullets">
                    <li>Built WebSocket order updates so kitchen staff can see orders entered at the counter.</li>
                    <li>Developed multilingual directory search so students can open a study listing in their preferred language.</li>
                    <li>Implemented portal interfaces with Grails and MySQL so government employees can handle citizen requests.</li>
                  </ul>
                </article>

                <article className="journey-card" data-tilt data-tilt-max="6" data-reveal="right">
                  <span className="journey-node" aria-hidden="true" />
                  <span className="journey-badge">
                    <i className="fa-solid fa-graduation-cap" /> 2020 — 2025 · ACADEMIC FOUNDATION
                  </span>
                  <h3>Bachelor of Computer Applications (BCA)</h3>
                  <p className="journey-org">Tribhuvan University, Nepal</p>
                  <p>Graduated in 2025.</p>
                </article>
              </div>
            </div>
          </section>

          {/* ============ CAPABILITIES ============ */}
          <section className="section" id="capabilities">
            <div className="container">
              <ScrollTypingSectionHeader
                className="section-head"
                tag="03 · CORE DISCIPLINES"
                title="Full-Stack Development & UI/UX Skills"
                lead="Selected contributions from the projects above."
              />

              <div className="flip-grid">
                {capabilities.map((cap) => (
                  <article key={cap.index} className={`flip-card ${flipped === cap.index ? "is-flipped" : ""}`} data-reveal="up">
                    <button className="flip-control" type="button" aria-label={cap.title} aria-expanded={flipped === cap.index} aria-controls={`skill-${cap.index}`} onClick={() => setFlipped(flipped === cap.index ? null : cap.index)} />
                    <div className="flip-inner">
                      <div className="flip-face flip-front">
                        <span className="flip-index">{cap.index}</span>
                        <span className="flip-icon">
                          <i className={cap.icon} />
                        </span>
                        <h3>{cap.title}</h3>
                        <span className="flip-hint">
                          Flip <i className="fa-solid fa-rotate" />
                        </span>
                      </div>
                      <div className="flip-face flip-back" id={`skill-${cap.index}`} aria-hidden={flipped !== cap.index}>
                        <p>{cap.desc}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ============ STACK ============ */}
          <section className="section" id="stack">
            <div className="container">
              <ScrollTypingSectionHeader
                className="section-head"
                tag="04 · PRODUCTION TOOLCHAIN"
                title="Technologies & Development Tools"
                lead="This portfolio uses Next.js 16. My project work also spans real-time updates, editing tools, and 3D rendering."
              />

              <div className={reduced ? "stack-notes" : "stack-layout"}>
                {!reduced && <FloatingTechIcons />}
                <div className="stack-notes">
                  <article className="stack-note"><h3>Proficient</h3><p>Grails, Node.js, React, Next.js, TypeScript, JavaScript, Tailwind CSS</p></article>
                  <article className="stack-note"><h3>Familiar</h3><p>WebSockets, MariaDB, MySQL, Java, Three.js, CodeMirror, PHP, Python, Laravel, cPanel, and web servers.</p></article>
                </div>
              </div>
            </div>
          </section>

          {recommendations.length > 0 && <section className="section" aria-labelledby="recommendations">
            <div className="container"><h2 id="recommendations">Recommendations</h2>
              {recommendations.map(({ quote, attribution }) => <figure key={quote}>
                <blockquote>{quote}</blockquote><figcaption>{attribution}</figcaption>
              </figure>)}
            </div>
          </section>}

          {/* ============ CONTACT ============ */}
          <section className="section" id="contact">
            <div className="container contact-grid">
              <aside className="contact-side" data-reveal="left">
                <p className="section-tag">
                  <span className="line" />05 · DIRECT CONTACT
                </p>
                <h2 className="section-title">
                  Let&apos;s build something <span className="gradient-text">exceptional</span>{" "}
                  together.
                </h2>
                <ScrollTypewriter
                  as="p"
                  className="section-lead"
                  text="Hiring a full-stack developer or curious about a project here? Send me a message."
                  speed={18}
                  delay={100}
                />

                <button
                  type="button"
                  className="email-copy glass"
                  id="copy-email"
                  aria-label="Copy mhrjan0@gmail.com"
                  onClick={copyEmail}
                >
                  <span>
                    <i className="fa-solid fa-envelope" /> mhrjan0@gmail.com
                  </span>
                  <i
                    className={copiedEmail ? "fa-solid fa-check" : "fa-regular fa-copy"}
                    id="copy-icon"
                    style={copiedEmail ? { color: "#10b981" } : undefined}
                  />
                </button>

                <div className="social-row">
                  <a
                    href="https://github.com/Rames0#js-pinned-items-reorder-container"
                    target="_blank"
                    rel="noreferrer"
                    className="social-cube"
                    aria-label="GitHub pinned repositories"
                    data-tilt
                    data-tilt-max="20"
                  >
                    <i className="fa-brands fa-github" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ramesh-mhr-1b0514337"
                    target="_blank"
                    rel="noreferrer"
                    className="social-cube"
                    aria-label="LinkedIn"
                    data-tilt
                    data-tilt-max="20"
                  >
                    <i className="fa-brands fa-linkedin-in" />
                  </a>
                  <a
                    href="https://twitter.com/rameshdev"
                    target="_blank"
                    rel="noreferrer"
                    className="social-cube"
                    aria-label="Twitter / X"
                    data-tilt
                    data-tilt-max="20"
                  >
                    <i className="fa-brands fa-x-twitter" />
                  </a>
                  <a
                    href="mailto:mhrjan0@gmail.com"
                    className="social-cube"
                    aria-label="Email"
                    data-tilt
                    data-tilt-max="20"
                  >
                    <i className="fa-solid fa-at" />
                  </a>
                </div>
              </aside>

              <form
                className="contact-form glass"
                id="contact-form"
                data-tilt
                data-tilt-max="4"
                data-reveal="right"
                aria-busy={isSubmitting}
                onSubmit={handleFormSubmit}
              >
                <label hidden>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="user-name">Your Name *</label>
                    <input
                      id="user-name"
                      name="name"
                      autoComplete="name"
                      maxLength={100}
                      required
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="user-email">Email Address *</label>
                    <input
                      id="user-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      required
                      placeholder="name@example.com"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="user-subject">Subject</label>
                  <input
                    id="user-subject"
                    name="subject"
                    maxLength={200}
                    placeholder="Full-stack developer opportunity"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="user-message">Message / Project Scope *</label>
                  <textarea
                    id="user-message"
                    name="message"
                    rows={5}
                    maxLength={5000}
                    required
                    placeholder="Tell me about the role or project, your timeline, and how I can help."
                  />
                </div>
                <div className="form-submit-row">
                  <div className="form-status-wrap">
                    <p
                      className={`form-status ${formStatusType === "error" ? "is-error" : ""} ${
                        formStatusType === "success" ? "is-success" : ""
                      }`}
                      id="form-status"
                      aria-live="polite"
                    >
                      {formStatus}
                    </p>
                    {fallbackMailto && (
                      <a
                        href={fallbackMailto}
                        className="fallback-mailto-link"
                      >
                        <i className="fa-solid fa-envelope" /> Send via Email App (mailto fallback) &rarr;
                      </a>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary btn-3d"
                    id="form-submit"
                    disabled={isSubmitting}
                  >
                    <i className="fa-solid fa-paper-plane" />
                    <span>{isSubmitting ? "Sending…" : "Send Message"}</span>
                  </button>
                </div>
              </form>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <p>© {new Date().getFullYear()} Ramesh Maharjan · Full-Stack Developer.</p>
          </div>
        </footer>

        {/* Mobile dock */}
        <ErgonomicMobileDock />
      </div>
    </PortfolioEntrance>
  );
}
