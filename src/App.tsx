import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { AboutPortrait } from "./components/AboutPortrait";
import { HeroDeck } from "./components/HeroDeck";
import { ArrowIcon, BrandMark, ServiceIcon } from "./components/Icons";
import { ProjectCard } from "./components/ProjectCard";
import { ProjectModal } from "./components/ProjectModal";
import {
  EMAIL,
  filters,
  navItems,
  platformGroups,
  processSteps,
  projects,
  services,
  type FilterValue,
  type Project,
} from "./data/projects";
import { useActiveSection, useCountUp, useReveal } from "./hooks";

const SECTION_IDS = navItems.map((item) => item.id);

function HeroStats() {
  const liveSites = useCountUp(12);
  const platforms = useCountUp(4);
  const responsive = useCountUp(100);

  return (
    <div className="hero-stats" aria-label="Portfolio overview">
      <div>
        <strong>{liveSites}</strong>
        <span>Live websites</span>
      </div>
      <div>
        <strong>{platforms}</strong>
        <span>Platforms</span>
      </div>
      <div>
        <strong>{responsive}%</strong>
        <span>Responsive</span>
      </div>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const activeSection = useActiveSection(SECTION_IDS);

  useReveal();

  const handleHeroPointerMove = (event: PointerEvent<HTMLElement>) => {
    const hero = heroRef.current;
    if (!hero || event.pointerType === "touch") return;
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    hero.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const handleGridPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const card = (event.target as HTMLElement).closest<HTMLElement>(
      ".project-card",
    );
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  useEffect(() => {
    if (!activeProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.platform === filter);

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="header-inner page-width">
          <a
            className="brand"
            href="#top"
            onClick={() => setMenuOpen(false)}
            aria-label="Annas Saeed, back to top"
          >
            <BrandMark />
            <span>Annas Saeed</span>
          </a>
          <nav
            className={`main-nav${menuOpen ? " main-nav--open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "is-active" : undefined}
                aria-current={activeSection === item.id ? "true" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href="#contact">
            Hire me
          </a>
          <button
            className={`menu-toggle${menuOpen ? " menu-toggle--open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-controls="main-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        <section
          className="hero"
          aria-labelledby="hero-title"
          ref={heroRef}
          onPointerMove={handleHeroPointerMove}
        >
          <div className="hero-spotlight" aria-hidden="true" />
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <p className="availability">
                <span className="availability-dot" />
                Available for new projects
              </p>
              <h1 id="hero-title">
                Websites that
                <br />
                <span>work as hard</span>
                <br />
                as you do.
              </h1>
              <p className="hero-description">
                I'm a freelance web developer building fast, beautiful and
                conversion-ready sites, from hand-coded web apps to WordPress,
                Shopify and Squarespace, for non-profits, brands and growing
                businesses.
              </p>
              <div className="hero-actions">
                <a href="#work" className="button button-primary">
                  See my work <ArrowIcon />
                </a>
                <a href="#contact" className="button button-secondary">
                  Start a project
                </a>
              </div>
              <HeroStats />
            </div>
            <HeroDeck
              items={projects}
              onSelect={setActiveProject}
              paused={!!activeProject || menuOpen}
            />
          </div>
        </section>

        <div className="built-for" aria-label="Clients and projects">
          <div className="marquee">
            <div className="marquee-track">
              {[0, 1].map((group) => (
                <div
                  key={group}
                  className="marquee-group"
                  aria-hidden={group === 1}
                >
                  <span className="built-for-label">Built for</span>
                  {projects.map((project) => (
                    <span key={project.id}>{project.name}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <section
          className="about-section section-space"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="page-width about-layout">
            <AboutPortrait />
            <div className="about-copy" data-reveal>
              <p className="section-eyebrow section-eyebrow--purple">
                <span className="eyebrow-index">01</span>
                About me
              </p>
              <h2 id="about-title">
                I build websites that feel as considered as the people behind
                them.
              </h2>
              <p>
                I'm Annas, a freelance web developer working with non-profits,
                brands and growing businesses. I take an idea from the first
                conversation all the way to a fast, polished site that's ready
                to do real work.
              </p>
              <p>
                Some projects need hand-coded React. Others are better off on
                WordPress, Shopify or Squarespace. I choose the tool that fits
                the job, then pay attention to the details that make the
                difference: clear structure, thoughtful design, smooth
                performance on every screen, and an experience your team can
                actually maintain.
              </p>
              <div className="about-facts">
                <div>
                  <span>Based</span>
                  <strong>Pakistan</strong>
                </div>
                <div>
                  <span>Working</span>
                  <strong>Worldwide / Remote</strong>
                </div>
                <div>
                  <span>Focus</span>
                  <strong>Web design &amp; development</strong>
                </div>
              </div>
              <a
                href="#contact"
                className="button button-secondary about-cta"
              >
                Start a project <ArrowIcon diagonal />
              </a>
            </div>
          </div>
        </section>

        <section
          className="work-section section-space"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="page-width">
            <div className="section-intro" data-reveal>
              <p className="section-eyebrow section-eyebrow--purple">
                <span className="eyebrow-index">02</span>
                Selected work
              </p>
              <h2 id="work-title">Real sites. Real clients.</h2>
              <p>
                Every project below is live right now. Click a card for the
                story, or visit the site and see it in action.
              </p>
            </div>
            <div
              className="filter-list"
              role="group"
              aria-label="Filter projects by platform"
            >
              {filters.map((option) => {
                const count =
                  option.value === "all"
                    ? projects.length
                    : projects.filter(
                        (project) => project.platform === option.value,
                      ).length;
                return (
                  <button
                    key={option.value}
                    type="button"
                    className={`filter-button${
                      filter === option.value ? " filter-button--active" : ""
                    }`}
                    aria-pressed={filter === option.value}
                    onClick={() => setFilter(option.value)}
                  >
                    {option.label}
                    <span>{count}</span>
                  </button>
                );
              })}
            </div>
            <div
              key={filter}
              className="projects-grid"
              aria-live="polite"
              onPointerMove={handleGridPointerMove}
            >
              {visibleProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="project-card-slot"
                  style={{ "--i": index } as CSSProperties}
                >
                  <ProjectCard
                    project={project}
                    onDetails={setActiveProject}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="platforms-section section-space"
          id="platforms"
          aria-labelledby="platforms-title"
        >
          <div className="page-width">
            <div data-reveal>
              <p className="section-eyebrow section-eyebrow--cyan">
                <span className="eyebrow-index">03</span>
                Platform expertise
              </p>
              <h2 id="platforms-title">The right tool for every job.</h2>
            </div>
            <div className="platform-grid">
              {platformGroups.map((group, index) => (
                <div
                  key={group.platform}
                  className="platform-card"
                  data-reveal
                  style={{ "--i": index } as CSSProperties}
                >
                  <h3>
                    <span
                      className={`platform-dot platform-dot--${group.platform}`}
                    />
                    {group.title}
                  </h3>
                  <p>{group.description}</p>
                  <div className="platform-projects">
                    {group.projects.map((name) => {
                      const project = projects.find(
                        (candidate) => candidate.name === name,
                      );
                      return (
                        <a
                          key={name}
                          href={project?.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          → {name}
                        </a>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="services-section section-space"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="page-width">
            <div data-reveal>
              <p className="section-eyebrow section-eyebrow--green">
                <span className="eyebrow-index">04</span>
                What I do
              </p>
              <h2 id="services-title">
                Design, build, launch: end to
                <br className="desktop-break" /> end.
              </h2>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className="service-card"
                  data-reveal
                  style={{ "--i": index } as CSSProperties}
                >
                  <ServiceIcon name={service.icon} />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="process-section section-space"
          id="process"
          aria-labelledby="process-title"
        >
          <div className="page-width">
            <div data-reveal>
              <p className="section-eyebrow section-eyebrow--yellow">
                <span className="eyebrow-index">05</span>
                How I work
              </p>
              <h2 id="process-title">
                A simple, transparent
                <br />
                process.
              </h2>
            </div>
            <div className="process-grid">
              {processSteps.map((step, index) => (
                <div
                  key={step.number}
                  className="process-step"
                  data-reveal
                  style={{ "--i": index } as CSSProperties}
                >
                  <span className="process-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-width">
            <div className="section-label-row" data-reveal>
              <p className="section-eyebrow section-eyebrow--purple">
                <span className="eyebrow-index">06</span>
                Contact
              </p>
            </div>
            <div className="contact-panel" data-reveal>
              <div className="contact-grain" aria-hidden="true" />
              <h2 id="contact-title">
                Have a project in mind?
                <br />
                <span>Let's build it.</span>
              </h2>
              <p>
                Whether it's a brand-new site, a store, or a refresh of
                something that's not performing, I'd love to hear about it.
              </p>
              <div className="contact-actions">
                <a
                  href={`mailto:${EMAIL}?subject=Let's%20build%20something`}
                  className="contact-button"
                >
                  {EMAIL}
                </a>
                <button
                  type="button"
                  className="copy-button"
                  onClick={copyEmail}
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path
                          d="m4.5 10.5 3.5 3.5 7.5-8"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Copied
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <rect
                          x="7"
                          y="7"
                          width="9"
                          height="9"
                          rx="2"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-6A1.5 1.5 0 0 0 4 5.5v6A1.5 1.5 0 0 0 5.5 13H7"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                      Copy email
                    </>
                  )}
                </button>
              </div>
              <span className="contact-note">Available worldwide / Remote</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <span>
            © {new Date().getFullYear()} Annas Saeed. All rights reserved.
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          closeButtonRef={closeButtonRef}
          onClose={() => setActiveProject(null)}
        />
      )}
    </div>
  );
}
