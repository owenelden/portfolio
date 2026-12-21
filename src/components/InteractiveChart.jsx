import { useState } from 'react';
import { sfx } from '../utils/sfx';

export default function InteractiveChart({ tabs, ariaLabel }) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? '');
  const currentTab = tabs.find((t) => t.id === activeId) || tabs[0];

  if (!currentTab) return null;

  return (
    <div className="stage-viz" aria-label={ariaLabel}>
      <div className="stage-viz-tabs" role="tablist" aria-label={ariaLabel}>
        {tabs.map((tab, idx) => {
          const selected = tab.id === currentTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className="stage-tab"
              onMouseEnter={() => sfx.playHover()}
              onClick={() => {
                if (!selected) {
                  sfx.playToggle(idx % 2 === 0);
                  setActiveId(tab.id);
                }
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <h4 className="stage-viz-headline">{currentTab.headline}</h4>

      {currentTab.bars ? (
        <div className="stage-bars">
          {currentTab.bars.map((bar) => (
            <div
              key={bar.label}
              className={`stage-bar-item ${bar.highlight ? 'is-highlight' : ''}`}
              onMouseEnter={() => sfx.playHover()}
            >
              <div className="stage-bar-head">
                <span className="stage-bar-label">{bar.label}</span>
                <span className="stage-bar-val">{bar.display}</span>
              </div>
              <div className="stage-bar-track" aria-hidden="true">
                <div className="stage-bar-fill" style={{ width: `${Math.min(100, bar.value)}%` }} />
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {currentTab.code ? (
        <pre className="stage-sql">
          <code>{currentTab.code}</code>
        </pre>
      ) : null}

      <p className="stage-viz-note">{currentTab.note}</p>
    </div>
  );
}
