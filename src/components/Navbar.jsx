import { useEffect, useRef, useState } from 'react';
import { sfx } from '../utils/sfx';

const AD1_OUTER =
  'M 40 20 H 92 L 103 31 L 114 20 H 176 L 170 40 H 112 V 64 H 160 L 154 84 H 112 V 108 H 174 L 168 128 H 114 L 103 117 L 92 128 H 36 L 24 116 V 36 L 40 20 Z M 46 40 V 108 H 88 V 40 H 46 Z';
const AD1_BAR = 'M 103 64 H 160 L 154 84 H 103 Z';

const LANG_OPTIONS = [
  { code: 'id', short: 'ID', native: 'Indonesia', pitch: true },
  { code: 'en', short: 'EN', native: 'English', pitch: false },
  { code: 'cn', short: 'CN', native: '中文', pitch: true },
];

export default function Navbar({
  copy,
  lang,
  onLangChange,
  theme,
  onThemeToggle,
  menuOpen,
  setMenuOpen,
  scrolled,
  activeSection,
}) {
  const [langOpen, setLangOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const langWrapRef = useRef(null);
  const langBtnRef = useRef(null);

  const currentLang = LANG_OPTIONS.find((o) => o.code === lang) || LANG_OPTIONS[0];

  useEffect(() => {
    if (!menuOpen && !langOpen) return undefined;

    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (langOpen) {
          setLangOpen(false);
          langBtnRef.current?.focus();
        }
        if (menuOpen) {
          setMenuOpen(false);
          menuBtnRef.current?.focus();
        }
      }
    };

    const onPointerDown = (e) => {
      if (langOpen && langWrapRef.current && !langWrapRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen, langOpen, setMenuOpen]);

  const items = [
    { id: 'top', href: '#top', label: copy.nav.home },
    { id: 'about', href: '#about', label: copy.nav.about },
    { id: 'experience', href: '#experience', label: copy.nav.experience },
    { id: 'work', href: '#work', label: copy.nav.work },
    { id: 'skills', href: '#skills', label: copy.nav.skills },
    { id: 'connect', href: '#connect', label: copy.nav.connect },
  ];

  return (
    <header className={`editorial-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="editorial-header-inner">
        <a
          href="#top"
          className="header-brand"
          onMouseEnter={() => sfx.playHover()}
          onClick={() => sfx.playClick()}
        >
          <svg
            className="header-brand-mark"
            viewBox="0 0 210 150"
            width="32"
            height="23"
            fill="none"
            aria-hidden="true"
          >
            <g transform="translate(18, 4) skewX(-11)">
              <path fillRule="evenodd" clipRule="evenodd" d={AD1_OUTER} fill="currentColor" />
              <path d={AD1_BAR} fill="var(--accent)" />
            </g>
          </svg>
          <span>OWEN ELDEN</span>
        </a>

        <nav className="clean-nav" aria-label="Primary">
          <ul>
            {items.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={isActive ? 'is-active' : ''}
                    aria-current={isActive ? 'location' : undefined}
                    onMouseEnter={() => sfx.playHover()}
                    onClick={() => sfx.playClick()}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-controls">
          <div className={`lang-switcher ${langOpen ? 'is-open' : ''}`} ref={langWrapRef}>
            <div
              className="lang-tray"
              role="group"
              aria-label={copy.nav.langLabel}
              aria-hidden={!langOpen}
            >
              <div className="lang-tray-inner">
                {LANG_OPTIONS.map((opt, idx) => {
                  const selected = opt.code === lang;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      className={`lang-chip ${selected ? 'is-selected' : ''}`}
                      style={{ '--i': idx }}
                      tabIndex={langOpen ? 0 : -1}
                      aria-pressed={selected}
                      title={opt.native}
                      onMouseEnter={() => sfx.playHover()}
                      onClick={() => {
                        if (!selected) {
                          sfx.playToggle(opt.pitch);
                          onLangChange(opt.code);
                        } else {
                          sfx.playClick();
                        }
                        setLangOpen(false);
                      }}
                    >
                      {opt.short}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              ref={langBtnRef}
              type="button"
              className={`ctrl-btn lang-trigger ${langOpen ? 'is-open' : ''}`}
              aria-expanded={langOpen}
              aria-label={copy.nav.langLabel}
              onMouseEnter={() => sfx.playHover()}
              onClick={() => {
                sfx.playClick();
                setLangOpen((prev) => !prev);
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
                <path
                  d="M2.5 12H21.5M12 2.5C14.7 5.2 16 8.5 16 12C16 15.5 14.7 18.8 12 21.5C9.3 18.8 8 15.5 8 12C8 8.5 9.3 5.2 12 2.5Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
              <span className="lang-trigger-code">{currentLang.short}</span>
            </button>
          </div>

          <button
            type="button"
            className="ctrl-btn theme-icon-btn"
            aria-pressed={theme === 'light'}
            aria-label={theme === 'dark' ? copy.nav.themeLight : copy.nav.themeDark}
            title={theme === 'dark' ? copy.nav.themeLight : copy.nav.themeDark}
            onMouseEnter={() => sfx.playHover()}
            onClick={onThemeToggle}
          >
            {theme === 'dark' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M12 2.5V5M12 19V21.5M4.93 4.93L6.7 6.7M17.3 17.3L19.07 19.07M2.5 12H5M19 12H21.5M4.93 19.07L6.7 17.3M17.3 6.7L19.07 4.93"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M20.35 14.55A8.5 8.5 0 0 1 9.45 3.65a8.5 8.5 0 1 0 10.9 10.9Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            className="mobile-trigger"
            aria-expanded={menuOpen}
            aria-controls="mobile-sheet"
            aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen}
            onClick={() => {
              sfx.playClick();
              setMenuOpen((prev) => !prev);
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 5H17M3 10H17M3 15H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-sheet" className={`mobile-sheet ${menuOpen ? 'is-open' : ''}`}>
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => {
                  sfx.playClick();
                  setMenuOpen(false);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
