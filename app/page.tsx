"use client";

import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  Fingerprint,
  Layers3,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Software engineering",
    description:
      "We design and build web applications, internal tools and digital products around real users, clear requirements and practical workflows.",
    tags: ["Web applications", "MVPs", "Integrations"],
  },
  {
    number: "02",
    icon: Layers3,
    title: "Product development",
    description:
      "We help shape ideas, validate the problem, prototype solutions and develop useful products—from early concept through iterative improvement.",
    tags: ["Product strategy", "Prototyping", "SaaS"],
  },
  {
    number: "03",
    icon: Fingerprint,
    title: "Application security",
    description:
      "Scoped reviews of web applications and APIs that identify security weaknesses, explain their impact and give development teams actionable remediation guidance.",
    tags: ["Security reviews", "Vulnerability analysis", "Hardening"],
  },
];

const projects = [
  {
    number: "01",
    name: "Tally",
    category: "Desktop software",
    description:
      "A free Windows file organiser that helps people sort, review and undo file changes with confidence.",
    status: "Released",
    mark: "T",
    href: "https://tallybyrayxworld.vercel.app/",
  },
  {
    number: "02",
    name: "SOLL Credential",
    category: "Digital credential platform",
    description:
      "A digital credential platform for organisations to manage recipients, issue certificates and support public verification. Delivered for SOLL Network’s T3 certificate batch, including bulk import, branded PDFs and ZIP export.",
    status: "T3 delivered on staging",
    mark: "S",
    href: "https://soll-credentials.vercel.app/",
  },
  {
    number: "03",
    name: "Infrinx",
    category: "Developer security",
    description:
      "A local CLI for exposed secret detection, dependency advisory matching and developer-ready security reports.",
    status: "In development",
    mark: "I",
    href: "/products/infrinx",
  },
];

export default function Home() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <main className={dark ? "site theme-dark" : "site theme-light"}>
      <div className="grain" aria-hidden="true" />
      <header className="header">
        <a className="brand" href="#top" aria-label="Fable and Form home" onClick={closeMenu}>
          <span className="brand-symbol">F&amp;F</span>
          <span className="brand-name">FABLE <i>&</i> FORM</span>
        </a>

        <nav id="mobile-navigation" className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Products</a>
          <a href="#services" onClick={closeMenu}>What we do</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={() => setDark((value) => !value)}
            aria-label={dark ? "Switch to light appearance" : "Switch to dark appearance"}
            title={dark ? "Light appearance" : "Dark appearance"}
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="header-cta" href="#contact">Start a conversation <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> INDEPENDENT TECHNOLOGY & PRODUCT VENTURE</div>
          <h1>Ideas are<br />everywhere.<br /><span>Make them</span><br /><em>useful.</em></h1>
          <p className="hero-description">
            We create and operate independent digital products, build thoughtful software
            for real-world needs, and help teams make their applications more secure.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore our work <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#about">Get to know us <ArrowDownRight size={16} /></a>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract Fable and Form brand artwork">
          <div className="art-topline"><span>FIG. 001 — THE POSSIBILITY ENGINE</span><span>EST. 2026</span></div>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="art-core">
            <div className="core-cross"><span /><span /></div>
            <span className="core-wordmark">F&amp;F</span>
          </div>
          <div className="art-label label-a">IMAGINATION <b>↗</b></div>
          <div className="art-label label-b">INTENTION <b>↗</b></div>
          <div className="art-label label-c">INVENTION <b>↗</b></div>
          <div className="art-bottomline"><span>THINK CLEARLY.</span><span>BUILD USEFULLY.</span></div>
          <div className="art-index">F<span>/</span>F</div>
        </div>
        <div className="hero-foot"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 — 04</span></div>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="section-kicker"><span>01</span> / A POINT OF VIEW</div>
        <div className="intro-content">
          <h2>Technology should do more than <span>look impressive.</span></h2>
          <div className="intro-aside">
            <p>
              It should make something clearer, faster, safer or possible for the first time.
              That belief sits at the centre of Fable & Form.
            </p>
            <p>
              Fable & Form is built around two complementary pursuits: creating products of our own,
              and working selectively with organisations that need thoughtful software or
              practical application-security support.
            </p>
            <a className="text-link" href="#services">How we work <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="principles">
          <div><span>01</span><b>Curiosity first</b><small>Ask better questions.</small></div>
          <div><span>02</span><b>Clarity always</b><small>Make complexity useful.</small></div>
          <div><span>03</span><b>Craft with intent</b><small>Details earn their place.</small></div>
        </div>
      </section>

      <section className="work section-wrap" id="work">
        <div className="section-heading">
          <div><div className="section-kicker"><span>02</span> / SELECTED WORK</div><h2>Made real.</h2></div>
          <p>These are products we create, own and operate—not just client projects. Each starts with a real problem and is developed with room to grow.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-visual">
                <div className="project-visual-top"><span>{project.category.toUpperCase()}</span><span>{project.number} / 03</span></div>
                <div className="project-monogram">{project.mark}<span>®</span></div>
                <div className="project-visual-bottom"><span>FABLE & FORM / PROJECT FILE</span><span>↗</span></div>
              </div>
              <div className="project-meta"><span>{project.category}</span><span className="status"><i />{project.status}</span></div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <a
                className="text-link"
                href={project.href}
                target={project.href.startsWith("http") ? "_blank" : undefined}
                rel={project.href.startsWith("http") ? "noreferrer" : undefined}
              >
                Explore project <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="services section-wrap" id="services">
        <div className="section-heading">
          <div><div className="section-kicker"><span>03</span> / CAPABILITIES</div><h2>Good thinking.<br /><span>Solid execution.</span></h2></div>
          <p>Our products are our long-term focus. We also work with selected organisations that need a capable development partner, a product-minded technical collaborator or an independent application-security review.</p>
        </div>
        <div className="service-list">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-row" key={service.number}>
                <span className="service-number">{service.number}</span>
                <div className="service-icon"><Icon size={23} strokeWidth={1.5} /></div>
                <div className="service-main"><h3>{service.title}</h3><p>{service.description}</p></div>
                <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <ArrowUpRight className="service-arrow" size={20} />
              </article>
            );
          })}
        </div>
      </section>

      <section className="manifesto section-wrap">
        <div className="manifesto-mark">F&amp;F</div>
        <div className="section-kicker"><span>04</span> / THE FABLE & FORM WAY</div>
        <p>Imagination gives an idea its shape.<br /><span>Engineering gives it a reason to exist.</span></p>
        <div className="manifesto-foot"><span>IDEAS INTO USEFUL INVENTIONS.</span><span>FABLE & FORM — 2026</span></div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="section-kicker"><span>05</span> / LET&apos;S MAKE SOMETHING MATTER</div>
        <div className="contact-content">
          <h2>Have a problem<br />worth <em>solving?</em></h2>
          <div className="contact-aside">
            <p>We build and operate our own digital products, collaborate with organisations on carefully selected software projects, and provide scoped application-security support. We are open to product partnerships, technology collaborations, pilot programmes and conversations with organisations that can help useful ideas reach more people.</p>
            <a className="button button-primary" href="mailto:fableandformstudio@gmail.com?subject=Let's%20talk%20-%20Fable%20%26%20Form">fableandformstudio@gmail.com <ArrowUpRight size={17} /></a>
            <span className="contact-note"><Check size={14} /> Product conversations, client enquiries and partnerships welcome.</span>
          </div>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#top"><span className="brand-symbol">F&amp;F</span><span className="brand-name">FABLE <i>&</i> FORM</span></a>
        <span className="footer-line">Ideas into useful inventions.</span>
        <div className="footer-links">
          <a href="https://www.linkedin.com/company/fableandform/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
          <a href="https://x.com/fableandformhq" target="_blank" rel="noreferrer">X <ArrowUpRight size={13} /></a>
          <a href="mailto:fableandformstudio@gmail.com">Email <ArrowUpRight size={13} /></a>
        </div>
        <span className="copyright">© 2026 FABLE & FORM. ALL RIGHTS RESERVED.</span>
      </footer>
    </main>
  );
}

