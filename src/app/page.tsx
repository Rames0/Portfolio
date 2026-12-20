"use client";

import { Fragment, FormEvent, useEffect, useState } from "react";
import { recommendations } from "@/lib/recommendations";

import Image from "next/image";
import profilePic from "../../public/Profile.jpeg";
import { projects, capabilities, stack } from "@/lib/portfolio";
import faviconSvg from "../../public/favicon.svg";

import dynamic from "next/dynamic";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
const AntigravityBackground = dynamic(
  () =>
    import("@/components/AntigravityBackground").then(
      (m) => m.AntigravityBackground,
    ),
  { ssr: false },
);
import { ErgonomicMobileDock } from "@/components/ErgonomicMobileDock";

import { PortfolioEntrance } from "@/components/WelcomeLanding";
const PortfolioMotion = dynamic(
  () => import("@/components/PortfolioMotion").then((m) => m.PortfolioMotion),
  { ssr: false },
);
import { FloatingTechIcons } from "@/components/FloatingTechIcons";
import { LightningPortrait } from "@/components/LightningPortrait";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ScrollTypingSectionHeader } from "@/components/ScrollTypingSectionHeader";

export default function Home() {
  const reduced = usePrefersReducedMotion();
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let frame = 0;
    const ready = () => {
      // Give the browser a paint opportunity before fetching the decorative scene.
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setLoaded(true));
      });
    };
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true });
    return () => {
      window.removeEventListener("load", ready);
      cancelAnimationFrame(frame);
    };
  }, []);

  const [isDownloadingCV, setIsDownloadingCV] = useState(false);
  const [cvError, setCvError] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [formStatusType, setFormStatusType] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);

  useEffect(() => {
    const header = document.getElementById("site-header");
    const progress = document.getElementById("scroll-progress");
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".nav-link"),
    );

    let distance = 0;
    const updateProgress = () => {
      const fraction =
        distance > 0 ? Math.min(1, window.scrollY / distance) : 0;
      header?.classList.toggle("is-scrolled", window.scrollY > 10);
      if (progress) progress.style.transform = `scaleX(${fraction})`;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && document.querySelector(".site-nav.is-open")) {
        setMobileMenuOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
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

    let offsets: { id: string; top: number }[] = [];
    const measure = () => {
      distance = document.documentElement.scrollHeight - innerHeight;
      offsets = sections.map((section) => ({
        id: section.id,
        top: section.getBoundingClientRect().top + scrollY,
      }));
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    sections.forEach((section) => resize.observe(section));
    let frame = 0;
    let previous = "";
    const updateActiveNav = () => {
      frame = 0;
      const y = window.scrollY;
      let current = "";
      if (y >= distance - 70) current = "#contact";
      else if (y >= 180) {
        for (const section of offsets) {
          if (section.top <= y + 140) current = `#${section.id}`;
        }
      }
      updateProgress();
      if (current === previous) return;
      previous = current;
      for (const link of navLinks) {
        const selected = link.hash === current;
        link.classList.toggle("is-active", selected);
        if (selected) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveNav);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    updateActiveNav();

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const root = document.documentElement;
    root.classList.add("nav-locked");
    document.querySelector<HTMLAnchorElement>(".site-nav a")?.focus();
    const mobile = matchMedia("(max-width: 860px)");
    const resize = () => {
      if (!mobile.matches) setMobileMenuOpen(false);
    };
    mobile.addEventListener("change", resize);
    return () => {
      root.classList.remove("nav-locked");
      mobile.removeEventListener("change", resize);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    requestAnimationFrame(() => {
      const target = document.querySelector<HTMLElement>(href);
      target?.setAttribute("tabindex", "-1");
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
    });
    history.replaceState(null, "", href);
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".nav-link"),
    );
    navLinks.forEach((a) =>
      a.classList.toggle("is-active", a.getAttribute("href") === href),
    );
  };

  const downloadCV = async () => {
    if (isDownloadingCV) return;
    setIsDownloadingCV(true);
    setCvError("");
    try {
      const { createResume } = await import("@/lib/createResume");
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

    if (
      name.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      message.length < 5
    ) {
      setFormStatusType("error");
      setFormStatus(
        "Enter a name of at least 2 characters, a valid email and a message of at least 5 characters.",
      );
      return;
    }

    setIsSubmitting(true);
    setFormStatusType("loading");
    setFormStatus("Sending message…");

    const mailtoUrl = `mailto:mhrjan0@gmail.com?subject=${encodeURIComponent(
      subject || "Portfolio Inquiry",
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website: formData.get("website") || "",
        }),
      });
      if (response.status === 429) {
        setFormStatusType("error");
        setFormStatus("Please wait 10 minutes before sending another message.");
        setFallbackMailto(mailtoUrl);
        return;
      }
      if (!response.ok) throw new Error("Delivery failed");

      setFormStatusType("success");
      setFallbackMailto(null);
      setFormStatus(
        "✓ Message sent successfully! I will get back to you shortly.",
      );
      form.reset();
    } catch {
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
      <div
        id="scroll-progress"
        className="scroll-progress"
        aria-hidden="true"
      />
      <div id="cursor-glow" className="cursor-glow" aria-hidden="true" />

      {/* Tilt, Skew, GSAP Scroll Scenes */}
      {loaded && !reduced && <PortfolioMotion />}

      {/* Main Site Container */}
      <div id="site" className="site">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <header className="site-header" id="site-header">
          <div className="container header-inner">
            <a
              href="#hero"
              className="brand"
              aria-label="Ramesh Maharjan — Home"
              onClick={(e) => handleNavClick(e, "#hero")}
            >
              <span className="brand-logo tilt-3d" data-tilt>
                <Image src={faviconSvg} alt="" width={38} height={38} />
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
              <a
                href="#work"
                className="nav-link"
                onClick={(e) => handleNavClick(e, "#work")}
              >
                <span data-text="Work">Work</span>
              </a>
              <a
                href="#experience"
                className="nav-link"
                onClick={(e) => handleNavClick(e, "#experience")}
              >
                <span data-text="Experience">Experience</span>
              </a>
              <a
                href="#capabilities"
                className="nav-link"
                onClick={(e) => handleNavClick(e, "#capabilities")}
              >
                <span data-text="Capabilities">Capabilities</span>
              </a>
              <a
                href="#stack"
                className="nav-link"
                onClick={(e) => handleNavClick(e, "#stack")}
              >
                <span data-text="Stack">Stack</span>
              </a>
              <a
                href="#contact"
                className="nav-link"
                onClick={(e) => handleNavClick(e, "#contact")}
              >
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

        <main id="main" tabIndex={-1}>
          {/* ============ HERO ============ */}
          <section className="hero" id="hero">
            <div className="container hero-grid">
              <div className="hero-copy" data-reveal="left">
                <div className="status-pill">
                  <span className="status-dot" />
                  <span>Available for opportunities · Kathmandu, Nepal</span>
                </div>

                <h1 className="hero-title">
                  <span className="title-3d" data-depth>
                    Ramesh Maharjan
                  </span>{" "}
                  <span className="title-3d gradient-text" data-depth>
                    Full-Stack Developer
                  </span>
                </h1>

                <p className="hero-sub">
                  I build web applications for government and business
                  operations at NIRC Nepal. My work spans digital signatures,
                  biometric devices, document automation and real-time systems.
                  I work with Java, Grails, React and Next.js.
                </p>
                {cvError && <p role="alert">{cvError}</p>}
                <div className="hero-actions">
                  <a href="#work" className="btn btn-primary btn-3d">
                    <i className="fa-solid fa-layer-group" />
                    <span>Explore My Work</span>
                  </a>
                  <button
                    type="button"
                    onClick={downloadCV}
                    disabled={isDownloadingCV}
                    aria-busy={isDownloadingCV}
                    className="btn btn-outline btn-3d"
                  >
                    <i className="fa-solid fa-download" aria-hidden="true" />
                    <span>
                      {isDownloadingCV ? "Preparing CV…" : "Download CV"}
                    </span>
                  </button>
                  <a href="#contact" className="btn btn-outline btn-3d">
                    <i className="fa-solid fa-envelope" />
                    <span>Get in Touch</span>
                  </a>
                  <a
                    href="https://github.com/Rames0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-3d"
                  >
                    <i className="fa-brands fa-github" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              <div className="hero-visual" data-reveal="right">
                <div className="portrait-scene" id="portrait-scene">
                  {reduced ? (
                    <figure className="portrait-card">
                      <div className="portrait-frame">
                        <Image
                          src={profilePic}
                          alt="Ramesh Maharjan"
                          width={480}
                          height={560}
                          className="portrait-img"
                          sizes="(max-width: 860px) 300px, 480px"
                          preload
                        />
                      </div>
                      <figcaption className="portrait-meta">
                        <strong>RAMESH MAHARJAN</strong>
                        <span>KATHMANDU, NEPAL</span>
                      </figcaption>
                    </figure>
                  ) : (
                    <LightningPortrait
                      image={profilePic}
                      alt="Ramesh Maharjan"
                      name="RAMESH MAHARJAN"
                      location="KATHMANDU, NEPAL"
                    />
                  )}
                  <div className="portrait-orbit orbit-a" aria-hidden="true" />
                  <div className="portrait-orbit orbit-b" aria-hidden="true" />
                </div>
              </div>
            </div>

            <a
              href="#work"
              className="scroll-hint"
              aria-label="Scroll to selected work"
            >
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
                title="Selected Projects"
                lead="A selection of government platforms, business applications and developer tools I have worked on."
              />

              <div className="projects-grid">
                {projects.map((project) => (
                  <article
                    key={project.title}
                    className="project-card"
                    data-reveal="up"
                  >
                    {project.image ? (
                      <div className="project-thumb">
                        <Image
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          width={project.image.width}
                          height={project.image.height}
                          loading="lazy"
                          sizes="(max-width: 600px) calc(100vw - 24px), (max-width: 1080px) calc(46vw - 10px), min(1200px, 30vw)"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="private-mark">
                        <i
                          className="fa-solid fa-landmark"
                          aria-hidden="true"
                        />
                        Private Professional Project
                      </div>
                    )}
                    <div className="project-body">
                      <span className="project-kicker">
                        {project.owner} · {project.category}
                      </span>
                      <h3>{project.title}</h3>
                      <p>{project.built}</p>
                      {!project.image && (
                        <p className="project-sub">
                          Internal government platform. Public access is
                          restricted.
                        </p>
                      )}
                      <div className="tag-row">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <details>
                        <summary>
                          Technical case study
                          <span className="sr-only"> for {project.title}</span>
                        </summary>
                        <dl className="case-facts">
                          <dt>My role</dt>
                          <dd>{project.role}</dd>
                          <dt>Problem</dt>
                          <dd>{project.problem}</dd>
                          {project.caseStudy && (
                            <>
                              <dt>Approach</dt>
                              <dd>{project.caseStudy.challenge}</dd>
                            </>
                          )}
                          {project.notes?.map(([topic, detail]) => (
                            <Fragment key={topic}>
                              <dt>{topic}</dt>
                              <dd>{detail}</dd>
                            </Fragment>
                          ))}
                          <dt>Outcome</dt>
                          <dd>{project.result}</dd>
                        </dl>
                      </details>
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          View {project.title}{" "}
                          <i className="fa-solid fa-arrow-up-right" />
                        </a>
                      ) : null}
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

                <article
                  className="journey-card"
                  data-tilt
                  data-tilt-max="6"
                  data-reveal="left"
                >
                  <span className="journey-node" aria-hidden="true" />
                  <span className="journey-badge">
                    <i className="fa-solid fa-briefcase" /> 2024 – Present
                  </span>
                  <h3>Full-Stack Developer</h3>
                  <p className="journey-org">
                    Nepal Incubation &amp; Research Center (NIRC Nepal)
                  </p>
                  <ul className="journey-bullets">
                    <li>
                      I develop municipal service interfaces and REST APIs with
                      Java, Grails, JavaScript and relational databases.
                    </li>
                    <li>
                      I integrated digital signatures, fingerprint scanners and
                      electronic signature pads into government workflows.
                    </li>
                    <li>
                      I built PDF and QR code workflows and integrated MinIO for
                      document storage.
                    </li>
                    <li>
                      I contributed to Rakmina’s multilingual recruitment
                      platform.
                    </li>
                  </ul>
                </article>

                <article
                  className="journey-card"
                  data-tilt
                  data-tilt-max="6"
                  data-reveal="right"
                >
                  <span className="journey-node" aria-hidden="true" />
                  <span className="journey-badge">
                    <i className="fa-solid fa-graduation-cap" /> 2020 – 2025
                  </span>
                  <h3>Bachelor of Computer Applications (BCA)</h3>
                  <p className="journey-org">Tribhuvan University, Nepal</p>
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
                title="Engineering Capabilities"
                lead="From municipal service desks to restaurant kitchens, I connect web applications to the devices and processes people use at work."
              />
              <div className="skills-list">
                {capabilities.map(([icon, title, description]) => (
                  <article key={title}>
                    <i aria-hidden="true" className={`fa-solid fa-${icon}`} />
                    <h3>{title}</h3>
                    <p>{description}</p>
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
                title="Technology Stack"
                lead="Languages, frameworks and tools I’ve used across professional and personal projects."
              />
              <div className={reduced ? undefined : "stack-layout"}>
                {!reduced && <FloatingTechIcons />}
                <div className="stack-notes">
                  {stack.map(([group, tools]) => (
                    <article className="stack-note" key={group}>
                      <h3>{group}</h3>
                      <p>{tools}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {recommendations.length > 0 && (
            <section className="section" aria-labelledby="recommendations">
              <div className="container">
                <h2 id="recommendations">Recommendations</h2>
                {recommendations.map(({ quote, attribution }) => (
                  <figure key={quote}>
                    <blockquote>{quote}</blockquote>
                    <figcaption>{attribution}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* ============ CONTACT ============ */}
          <section className="section" id="contact">
            <div className="container contact-grid">
              <aside className="contact-side" data-reveal="left">
                <p className="section-tag">
                  <span className="line" />
                  05 · DIRECT CONTACT
                </p>
                <h2 className="section-title">Let&apos;s Work Together</h2>
                <p className="section-lead">
                  Have a project in mind or an opportunity to discuss? I’m
                  available to talk about full-stack development, business
                  applications and technical integrations.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={isDownloadingCV}
                  onClick={downloadCV}
                >
                  {isDownloadingCV ? "Preparing CV…" : "Download CV"}
                </button>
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
                    className={
                      copiedEmail ? "fa-solid fa-check" : "fa-regular fa-copy"
                    }
                    id="copy-icon"
                    style={copiedEmail ? { color: "#10b981" } : undefined}
                  />
                </button>

                <div className="social-row">
                  <a
                    href="https://github.com/Rames0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-cube"
                    aria-label="GitHub"
                    data-tilt
                    data-tilt-max="20"
                  >
                    <i className="fa-brands fa-github" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ramesh-mhr-1b0514337"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-cube"
                    aria-label="LinkedIn"
                    data-tilt
                    data-tilt-max="20"
                  >
                    <i className="fa-brands fa-linkedin-in" />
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
                data-reveal="right"
                aria-busy={isSubmitting}
                onSubmit={handleFormSubmit}
              >
                <label hidden>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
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
                  <label htmlFor="user-message">
                    Message / Project Scope *
                  </label>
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
                      <a href={fallbackMailto} className="fallback-mailto-link">
                        <i className="fa-solid fa-envelope" /> Open email app
                        &rarr;
                      </a>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary"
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
            <p>
              © {new Date().getFullYear()} Ramesh Maharjan · Full-Stack
              Developer.
            </p>
          </div>
        </footer>

        {/* Mobile dock */}
        <ErgonomicMobileDock />
      </div>
    </PortfolioEntrance>
  );
}
