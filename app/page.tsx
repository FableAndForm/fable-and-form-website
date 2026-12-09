"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Asterisk,
  Check,
  Code2,
  Command,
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
      "Web applications, internal tools and digital products designed around real workflows.",
    tags: ["Web applications", "MVPs", "Integrations"],
  },
  {
    number: "02",
    icon: Layers3,
    title: "Product development",
    description:
      "From a sharp problem definition to a useful, tested product people can actually use.",
    tags: ["Product strategy", "Prototyping", "SaaS"],
  },
  {
    number: "03",
    icon: Fingerprint,
    title: "Application security",
    description:
      "Practical security reviews that help teams understand weaknesses and improve resilience.",
    tags: ["Security reviews", "Vulnerability analysis", "Hardening"],
  },
];

const projects = [
  {
    number: "01",
    name: "Tally",
    category: "Desktop software",
    description:
      "A Windows file-organising tool built to make sorting files more deliberate, reviewable and reversible.",
    status: "Released",
    mark: "T",
    href: "https://tallybyrayxworld.vercel.app/",
  },
  {
    number: "02",
    name: "SOLL Credential",
    category: "Credential infrastructure",
    description:
      "A multi-organisation credential platform for issuing and verifying digital certificates.",
    status: "In development",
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

  return (
    <main className={dark ? "site theme-dark" : "site theme-light"}>
      <div className="grain" aria-hidden="true" />
      <header className="header">
        <a className="brand" href="#top" aria-label="Fable and Form home" onClick={closeMenu}>
          <span className="brand-symbol"><Asterisk size={25} strokeWidth={2.3} /></span>
          <span className="brand-name">FABLE <i>&</i> FORM</span>
        </a>

        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Work</a>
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
          <button className="menu-toggle" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> INDEPENDENT TECHNOLOGY & PRODUCT STUDIO</div>
          <h1>Ideas are<br />everywhere.<br /><span>Make them</span><br /><em>useful.</em></h1>
          <p className="hero-description">
            We turn curiosity into considered digital products, thoughtful software
            and technology that solves meaningful problems.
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
            <Asterisk className="core-star" strokeWidth={1.1} />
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
              We bring imagination and engineering together — shaping ideas into
              practical tools, products and experiences with purpose behind every detail.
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
          <p>A growing body of experiments, products and systems built to solve practical problems.</p>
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
          <p>We work across the product lifecycle, combining technical delivery with a practical understanding of the problem.</p>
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
        <div className="manifesto-mark"><Command size={27} /></div>
        <div className="section-kicker"><span>04</span> / THE FABLE & FORM WAY</div>
        <p>Imagination gives an idea its shape.<br /><span>Engineering gives it a reason to exist.</span></p>
        <div className="manifesto-foot"><span>IDEAS INTO USEFUL INVENTIONS.</span><span>FABLE & FORM — 2026</span></div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="section-kicker"><span>05</span> / LET&apos;S MAKE SOMETHING MATTER</div>
        <div className="contact-content">
          <h2>Have a problem<br />worth <em>solving?</em></h2>
          <div className="contact-aside">
            <p>Tell us what you&apos;re trying to build, improve or figure out. A thoughtful first conversation is a good place to start.</p>
            <a className="button button-primary" href="mailto:hello@fableandform.xyz?subject=Let's%20talk%20-%20Fable%20%26%20Form">hello@fableandform.xyz <ArrowUpRight size={17} /></a>
            <span className="contact-note"><Check size={14} /> Open to collaborations and considered enquiries.</span>
          </div>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#top"><span className="brand-symbol"><Asterisk size={23} /></span><span className="brand-name">FABLE <i>&</i> FORM</span></a>
        <span className="footer-line">Ideas into useful inventions.</span>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/raymond-fafi/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
          <a href="https://x.com/rayoftheworld_" target="_blank" rel="noreferrer">X <ArrowUpRight size={13} /></a>
          <a href="mailto:hello@fableandform.xyz">Email <ArrowUpRight size={13} /></a>
        </div>
        <span className="copyright">© 2026 FABLE & FORM. ALL RIGHTS RESERVED.</span>
      </footer>
    </main>
  );
}


