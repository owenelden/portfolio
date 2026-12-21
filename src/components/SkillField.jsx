import { useEffect, useRef, useState } from 'react';
import { sfx } from '../utils/sfx';
import SkillIcon from './SkillIcons';

// Clean deterministic constellation coordinates (in normalized 0..1 space)
const COORDS = [
  { x: 0.16, y: 0.28 },
  { x: 0.34, y: 0.2 },
  { x: 0.26, y: 0.56 },
  { x: 0.14, y: 0.78 },
  { x: 0.52, y: 0.26 },
  { x: 0.68, y: 0.22 },
  { x: 0.58, y: 0.58 },
  { x: 0.44, y: 0.78 },
  { x: 0.84, y: 0.3 },
  { x: 0.78, y: 0.62 },
  { x: 0.88, y: 0.8 },
  { x: 0.66, y: 0.82 },
];

export default function SkillField({ copy, theme }) {
  const [category, setCategory] = useState('all');
  const [selectedId, setSelectedId] = useState(copy.nodes[0].id);
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -999, y: -999, active: false });

  const selectedNode = copy.nodes.find((n) => n.id === selectedId) || copy.nodes[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => resize());
      ro.observe(wrap);
    }

    const draw = () => {
      if (width > 10 && height > 10) {
        ctx.clearRect(0, 0, width, height);
        const isDark = theme === 'dark';
        const pts = copy.nodes.map((node, i) => {
          const c = COORDS[i % COORDS.length];
          const driftX = reduced ? 0 : Math.sin(t * 0.7 + i * 1.1) * 5;
          const driftY = reduced ? 0 : Math.cos(t * 0.6 + i * 0.9) * 5;
          return {
            ...node,
            x: c.x * width + driftX,
            y: c.y * height + driftY,
            active: category === 'all' || node.cat === category,
          };
        });

        // Relational connection filaments between nodes (clear even on low-contrast lab monitors)
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const a = pts[i];
            const b = pts[j];
            const sameCat = a.cat === b.cat;
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if ((sameCat && dist < width * 0.42) || dist < width * 0.2) {
              const bothActive = a.active && b.active;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              if (isDark) {
                ctx.strokeStyle = bothActive
                  ? sameCat
                    ? 'rgba(92, 178, 255, 0.56)'
                    : 'rgba(210, 228, 248, 0.24)'
                  : 'rgba(210, 228, 248, 0.06)';
              } else {
                ctx.strokeStyle = bothActive
                  ? sameCat
                    ? 'rgba(22, 82, 148, 0.48)'
                    : 'rgba(13, 31, 51, 0.2)'
                  : 'rgba(13, 31, 51, 0.05)';
              }
              ctx.lineWidth = sameCat && bothActive ? 1.65 : 1.1;
              ctx.stroke();
            }
          }

          // Magnetic tether from cursor to nearby active nodes
          const m = mouseRef.current;
          if (m.active && pts[i].active) {
            const md = Math.hypot(pts[i].x - m.x, pts[i].y - m.y);
            if (md < 190) {
              ctx.beginPath();
              ctx.moveTo(m.x, m.y);
              ctx.lineTo(pts[i].x, pts[i].y);
              ctx.strokeStyle = isDark
                ? `rgba(100, 184, 255, ${(1 - md / 190) * 0.7})`
                : `rgba(22, 82, 148, ${(1 - md / 190) * 0.55})`;
              ctx.lineWidth = 1.4;
              ctx.stroke();
            }
          }
        }
      }

      if (!reduced) {
        t += 0.015;
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (ro) ro.disconnect();
    };
  }, [category, theme, copy.nodes]);

  return (
    <div className="skill-constellation">
      <div className="skill-filter-bar" role="tablist" aria-label="Skill categories">
        {copy.categories.map((cat, idx) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={category === cat.id}
            className="skill-filter-btn"
            onMouseEnter={() => sfx.playHover()}
            onClick={() => {
              sfx.playToggle(idx % 2 === 0);
              setCategory(cat.id);
              if (cat.id !== 'all') {
                const firstInCat = copy.nodes.find((n) => n.cat === cat.id);
                if (firstInCat) setSelectedId(firstInCat.id);
              }
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div
        ref={wrapRef}
        className="skill-stage"
        onMouseMove={(e) => {
          const rect = wrapRef.current?.getBoundingClientRect();
          if (!rect) return;
          mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
        }}
        onMouseLeave={() => {
          mouseRef.current.active = false;
        }}
      >
        <canvas ref={canvasRef} className="skill-canvas" aria-hidden="true" />
        <div className="skill-nodes-layer">
          {copy.nodes.map((node, idx) => {
            const c = COORDS[idx % COORDS.length];
            const isDimmed = category !== 'all' && node.cat !== category;
            const isSelected = node.id === selectedNode.id;
            return (
              <button
                key={node.id}
                type="button"
                className={`skill-node ${isSelected ? 'is-selected' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                style={{ left: `${c.x * 100}%`, top: `${c.y * 100}%` }}
                aria-label={node.label}
                aria-pressed={isSelected}
                title={node.label}
                onMouseEnter={() => {
                  sfx.playNode(idx);
                  if (!isDimmed) setSelectedId(node.id);
                }}
                onClick={() => {
                  sfx.playClick();
                  setSelectedId(node.id);
                }}
              >
                <span className="skill-node-orb">
                  <SkillIcon id={node.id} />
                </span>
                <span className="skill-node-tip">{node.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="skill-proof-bar" aria-live="polite">
        <div className="skill-proof-head">
          <span className="skill-proof-badge" aria-hidden="true">
            <SkillIcon id={selectedNode.id} />
          </span>
          <div className="skill-proof-titles">
            <span className="skill-proof-kicker">{copy.selectedLabel}</span>
            <strong className="skill-proof-name">{selectedNode.label}</strong>
          </div>
        </div>
        <p className="skill-proof-copy">{selectedNode.proof}</p>
      </div>
    </div>
  );
}
