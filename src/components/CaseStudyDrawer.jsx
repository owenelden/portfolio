import { useEffect, useRef } from 'react';
import { LINKS } from '../data/content';
import { sfx } from '../utils/sfx';

export default function CaseStudyDrawer({ project, drawerCopy, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        sfx.playDrawer(false);
        onClose();
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          sfx.playDrawer(false);
          onClose();
        }
      }}
    >
      <div
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-project-title"
      >
        <div className="drawer-head">
          <div>
            <div className="drawer-kicker">
              {project.num} · {project.year} · {project.stack}
            </div>
            <h3 id="drawer-project-title" className="drawer-title">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="drawer-close"
            onMouseEnter={() => sfx.playHover()}
            onClick={() => {
              sfx.playDrawer(false);
              onClose();
            }}
          >
            {drawerCopy.close}
          </button>
        </div>

        <div className="drawer-block">
          <h4>{drawerCopy.problemTitle}</h4>
          <p>{project.details.problem}</p>
        </div>

        <div className="drawer-block">
          <h4>{drawerCopy.cleaningTitle}</h4>
          <ul>
            {project.details.cleaning.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="drawer-block">
          <h4>{drawerCopy.findingsTitle}</h4>
          <ul>
            {project.details.findings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="drawer-block">
          <h4>{drawerCopy.actionTitle}</h4>
          <p>{project.details.action}</p>
        </div>

        <div>
          <a
            href={LINKS.portfolioRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="action-btn-primary"
            onMouseEnter={() => sfx.playHover()}
            onClick={() => sfx.playClick()}
          >
            {drawerCopy.repoCta}
          </a>
        </div>
      </div>
    </div>
  );
}
