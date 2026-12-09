import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Archive,
  ArrowUpRight,
  Braces,
  ClipboardCheck,
  FileJson,
  Github,
  PackageSearch,
  Radar,
  ScanSearch,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import "./infrinx.css";

export const metadata: Metadata = {
  title: "Infrinx — Security visibility for the software you build",
  description:
    "Infrinx is a local CLI for exposed secret detection, dependency vulnerability scanning, JSON and SARIF reports, and security baselines.",
  alternates: {
    canonical: "/products/infrinx",
  },
  openGraph: {
    title: "Infrinx — Security visibility for the software you build",
    description:
      "Local secret scanning and dependency vulnerability intelligence for developers.",
    url: "https://fableandform.xyz/products/infrinx",
    type: "website",
    images: [
      {
        url: "/fable-and-form-social-card.png",
        width: 1200,
        height: 627,
        alt: "Infrinx by Fable & Form",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Infrinx — Security visibility for the software you build",
    description:
      "Local secret scanning and dependency vulnerability intelligence for developers.",
    images: ["/fable-and-form-social-card.png"],
  },
};

const infrinxJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Infrinx",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Windows, macOS, Linux",
  url: "https://fableandform.xyz/products/infrinx",
  description:
    "A local CLI for exposed secret detection and known dependency vulnerability scanning.",
  publisher: {
    "@type": "Organization",
    name: "Fable & Form",
    url: "https://fableandform.xyz",
  },
  codeRepository: "https://github.com/FableAndForm/infrinx",
};

const capabilities = [
  {
    number: "01",
    icon: Radar,
    title: "Exposed secret scanning",
    description:
      "Find generic and provider-specific secret patterns, including access keys, tokens and private-key markers.",
    detail: "Local heuristic detection",
  },
  {
    number: "02",
    icon: PackageSearch,
    title: "Dependency intelligence",
    description:
      "Check supported Python, JavaScript and Rust lockfiles against OSV. Go go.sum references remain unresolved candidates.",
    detail: "Known-advisory matching",
  },
  {
    number: "03",
    icon: Braces,
    title: "Developer-ready reports",
    description:
      "Review findings in the terminal or export structured JSON and SARIF 2.1.0 reports for existing workflows.",
    detail: "Human and machine output",
  },
  {
    number: "04",
    icon: Archive,
    title: "Versioned baselines",
    description:
      "Record exact dependency finding fingerprints explicitly, then suppress known matches without hiding new findings.",
    detail: "Deterministic comparisons",
  },
];

const workflow = [
  {
    number: "01",
    icon: Terminal,
    title: "Scan",
    description: "Point the CLI at a project and opt into dependency scanning.",
  },
  {
    number: "02",
    icon: ScanSearch,
    title: "Detect",
    description: "Inspect files and resolved dependency records for known-risk evidence.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Review",
    description: "Inspect package, version, range, fixed-version and finding metadata.",
  },
  {
    number: "04",
    icon: Wrench,
    title: "Remediate",
    description: "Update affected dependencies or rotate exposed credentials, then rescan.",
  },
];

const roadmap = [
  "Broader source-code security analysis",
  "Web application and API security testing",
  "GitHub integrations",
  "Hosted security dashboard",
  "Multi-client project management",
];

export default function InfrinxPage() {
  return (
    <main className="infrinx-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(infrinxJsonLd) }}
      />
      <div className="infrinx-grain" aria-hidden="true" />

      <header className="infrinx-header">
        <Link className="infrinx-brand" href="/" aria-label="Fable and Form home">
          <Image
            src="/brand/fable-form-lockup-dark.svg"
            alt="Fable & Form"
            width={180}
            height={48}
            priority
          />
        </Link>

        <nav className="infrinx-nav" aria-label="Infrinx navigation">
          <a href="#capabilities">Capabilities</a>
          <a href="#workflow">Workflow</a>
          <a href="#roadmap">Roadmap</a>
        </nav>

        <div className="infrinx-header-actions">
          <Link className="infrinx-back" href="/">
            Main website <ArrowUpRight size={14} />
          </Link>
          <a
            className="infrinx-icon-link"
            href="https://github.com/FableAndForm/infrinx"
            target="_blank"
            rel="noreferrer"
            aria-label="Open the Infrinx GitHub repository"
          >
            <Github size={17} />
          </a>
        </div>
      </header>

      <section className="infrinx-hero" aria-labelledby="infrinx-title">
        <div className="infrinx-hero-copy">
          <div className="infrinx-eyebrow">
            <span className="infrinx-pulse" />
            FABLE &amp; FORM / DEVELOPER SECURITY
          </div>
          <h1 id="infrinx-title">
            Security visibility
            <br />
            for the software <em>you build.</em>
          </h1>
          <p>
            Infrinx is a local CLI that helps developers identify exposed secrets
            and known dependency vulnerabilities in their projects.
          </p>
          <div className="infrinx-hero-actions">
            <a
              className="infrinx-button infrinx-button-primary"
              href="https://github.com/FableAndForm/infrinx"
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub <Github size={16} />
            </a>
            <a
              className="infrinx-text-link"
              href="https://github.com/FableAndForm/infrinx/blob/main/docs/installation.md"
              target="_blank"
              rel="noreferrer"
            >
              Read documentation <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="infrinx-terminal-wrap" aria-label="Illustrative Infrinx terminal output">
          <div className="infrinx-terminal-label">
            <span>ILLUSTRATIVE OUTPUT</span>
            <span>LOCAL SCAN</span>
          </div>
          <div className="infrinx-terminal">
            <div className="infrinx-terminal-bar">
              <div className="infrinx-terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>project-security</span>
              <span>infrinx-cli</span>
            </div>
            <div className="infrinx-terminal-body" aria-label="Illustrative terminal scan preview">
              <div className="infrinx-terminal-command">
                <span>$</span> infrinx scan . --dependency-scan
              </div>
              <div className="infrinx-terminal-meta">
                <span>INFRINX</span>
                <span>PROJECT / LOCAL</span>
              </div>
              <div className="infrinx-terminal-finding">
                <div>
                  <span className="infrinx-risk high">HIGH</span>
                  <b>Dependency vulnerability</b>
                </div>
                <code>urllib3@1.26.3</code>
                <p>Known advisory in a resolved dependency.</p>
              </div>
              <div className="infrinx-terminal-finding">
                <div>
                  <span className="infrinx-risk medium">MEDIUM</span>
                  <b>Exposed credential pattern</b>
                </div>
                <code>config.py:8</code>
                <p>Provider-specific pattern; review and verify.</p>
              </div>
              <div className="infrinx-terminal-summary">
                <span>RESULTS</span>
                <div><b>2</b> potential findings</div>
                <div><b>0</b> secret values reported</div>
              </div>
            </div>
          </div>
          <div className="infrinx-terminal-note">
            <ShieldCheck size={14} />
            Demonstration only — not live scan output
          </div>
        </div>
      </section>

      <section className="infrinx-section" id="capabilities" aria-labelledby="capabilities-title">
        <div className="infrinx-section-heading">
          <div>
            <div className="infrinx-kicker"><span>01</span> / CURRENT CAPABILITIES</div>
            <h2 id="capabilities-title">Useful security checks,<br /><span>close to the code.</span></h2>
          </div>
          <p>
            Run directly from a supported project and keep security evidence in
            the formats your developer tools already understand.
          </p>
        </div>

        <div className="infrinx-capability-grid">
          {capabilities.map((capability) => {
            const Icon = capability.icon;
            return (
              <article className="infrinx-capability" key={capability.number}>
                <div className="infrinx-capability-top">
                  <span>{capability.number}</span>
                  <div><Icon size={21} strokeWidth={1.6} /></div>
                </div>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <span className="infrinx-capability-detail">{capability.detail}</span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="infrinx-section" id="workflow" aria-labelledby="workflow-title">
        <div className="infrinx-section-heading">
          <div>
            <div className="infrinx-kicker"><span>02</span> / HOW IT WORKS</div>
            <h2 id="workflow-title">From project context<br /><span>to reviewable evidence.</span></h2>
          </div>
        </div>

        <ol className="infrinx-workflow">
          {workflow.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.number}>
                <div className="infrinx-workflow-top">
                  <span>{step.number}</span>
                  <Icon size={19} strokeWidth={1.6} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="infrinx-section infrinx-developer" aria-labelledby="developer-title">
        <div className="infrinx-developer-copy">
          <div className="infrinx-kicker"><span>03</span> / DEVELOPER WORKFLOW</div>
          <h2 id="developer-title">Terminal first.<br /><span>Automation ready.</span></h2>
          <p>
            Use Infrinx locally, in a script or as part of an existing CI workflow.
            Text output keeps reviews immediate; JSON and SARIF preserve structured
            findings for other tools.
          </p>
          <div className="infrinx-format-list" aria-label="Supported output formats">
            <span><Terminal size={14} /> Text</span>
            <span><FileJson size={14} /> JSON</span>
            <span><Braces size={14} /> SARIF 2.1.0</span>
          </div>
        </div>

        <div className="infrinx-code-panel">
          <div className="infrinx-code-bar">
            <span>INSTALL &amp; RUN</span>
            <span>README</span>
          </div>
          <pre><code>{`# after cloning the repository and activating .venv
python -m pip install -e .
infrinx --help
infrinx scan .

infrinx scan . --dependency-scan
infrinx scan . --dependency-scan --format json --output report.json
infrinx scan . --dependency-scan --format sarif --output report.sarif`}</code></pre>
        </div>
      </section>

      <section className="infrinx-section" id="roadmap" aria-labelledby="roadmap-title">
        <div className="infrinx-roadmap">
          <div className="infrinx-roadmap-copy">
            <div className="infrinx-kicker"><span>04</span> / ROADMAP</div>
            <h2 id="roadmap-title">What comes next.</h2>
            <p>
              These capabilities are planned, not currently presented as completed
              Infrinx features.
            </p>
          </div>
          <ul>
            {roadmap.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <b>{item}</b>
                <em>PLANNED</em>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="infrinx-repository" aria-labelledby="repository-title">
        <div className="infrinx-repository-mark" aria-hidden="true">
          <Image
            src="/brand/fable-form-mark-primary.svg"
            alt=""
            width={64}
            height={64}
          />
        </div>
        <div>
          <div className="infrinx-kicker"><span>05</span> / SOURCE</div>
          <h2 id="repository-title">Inspect it. Run it.<br /><span>Build with it.</span></h2>
        </div>
        <a
          className="infrinx-button infrinx-button-primary"
          href="https://github.com/FableAndForm/infrinx"
          target="_blank"
          rel="noreferrer"
        >
          Open repository <Github size={16} />
        </a>
      </section>

      <footer className="infrinx-footer">
        <Link className="infrinx-brand" href="/" aria-label="Fable and Form home">
          <Image
            src="/brand/fable-form-lockup-dark.svg"
            alt="Fable & Form"
            width={170}
            height={45}
          />
        </Link>
        <span>Ideas into useful inventions.</span>
        <div>
          <Link href="/">Main website</Link>
          <a
            href="https://github.com/FableAndForm/infrinx"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight size={13} />
          </a>
        </div>
        <small>© 2026 FABLE &amp; FORM. ALL RIGHTS RESERVED.</small>
      </footer>
    </main>
  );
}
