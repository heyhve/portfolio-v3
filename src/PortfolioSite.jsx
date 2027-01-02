import { readFileSync } from "node:fs";
import { AubeSketch, AubePreview } from "./Aube.jsx";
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
          <a href="/projects/" aria-current={page.startsWith("projects") ? "page" : undefined}>
            Projects
          </a>
          <a href="/articles/" aria-current={page === "articles" ? "page" : undefined}>
            Articles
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

function ProjectSketch({ voice }) {
  return (
    <svg className="project-sketch" viewBox="0 0 260 160" aria-hidden="true">
      {voice ? (
        <>
          <g transform="rotate(7 166 82)">
            <path d="M119 22 Q156 20 191 22 L213 43 Q211 93 214 140 L118 139 Z M191 23 L191 44 L212 43" />
            <path d="M130 39 l32 -1 M131 44 h19 M130 61 l71 1 M131 72 h31 m26 0 h12 M131 84 l42 -1 m15 1 h12 M131 96 h24 m32 0 h13 M130 108 l70 1 M174 121 h26 M177 125 l23 -1" />
          </g>
          <path d="M25 79 v8 M33 72 v20 M41 60 l1 44 M50 70 v24 M59 51 l-1 61 M67 63 v39 M76 75 v15 M85 66 l-1 33 M93 76 v11 M101 80 v4 M79 29 q21 0 29 18 l-12 -4 M108 47 l-1 -12" />
        </>
      ) : (
        <>
          <path d="M51 92 L40 37 Q100 29 166 18 L169 32 M57 106 L52 41 Q124 37 184 35 L186 49" />
          <g transform="rotate(5 131 90)">
            <path d="M65 48 Q140 46 202 49 L201 133 Q134 131 66 134 Z M66 64 L201 65 M76 56 h1 m6 0 h1 m6 0 h1" />
            <path d="M81 81 l11 9 -11 9 M98 99 h15 M81 115 q40 -2 72 0" />
            <path fill="white" d="M165 80 l45 25 -19 3 12 20 -10 6 -12 -21 -12 15 Z" />
          </g>
          <path d="M205 34 l5 -14 M214 41 l13 -10 M219 49 l15 -2" />
        </>
      )}
    </svg>
  );
}

export const projects = [
  {
    slug: "prompt-lab",
    name: "Prompt Lab",
    repo: "prompt-library",
    logo: "/prompt-lab.svg",
    url: "https://prompt-lab.app",
    summary: "Discover AI prompts from the community and organize the ones you use most in a personal library.",
    screens: [
      {
        title: "Start with a task",
        description: "When I need a starting point for a research brief or a first draft, I can browse prompts by theme. The community page groups them by the kind of work I want to do, from writing to developer tools.",
        image: "prompt-community",
        alt: "Prompt Lab community home with theme filters and a search bar",
      },
      {
        title: "Keep prompts together",
        description: "After signing in, I can save prompts and group them by project. A single search covers my projects, saved prompts and the community, so I can find a useful instruction again without digging through old chats.",
        image: "prompt-library",
        alt: "My Library sign-in screen in the Prompt Lab workspace",
      },
    ],
  },
  {
    slug: "batiscrib",
    name: "BatiScrib",
    wordmark: "batiscrib-wordmark",
    voice: true,
    summary: "Create a quote on site by describing the work out loud. Built for tradespeople who want to capture the details while they’re still on the job.",
    screens: [
      {
        title: "Describe the job",
        description: "A painter can open a draft on their phone and dictate the work room by room. BatiScrib offers dictation in French, English, Egyptian Arabic and Portuguese. On a noisy site, the painter can type instead.",
        image: "bati-voice",
        alt: "BatiScrib quote editor with job details, dictation and manual entry",
      },
      {
        title: "Check the numbers",
        description: "Before sharing the quote, the painter can adjust quantities and unit prices. In this example, 35 m² of wall preparation and painting at €28 per square metre comes to €980 before VAT. The reviewed quote can be exported as a PDF or Word document.",
        image: "bati-quote",
        alt: "Sample living room painting quote with a €980 subtotal and PDF and Word export options",
      },
    ],
  },
  {
    name: "Aube",
    slug: "aube",
    wordmark: "aube-wordmark",
    logo: "data:image/svg+xml;base64," + readFileSync("public/aube.svg", "base64"),
    repo: "aube",
    tagline: "Time, at a glance.",
    summary: "A lightweight, native macOS app for checking the date and browsing the month from your menu bar.",
    Sketch: AubeSketch,
    Preview: AubePreview,
  },
];

export function ProjectsPage() {
  return (
    <section className="projects-page page-pad">
      <h1>Projects<span className="hand-period">.</span></h1>
      <p>Three apps, one pair of hands.</p>
      <div className="project-pair">
        {projects.map(project => (
          <article key={project.slug}>
            <a href={`/projects/${project.slug}`}>
              {project.Sketch ? <project.Sketch /> : <ProjectSketch voice={project.voice} />}
              <h2 className={project.wordmark}>
                {project.logo && <img src={project.logo} alt="" />}
                {project.name}
              </h2>
              <p>{project.summary}</p>
              <span className="project-more">View project <Arrow /></span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

const articles = [
  {
    title: "How to Prepare for a First Conversation with a User",
    description: "Finding the balance between preparation, curiosity, and genuine discovery.",
    published: "2027-01",
    dateLabel: "Jan 2027",
    cover: "/articles/user-conversation.webp",
    coverSrcSet: "/articles/user-conversation-160.webp 160w, /articles/user-conversation-256.webp 256w, /articles/user-conversation-368.webp 368w, /articles/user-conversation.webp 480w",
    url: "https://medium.com/@heyhayssem/how-to-prepare-for-a-first-conversation-with-a-user-c998dd31469c",
  },
];

function MediumIcon() {
  return (
    <svg className="article-medium-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="6.3" cy="12" r="6.1" />
      <ellipse cx="16.2" cy="12" rx="3.1" ry="5.9" />
      <ellipse cx="22" cy="12" rx="1.7" ry="5.4" />
    </svg>
  );
}

export function ArticlesPage() {
  return (
    <section className="articles-page page-pad">
      <h1>Articles<span className="hand-period">.</span></h1>
      <p className="articles-intro">Thoughts on product, discovery, and the things I learn along the way.</p>
      <ul className="article-list">
        {articles.map(article => (
          <li key={article.url}>
            <a className="article-row" href={article.url} target="_blank" rel="noopener noreferrer">
              <img
                className="article-cover"
                src={article.cover}
                srcSet={article.coverSrcSet}
                sizes="(max-width: 380px) 70px, (max-width: 700px) 84px, (max-width: 1082px) 17vw, 184px"
                width="480"
                height="270"
                alt=""
              />
              <div className="article-content">
                <h2>{article.title}</h2>
                <p>{article.description}</p>
                <div className="article-meta">
                  <time dateTime={article.published}>{article.dateLabel}</time>
                  <span className="article-platform"><MediumIcon /> Medium</span>
                </div>
              </div>
              <Arrow />
              <span className="article-sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectPage({ project }) {
  return (
    <>
      <section className="projects-page project-intro page-pad">
        <a href="/projects/">← All projects</a>
        {project.tagline ? (
          <>
            <h1 className={project.wordmark}><img src={project.logo} alt="" />{project.name}</h1>
            <h2 className="aube-tagline">{project.tagline}</h2>
          </>
        ) : <h1>{project.name}<span className="hand-period">.</span></h1>}
        <p>{project.summary}</p>
        {project.Preview && <p className="aube-status">Early development · No public release yet</p>}
        <div className="project-actions">
          {project.url ? (
            <a href={project.url} target="_blank" rel="noreferrer">
              Visit website <Arrow />
            </a>
          ) : project.repo ? null : <button disabled>Coming soon</button>}
          {project.repo && (
            <a href={`https://github.com/heyhve/${project.repo}`} target="_blank" rel="noreferrer">
              <img src="/github-mark.svg" width="18" height="18" alt="" />
              GitHub <Arrow />
            </a>
          )}
        </div>
      </section>
      {project.Preview && <project.Preview />}
      {project.screens?.map(screen => (
        <section key={screen.image} className="project-screen page-pad">
          <div>
            <h2>{screen.title}</h2>
            <p>{screen.description}</p>
          </div>
          <a href={`/${screen.image}.jpg`} target="_blank" rel="noreferrer" aria-label={`Enlarge screenshot: ${screen.alt}`}>
            <img src={`/${screen.image}.jpg`} alt={screen.alt} width="1280" height="720" />
          </a>
        </section>
      ))}
    </>
  );
}
