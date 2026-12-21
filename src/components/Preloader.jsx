import { useEffect, useRef, useState } from 'react';
import { sfx } from '../utils/sfx';

// Exact AD-1 Fused Notch OE solid monogram geometry
const AD1_OUTER =
  'M 40 20 H 92 L 103 31 L 114 20 H 176 L 170 40 H 112 V 64 H 160 L 154 84 H 112 V 108 H 174 L 168 128 H 114 L 103 117 L 92 128 H 36 L 24 116 V 36 L 40 20 Z M 46 40 V 108 H 88 V 40 H 46 Z';
const AD1_BAR = 'M 103 64 H 160 L 154 84 H 103 Z';

export default function Preloader({ onComplete }) {
  const canvasRef = useRef(null);
  const fillRectRef = useRef(null);
  const sheenRectRef = useRef(null);
  const [exiting, setExiting] = useState(false);

  // Live animated wave canvas + buttery 60fps slanted sweep of AD-1 (zero CSS clipPath quirks)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return undefined;
    }

    let rafId = 0;
    let width = 0;
    let height = 0;
    let t = 0;
    const startedAt = performance.now();
    const sweepDuration = 980;
    let triggeredExit = false;
    let doneTimer = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (now) => {
      const elapsed = now - startedAt;

      // 1. Update AD-1 single continuous slanted fill (0 -> 1, smooth cubic S-curve, zero hesitation)
      const raw = Math.min(1, Math.max(0, (elapsed - 60) / sweepDuration));
      const eased =
        raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;

      if (fillRectRef.current) {
        fillRectRef.current.setAttribute('width', String((eased * 176).toFixed(2)));
      }
      if (sheenRectRef.current) {
        const sx = 12 + eased * 174;
        const sheenAlpha = Math.sin(raw * Math.PI) * 0.78;
        sheenRectRef.current.setAttribute('x', String(sx.toFixed(2)));
        sheenRectRef.current.setAttribute('opacity', String(sheenAlpha.toFixed(3)));
      }

      // Trigger smooth curtain lift after a brief 320ms full-lock beat
      if (!triggeredExit && elapsed >= sweepDuration + 380) {
        triggeredExit = true;
        setExiting(true);
        sfx.playEnterSweep();
        doneTimer = window.setTimeout(() => onComplete(), 620);
      }

      // 2. Render live animated multi-layered luminous aura + data-contour background
      ctx.fillStyle = '#070B12';
      ctx.fillRect(0, 0, width, height);

      const cx1 = width * (0.34 + Math.sin(t * 0.9) * 0.16);
      const cy1 = height * (0.38 + Math.cos(t * 0.75) * 0.14);
      const g1 = ctx.createRadialGradient(cx1, cy1, 0, cx1, cy1, Math.max(width, height) * 0.56);
      g1.addColorStop(0, 'rgba(38, 118, 226, 0.36)');
      g1.addColorStop(0.5, 'rgba(18, 56, 122, 0.16)');
      g1.addColorStop(1, 'rgba(7, 11, 18, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const cx2 = width * (0.68 + Math.cos(t * 0.8) * 0.15);
      const cy2 = height * (0.62 + Math.sin(t * 0.95) * 0.14);
      const g2 = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, Math.max(width, height) * 0.5);
      g2.addColorStop(0, 'rgba(59, 151, 255, 0.28)');
      g2.addColorStop(0.55, 'rgba(20, 44, 88, 0.14)');
      g2.addColorStop(1, 'rgba(7, 11, 18, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      const lines = 18;
      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1);
        const yBase = height * (0.08 + ratio * 0.84);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 24) {
          const y =
            yBase +
            Math.sin(x * 0.0042 + t * 1.45 + i * 0.38) * 38 +
            Math.cos(x * 0.0082 - t * 1.05 + i * 0.22) * 16;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const isAccent = i % 4 === 1;
        ctx.strokeStyle = isAccent
          ? 'rgba(84, 170, 255, 0.34)'
          : `rgba(218, 232, 248, ${0.06 + (i % 3) * 0.025})`;
        ctx.lineWidth = isAccent ? 1.5 : 0.9;
        ctx.stroke();
      }

      t += 0.022;
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
      window.removeEventListener('resize', resize);
    };
  }, [onComplete]);

  return (
    <div
      className={`preloader ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Memuat Owen Elden"
    >
      <canvas ref={canvasRef} className="preloader-canvas" aria-hidden="true" />

      <div className="preloader-emblem" aria-hidden="true">
        <svg
          className="oe-mark"
          viewBox="0 0 210 150"
          width="196"
          height="140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <clipPath id="oe-ad1-fill-clip">
              <rect
                ref={fillRectRef}
                transform="translate(18, 4) skewX(-11)"
                x="16"
                y="10"
                width="0"
                height="130"
              />
            </clipPath>

            <clipPath id="oe-ad1-shape-clip">
              <path
                transform="translate(18, 4) skewX(-11)"
                fillRule="evenodd"
                clipRule="evenodd"
                d={AD1_OUTER}
              />
            </clipPath>
          </defs>

          {/* Subtle translucent AD-1 silhouette underneath */}
          <g transform="translate(18, 4) skewX(-11)">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d={AD1_OUTER}
              fill="rgba(243, 241, 236, 0.14)"
            />
            <path d={AD1_BAR} fill="rgba(59, 151, 255, 0.18)" />
          </g>

          {/* Solid razor-sharp AD-1 filling smoothly along its -11deg slant */}
          <g clipPath="url(#oe-ad1-fill-clip)">
            <g transform="translate(18, 4) skewX(-11)">
              <path fillRule="evenodd" clipRule="evenodd" d={AD1_OUTER} fill="#F3F1EC" />
              <path d={AD1_BAR} fill="#3B97FF" />
            </g>
          </g>

          {/* Subtle glowing leading edge traveling smoothly across the emblem */}
          <g clipPath="url(#oe-ad1-shape-clip)">
            <g transform="translate(18, 4) skewX(-11)">
              <rect
                ref={sheenRectRef}
                x="12"
                y="10"
                width="18"
                height="130"
                fill="rgba(140, 208, 255, 0.85)"
                opacity="0"
              />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
