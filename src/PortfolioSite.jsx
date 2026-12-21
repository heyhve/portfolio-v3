import React from "react";

const experiences = [
  {
    period: "2024 — NOW",
    image: "/tenki-sketch.webp",
    company: "Tenki",
    role: "Senior Product Manager",
    copy: "Building developer infrastructure and AI products that make compute easier to access, run, and scale.",
    tags: ["Dev Tools", "Infrastructure", "Compute & AI"],
  },
  {
    period: "2021 — 2024",
    image: "/luxor-sketch.webp",
    company: "Luxor Technology",
    role: "Senior Product Manager",
    copy: "Joined as the first PM, leading core products and launching new ones from 0 to 1, including ASIC firmware.",
    tags: ["Bitcoin", "0 to 1 Product", "B2B/B2C Platform"],
  },
  {
    period: "2019 — 2021",
    image: "/societe-generale-sketch.webp",
    company: "Société Générale CIB",
    role: "Product Manager",
    copy: "Built developer-facing products and experiences while contributing to product exploration inside the innovation center.",
    tags: ["Fintech APIs", "Dev Platforms", "Innovation Center"],
  },
  {
    period: "2018 — 2019",
    image: "/bnp-paribas-sketch.webp",
    company: "BNP Paribas Cardif",
    role: "Technical Project Manager",
    copy: "Built internal products and data systems to improve sales workflows and operational efficiency.",
    tags: ["Data Pipelines", "Internal Tools", "B2B Enterprise"],
  },
];

function Arrow() {
  return (
    <span className="arrow-icon" aria-hidden="true">
      <svg className="arrow-glyph" viewBox="0 0 16 16">
        <path d="M4 12 12 4M6 4h6v6" />
      </svg>
    </span>
  );
}

function Header({ page }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="HVE — home">
          <img
            src="/hve-blocks-sketch.webp"
            fetchPriority="high"
            width="216"
            height="144"
            alt=""
          />
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="/about" aria-current={page === "about" ? "page" : undefined}>
            Profile
          </a>
          <a
            className="nav-contact"
            href="/contact"
            aria-current={page === "contact" ? "page" : undefined}
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer minimal-footer">
      <div className="footer-stage">
        <svg
          className="footer-cta-outline"
          viewBox="0 0 1000 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M22 20C45 14 112 18 174 16L825 16C888 17 942 13 975 21 981 24 978 47 980 76L978 151C977 175 981 195 970 198 920 204 859 198 800 201L190 199C125 198 68 204 27 197 18 195 22 174 20 145L22 76C23 48 18 29 22 20Z" />
          <path d="M26 23C93 19 131 21 188 20L816 20C885 21 925 18 971 24M24 191C89 196 132 194 193 195L805 197C873 195 928 199 973 193" />
        </svg>
        <div className="footer-cta-wrap">
          <h2>Have a product challenge?</h2>
          <a
            className="button button-amber footer-cta-btn"
            href="mailto:heyhayssem@gmail.com"
          >
            Get in touch
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>2026 Hayssem Vazquez-Elsayed - Hi from Toronto 🇨🇦</span>
        <div className="footer-socials">
          <a
            href="https://github.com/heyhve"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <img
              src="/github-sketch.webp"
              width="96"
              height="96"
              loading="lazy"
              alt="GitHub"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/hayssem-elsayed/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <img
              src="/linkedin-sketch.webp"
              width="96"
              height="96"
              loading="lazy"
              alt="LinkedIn"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function SiteFrame({ page, children }) {
  return (
    <div className="site-shell">
      <Header page={page} />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero page-pad">
      <div className="hero-status-strip">
        <span className="status-item">
          <i className="status-dot" /> ACTIVE ROLE: SENIOR PRODUCT MANAGER
          @TENKI
        </span>
        <span className="status-item">TORONTO, CA [UTC-4]</span>
      </div>

      <div className="hero-grid">
        <div className="hero-heading">
          <h1>I build products and the systems behind them.</h1>
          <div className="button-row">
            <a className="button button-ghost" href="/about">
              Check my profile
              <svg
                className="focus-doodle contact-button-doodle"
                viewBox="0 0 72 32"
                aria-hidden="true"
              >
                <path d="M2 19c18-14 40-15 62-4M50 4l15 11-18 5" />
              </svg>
            </a>
          </div>
        </div>
        <div className="hero-copy">
          <img
            className="hero-sketch"
            src="/hve-crane-sketch.webp"
            srcSet="/hve-crane-sketch-360.webp 360w, /hve-crane-sketch.webp 720w"
            sizes="(max-width: 700px) 180px, clamp(205px, 25vw, 320px)"
            width="720"
            height="658"
            fetchPriority="high"
            alt="Hand-drawn crane"
          />
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="experience-section minimal-experience">
      <h2 className="experience-section-title">
        Experience
        <svg
          className="experience-doodle"
          viewBox="0 0 56 42"
          aria-hidden="true"
        >
          <path d="M3 25c5-1 6-12 12-13s7 12 13 10 8-13 14-12 6 14 12 12" />
          <path d="M4 28c6-2 7-10 12-10s7 11 12 8 8-12 14-11 7 12 12 10" />
        </svg>
      </h2>
      <div className="experience-rows">
        {experiences.map((experience) => (
          <article className="experience-row" key={experience.company}>
            <div className="experience-row-logo">
              <div className="company-logo">
                <img
                  className="company-logo-image company-logo-sketch"
                  src={experience.image}
                  alt=""
                  width="160"
                  height="160"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="experience-row-main">
              <div className="experience-row-heading">
                <h2>{experience.company}</h2>
                <span>{experience.role}</span>
                <time>{experience.period}</time>
              </div>
              <p>{experience.copy}</p>
              <div className="experience-row-tags">
                {experience.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const expertiseItems = [
  {
    title: "Product Management",
    description:
      "6+ years of experience working on high-impact products for users and developers, including web applications, APIs, and SDKs.",
  },
  {
    title: "Interface Design",
    description:
      "I work with users to gather feedback and shape ideas through sketches, prototypes, and wireframes.",
  },
  {
    title: "Data Analysis",
    description:
      "I use qualitative and quantitative data to understand problems and guide product decisions.",
  },
];

function ExpertiseSection() {
  return (
    <section className="profile-expertise">
      <h2 className="experience-section-title">
        Expertise
        <svg
          className="experience-doodle"
          viewBox="0 0 56 42"
          aria-hidden="true"
        >
          <path d="M3 25c5-1 6-12 12-13s7 12 13 10 8-13 14-12 6 14 12 12" />
          <path d="M4 28c6-2 7-10 12-10s7 11 12 8 8-12 14-11 7 12 12 10" />
        </svg>
      </h2>
      <div className="profile-expertise-list">
        {expertiseItems.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const profileTools = [
  ["React", "Framework"],
  ["SQL", "Query"],
  ["APIs", "Protocols"],
  ["Amplitude", "Insights"],
  ["PostHog", "Analytics"],
  ["Figma", "Design"],
  ["Claude", "AI / LLM"],
  ["NotebookLM", "Research"],
];

function ProfileToolsSection() {
  return (
    <section className="profile-tools">
      <h2 className="experience-section-title">
        Tools I use
        <svg
          className="experience-doodle"
          viewBox="0 0 56 42"
          aria-hidden="true"
        >
          <path d="M3 25c5-1 6-12 12-13s7 12 13 10 8-13 14-12 6 14 12 12" />
          <path d="M4 28c6-2 7-10 12-10s7 11 12 8 8-12 14-11 7 12 12 10" />
        </svg>
      </h2>
      <div className="profile-tools-list">
        {profileTools.map(([name, category]) => (
          <div key={name}>
            <strong>{name}</strong>
            <span>{category}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <ExperienceSection />
    </>
  );
}

export function ProfilePage() {
  return (
    <>
      <section className="simple-profile page-pad">
        <img
          className="profile-portrait"
          src="/hve-drawing.webp"
          width="600"
          height="600"
          fetchPriority="high"
          alt="Hand-drawn portrait of Hayssem"
        />
        <div>
          <h1>
            A little about me<span className="hand-period">.</span>
          </h1>
          <p>
            I’m Hayssem, a product manager working across developer
            infrastructure, fintech, data, and Bitcoin.
          </p>
          <p>
            I bring product strategy and a hands-on technical approach to help
            teams turn complex systems into useful products.
          </p>
          <a className="text-link" href="/contact">
            Say hello
            <svg
              className="focus-doodle contact-button-doodle"
              viewBox="0 0 72 32"
              aria-hidden="true"
            >
              <path d="M2 19c18-14 40-15 62-4M50 4l15 11-18 5" />
            </svg>
          </a>
        </div>
      </section>
      <ExpertiseSection />
      <ProfileToolsSection />
      <ExperienceSection />
    </>
  );
}

export function ContactPage() {
  return (
    <section className="simple-contact page-pad">
      <svg className="contact-doodle" viewBox="0 0 100 48" aria-hidden="true">
        <path d="M3 32C23 10 52 7 82 15" />
        <path d="M68 7c5 4 10 6 16 8-4 3-7 7-9 11" />
      </svg>
      <h1>
        Let’s talk<span className="hand-period">.</span>
      </h1>
      <p>Have a product or technical challenge in mind?</p>
      <div className="simple-contact-links">
        <a href="mailto:heyhayssem@gmail.com">
          Email <Arrow />
        </a>
        <a
          href="https://www.linkedin.com/in/hayssem-elsayed/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn <Arrow />
        </a>
      </div>
    </section>
  );
}
