import { useCallback, useEffect, useRef, useState } from 'react';
import { CONTENT, LINKS } from './data/content';
import { sfx } from './utils/sfx';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroPoster from './components/HeroPoster';
import InteractiveChart from './components/InteractiveChart';
import SkillField from './components/SkillField';
import CaseStudyDrawer from './components/CaseStudyDrawer';

const EXP_LOGOS = {
  blibli: { src: './logos/blibli.png', mode: 'contain' },
  binus: { src: './logos/binus.png', mode: 'contain-tight' },
  hackerrank: { src: './logos/hackerrank.png', mode: 'cover' },
  ngulik: { src: './logos/ngulik.png', mode: 'contain' },
  fcc: { src: './logos/fcc.png', mode: 'cover' },
};

export default function App() {
  // Always default to Indonesian when entering the domain; switchable to English in the navbar
  const [lang, setLang] = useState('id');
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem('owenelden_theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [openExpId, setOpenExpId] = useState('blibli');
  const [activeProjectId, setActiveProjectId] = useState('resort');
  const [drawerProjectId, setDrawerProjectId] = useState(null);

  const lastTriggerRef = useRef(null);
  const copy = CONTENT[lang];

  const activeProject =
    copy.work.projects.find((p) => p.id === activeProjectId) || copy.work.projects[0];
  const drawerProject =
    copy.work.projects.find((p) => p.id === drawerProjectId) || null;

  useEffect(() => {
    sfx.initAutoUnlock();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'cn' ? 'zh-CN' : lang;
    document.title = copy.metaTitle;
  }, [lang, copy.metaTitle]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('owenelden_theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const sectionIds = ['top', 'about', 'experience', 'work', 'skills', 'connect'];
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(1, Math.max(0, y / max)));
      setScrolled(y > 32);

      let current = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      if (y + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        current = 'connect';
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loading, lang]);

  const handleLoadingDone = useCallback(() => {
    setLoading(false);
  }, []);

  const handleThemeToggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    sfx.playToggle(next === 'light');
    setTheme(next);
  };

  const openDrawer = (projectId, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    sfx.playDrawer(true);
    setDrawerProjectId(projectId);
  };

  const closeDrawer = useCallback(() => {
    setDrawerProjectId(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 20);
  }, []);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        {copy.skipToContent}
      </a>

      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollPct})` }}
        aria-hidden="true"
      />

      {loading ? <Preloader onComplete={handleLoadingDone} /> : null}

      <Navbar
        copy={copy}
        lang={lang}
        onLangChange={setLang}
        theme={theme}
        onThemeToggle={handleThemeToggle}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        scrolled={scrolled}
        activeSection={activeSection}
      />

      <main id="main-content">
        {/* 1. Full-Bleed 100vh Interactive Poster Hero */}
        <HeroPoster copy={copy} theme={theme} />

        {/* 2. Editorial About Me Spread */}
        <section id="about" className="editorial-section is-alt">
          <div className="container">
            <div className="editorial-head" data-reveal>
              <h2 className="editorial-title">
                <span>{copy.about.titleMain}</span>{' '}
                <em className="editorial-italic">{copy.about.titleItalic}</em>
              </h2>
              <p className="editorial-sub">{copy.about.subtitle}</p>
            </div>

            <div className="about-spread" data-reveal>
              <figure className="about-portrait-col">
                <div className="about-portrait-frame">
                  <img
                    src="./owen-portrait.jpg"
                    alt={copy.about.photoAlt}
                    width="1200"
                    height="1500"
                    loading="lazy"
                  />
                </div>
                <figcaption className="about-portrait-caption">
                  <span>{copy.about.captionName}</span>
                  <span>{copy.about.captionMeta}</span>
                </figcaption>
              </figure>

              <div className="about-copy-col">
                <p className="about-lead">{copy.about.lead}</p>
                <p className="about-body">{copy.about.body}</p>

                <dl className="about-facts">
                  {copy.about.facts.map((fact) => (
                    <div key={fact.label} className="about-fact-row">
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="about-actions">
                  <a
                    href="#experience"
                    className="action-btn-primary"
                    onMouseEnter={() => sfx.playHover()}
                    onClick={() => sfx.playClick()}
                  >
                    {copy.about.ctaPrimary}
                  </a>
                  <a
                    href={LINKS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="about-inline-link"
                    onMouseEnter={() => sfx.playHover()}
                    onClick={() => sfx.playClick()}
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={LINKS.github}
                    target="_blank"
                    rel="noreferrer"
                    className="about-inline-link"
                    onMouseEnter={() => sfx.playHover()}
                    onClick={() => sfx.playClick()}
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Full-Width Minimalist Editorial Accordion: Track Record */}
        <section id="experience" className="editorial-section">
          <div className="container">
            <div className="editorial-head" data-reveal>
              <h2 className="editorial-title">
                <span>{copy.experience.titleMain}</span>{' '}
                <em className="editorial-italic">{copy.experience.titleItalic}</em>
              </h2>
              <p className="editorial-sub">{copy.experience.subtitle}</p>
            </div>

            <div className="accordion-list" data-reveal>
              {copy.experience.items.map((item) => {
                const isOpen = openExpId === item.id;
                return (
                  <div key={item.id} className={`acc-row ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="acc-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`exp-panel-${item.id}`}
                      onMouseEnter={() => sfx.playHover()}
                      onClick={() => {
                        const nextOpen = isOpen ? null : item.id;
                        sfx.playAccordion(Boolean(nextOpen));
                        setOpenExpId(nextOpen);
                      }}
                    >
                      <span className="acc-org-wrap">
                        {EXP_LOGOS[item.id] ? (
                          <span className={`acc-logo-badge is-${EXP_LOGOS[item.id].mode}`} aria-hidden="true">
                            <img src={EXP_LOGOS[item.id].src} alt="" loading="lazy" />
                          </span>
                        ) : null}
                        <span className="acc-org">{item.org}</span>
                      </span>
                      <span className="acc-role">{item.role}</span>
                      <span className="acc-right">
                        <span className="acc-period">{item.period}</span>
                        <span className="acc-sign" aria-hidden="true">
                          {isOpen ? '−' : '+'}
                        </span>
                      </span>
                    </button>

                    <div id={`exp-panel-${item.id}`} className="acc-panel" hidden={!isOpen}>
                      <ul>
                        {item.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Full-Bleed Interactive Case Study Stage */}
        <section id="work" className="editorial-section is-alt">
          <div className="container">
            <div className="editorial-head" data-reveal>
              <h2 className="editorial-title">
                <span>{copy.work.titleMain}</span>{' '}
                <em className="editorial-italic">{copy.work.titleItalic}</em>
              </h2>
              <p className="editorial-sub">{copy.work.subtitle}</p>
            </div>

            <div className="project-selector" role="tablist" aria-label="Case studies" data-reveal>
              {copy.work.projects.map((proj, idx) => {
                const selected = proj.id === activeProject.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`proj-select-btn ${selected ? 'is-active' : ''}`}
                    onMouseEnter={() => sfx.playHover()}
                    onClick={() => {
                      if (!selected) {
                        sfx.playToggle(idx % 2 === 0);
                        setActiveProjectId(proj.id);
                      }
                    }}
                  >
                    <span className="proj-select-num">{proj.num}</span>
                    <span className="proj-select-name">{proj.shortName}</span>
                  </button>
                );
              })}
            </div>

            <div data-reveal>
              <article className="work-stage" key={`${activeProject.id}-${lang}`}>
                <div className="work-stage-left">
                <div className="work-meta-line">
                  <span>{activeProject.num}</span>
                  <span>{activeProject.year}</span>
                  <span>{activeProject.stack}</span>
                </div>

                <h3 className="work-stage-title">{activeProject.title}</h3>

                <div className="work-hero-stat">
                  <div className="stat-big">{activeProject.heroStat}</div>
                  <p className="stat-caption">{activeProject.heroStatLabel}</p>
                </div>

                <p className="work-summary">{activeProject.summary}</p>

                <div className="work-actions">
                  <button
                    type="button"
                    className="action-btn-primary"
                    onMouseEnter={() => sfx.playHover()}
                    onClick={(e) => openDrawer(activeProject.id, e.currentTarget)}
                  >
                    {copy.work.inspectBtn}
                  </button>
                  <a
                    href={LINKS.portfolioRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-btn-outline"
                    onMouseEnter={() => sfx.playHover()}
                    onClick={() => sfx.playClick()}
                  >
                    {copy.work.repoBtn}
                  </a>
                </div>
              </div>

              <div className="work-stage-right">
                <InteractiveChart
                  key={`chart-${activeProject.id}-${lang}`}
                  tabs={activeProject.tabs}
                  ariaLabel={activeProject.title}
                />
              </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4. Interactive Magnetic Skill Constellation */}
        <section id="skills" className="editorial-section">
          <div className="container">
            <div className="editorial-head" data-reveal>
              <h2 className="editorial-title">
                <span>{copy.skills.titleMain}</span>{' '}
                <em className="editorial-italic">{copy.skills.titleItalic}</em>
              </h2>
              <p className="editorial-sub">{copy.skills.subtitle}</p>
            </div>

            <div data-reveal>
              <SkillField copy={copy.skills} theme={theme} />
            </div>
          </div>
        </section>
      </main>

      {/* 5. Monumental Closing Poster Footer */}
      <footer id="connect" className="poster-footer">
        <div className="container">
          <div className="footer-hero-row" data-reveal>
            <div>
              <h2 className="footer-monument">
                <span>{copy.footer.titleMain}</span>{' '}
                <em className="editorial-italic">{copy.footer.titleItalic}</em>
              </h2>
              <p className="footer-copy">{copy.footer.sub}</p>
            </div>
            <button
              type="button"
              className="action-btn-outline"
              onMouseEnter={() => sfx.playHover()}
              onClick={() => {
                sfx.playClick();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              {copy.footer.backToTop}
            </button>
          </div>

          <div className="footer-link-rows" data-reveal>
            {copy.footer.links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link-row"
                onMouseEnter={() => sfx.playHover()}
                onClick={() => sfx.playClick()}
              >
                <span className="footer-link-main">{item.label}</span>
                <span className="footer-link-sub">{item.sub}</span>
              </a>
            ))}
          </div>

          <div className="footer-bottom-bar">
            <span>{copy.footer.credit}</span>
            <span>TANGERANG, ID</span>
          </div>
        </div>
      </footer>

      <CaseStudyDrawer
        project={drawerProject}
        drawerCopy={copy.drawer}
        onClose={closeDrawer}
      />
    </div>
  );
}
