import { useEffect, useRef, useState } from 'react';
import { sfx } from '../utils/sfx';

export default function HeroPoster({ copy, theme }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999, vx: 0, vy: 0, active: false });
  const trailRef = useRef([]);
  const [reticle, setReticle] = useState({ x: -200, y: -200, visible: false });
  const [nearIdx, setNearIdx] = useState(-1);
  const prevNearRef = useRef(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Pre-rendered organic soft radial brush stamp (160x160) for smooth 60fps fluid reveal
    const stampCanvas = document.createElement('canvas');
    stampCanvas.width = 160;
    stampCanvas.height = 160;
    const stampCtx = stampCanvas.getContext('2d');
    if (stampCtx) {
      const grad = stampCtx.createRadialGradient(80, 80, 0, 80, 80, 80);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.58, 'rgba(255, 255, 255, 0.72)');
      grad.addColorStop(0.84, 'rgba(255, 255, 255, 0.22)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      stampCtx.fillStyle = grad;
      stampCtx.fillRect(0, 0, 160, 160);
    }

    // Offscreen 1x reveal mask + cached rich data-blueprint pattern layer
    const revealCanvas = document.createElement('canvas');
    const revealCtx = revealCanvas.getContext('2d');
    const patternCanvas = document.createElement('canvas');
    const patternCtx = patternCanvas.getContext('2d');

    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let t = 0;

    const buildPattern = () => {
      if (!patternCtx || !width || !height) return;
      const isDark = theme === 'dark';
      patternCanvas.width = Math.max(1, Math.floor(width));
      patternCanvas.height = Math.max(1, Math.floor(height));
      patternCtx.clearRect(0, 0, width, height);

      // Rich sculptural wash revealed inside the painted cursor stroke (refined so typography stays crisp)
      const bgGrad = patternCtx.createLinearGradient(0, 0, width, height);
      if (isDark) {
        bgGrad.addColorStop(0, 'rgba(22, 86, 184, 0.32)');
        bgGrad.addColorStop(0.5, 'rgba(42, 122, 224, 0.24)');
        bgGrad.addColorStop(1, 'rgba(14, 58, 134, 0.3)');
      } else {
        bgGrad.addColorStop(0, 'rgba(22, 82, 148, 0.16)');
        bgGrad.addColorStop(0.5, 'rgba(42, 112, 196, 0.12)');
        bgGrad.addColorStop(1, 'rgba(11, 46, 92, 0.18)');
      }
      patternCtx.fillStyle = bgGrad;
      patternCtx.fillRect(0, 0, width, height);

      // Precision coordinate telemetry grid inside the revealed zone
      const cell = 40;
      patternCtx.strokeStyle = isDark
        ? 'rgba(140, 202, 255, 0.36)'
        : 'rgba(16, 62, 118, 0.3)';
      patternCtx.lineWidth = 1;
      patternCtx.beginPath();
      for (let gx = 0; gx <= width; gx += cell) {
        patternCtx.moveTo(gx, 0);
        patternCtx.lineTo(gx, height);
      }
      for (let gy = 0; gy <= height; gy += cell) {
        patternCtx.moveTo(0, gy);
        patternCtx.lineTo(width, gy);
      }
      patternCtx.stroke();

      // Diagonal architectural data ticks & intersection anchors
      patternCtx.fillStyle = isDark
        ? 'rgba(215, 238, 255, 0.68)'
        : 'rgba(11, 34, 68, 0.62)';
      for (let gx = cell; gx < width; gx += cell * 2) {
        for (let gy = cell; gy < height; gy += cell * 2) {
          patternCtx.fillRect(gx - 2, gy - 2, 4, 4);
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = section.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      revealCanvas.width = Math.max(1, Math.floor(width));
      revealCanvas.height = Math.max(1, Math.floor(height));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildPattern();
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const p = pointerRef.current;
      const isDark = theme === 'dark';
      const now = performance.now();

      // Fluid painterly trail lifetime (1.15s organic fade)
      const trail = trailRef.current;
      while (trail.length > 0 && now - trail[0].born > 1150) {
        trail.shift();
      }

      // Layer 1: Calm flowing magnetic data-contour field
      const ribbonCount = 20;
      for (let i = 0; i < ribbonCount; i++) {
        const ratio = i / (ribbonCount - 1);
        const yBase = height * (0.12 + ratio * 0.76);
        ctx.beginPath();

        for (let x = 0; x <= width; x += 28) {
          let y =
            yBase +
            Math.sin(x * 0.0038 + t * 0.85 + i * 0.34) * 30 +
            Math.cos(x * 0.0072 - t * 0.52 + i * 0.19) * 12;

          if (p.active) {
            const dx = x - p.x;
            const dy = y - p.y;
            const dist = Math.hypot(dx, dy);
            const radius = 250;
            if (dist < radius) {
              const force = (1 - dist / radius) ** 2;
              y += (dy >= 0 ? 1 : -1) * force * 58 + p.vy * force * 1.45;
            }
          }

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const isAccent = i === 5 || i === 10 || i === 15;
        if (isDark) {
          ctx.strokeStyle = isAccent
            ? 'rgba(59, 151, 255, 0.36)'
            : `rgba(220, 232, 245, ${0.05 + (i % 3) * 0.02})`;
        } else {
          ctx.strokeStyle = isAccent
            ? 'rgba(22, 82, 148, 0.3)'
            : `rgba(12, 25, 42, ${0.055 + (i % 3) * 0.02})`;
        }
        ctx.lineWidth = isAccent ? 1.5 : 0.85;
        ctx.stroke();
      }

      // Layer 2: Fluid cursor brush-reveal trail + live cursor spotlight
      if (revealCtx && (trail.length > 0 || p.active) && !reduced) {
        revealCtx.globalCompositeOperation = 'source-over';
        revealCtx.clearRect(0, 0, width, height);

        // Smooth connected fluid brush strokes along trail
        for (let i = 0; i < trail.length; i++) {
          const pt = trail[i];
          const life = Math.max(0, 1 - (now - pt.born) / 1150);
          const radius = (98 + pt.speed * 1.55) * (0.48 + life * 0.52);
          revealCtx.globalAlpha = life * 0.96;
          revealCtx.drawImage(stampCanvas, pt.x - radius, pt.y - radius, radius * 2, radius * 2);
        }

        // Persistent gentle spotlight right under active resting cursor
        if (p.active) {
          const r = 128;
          revealCtx.globalAlpha = 0.85;
          revealCtx.drawImage(stampCanvas, p.x - r, p.y - r, r * 2, r * 2);
        }

        revealCtx.globalAlpha = 1;
        revealCtx.globalCompositeOperation = 'source-in';
        revealCtx.drawImage(patternCanvas, 0, 0);

        // Luminous contour filaments revealed only inside the painted brush path (source-atop preserves mask)
        revealCtx.globalCompositeOperation = 'source-atop';
        for (let i = 0; i < 9; i++) {
          const yBase = height * (0.14 + (i / 8) * 0.72);
          revealCtx.beginPath();
          for (let x = 0; x <= width; x += 28) {
            const y =
              yBase +
              Math.sin(x * 0.0052 + t * 1.2 + i * 0.5) * 26 +
              Math.cos(x * 0.01 - t * 0.75 + i * 0.3) * 10;
            if (x === 0) revealCtx.moveTo(x, y);
            else revealCtx.lineTo(x, y);
          }
          revealCtx.strokeStyle = isDark
            ? 'rgba(170, 222, 255, 0.95)'
            : 'rgba(12, 56, 110, 0.92)';
          revealCtx.lineWidth = 1.9;
          revealCtx.stroke();
        }
        revealCtx.globalCompositeOperation = 'source-over';

        ctx.drawImage(revealCanvas, 0, 0, width, height);
      }

      // Layer 3: Precision cursor focus ring & coordinate ticks
      if (p.active) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 76, 0, Math.PI * 2);
        ctx.strokeStyle = isDark ? 'rgba(130, 198, 255, 0.3)' : 'rgba(22, 82, 148, 0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(p.x - 102, p.y);
        ctx.lineTo(p.x - 68, p.y);
        ctx.moveTo(p.x + 68, p.y);
        ctx.lineTo(p.x + 102, p.y);
        ctx.moveTo(p.x, p.y - 102);
        ctx.lineTo(p.x, p.y - 68);
        ctx.moveTo(p.x, p.y + 68);
        ctx.lineTo(p.x, p.y + 102);
        ctx.strokeStyle = isDark ? 'rgba(160, 215, 255, 0.42)' : 'rgba(22, 82, 148, 0.36)';
        ctx.stroke();
      }

      p.vx *= 0.88;
      p.vy *= 0.88;

      if (!reduced) {
        t += 0.012;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  const handleMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const prev = pointerRef.current;
    const vx = x - (prev.active ? prev.x : x);
    const vy = y - (prev.active ? prev.y : y);
    const speed = Math.min(48, Math.hypot(vx, vy));

    pointerRef.current = { x, y, vx, vy, active: true };
    setReticle({ x, y, visible: true });

    const trail = trailRef.current;
    const last = trail[trail.length - 1];
    if (!last || Math.hypot(x - last.x, y - last.y) > 10) {
      trail.push({ x, y, speed, born: performance.now() });
      if (trail.length > 28) trail.shift();
      if (speed > 14) sfx.playBrush(speed);
    }

    let found = -1;
    copy.hero.pulses.forEach((pulse, idx) => {
      const px = pulse.x * rect.width;
      const py = pulse.y * rect.height;
      if (Math.hypot(x - px, y - py) < 175) {
        found = idx;
      }
    });
    if (found !== prevNearRef.current) {
      prevNearRef.current = found;
      setNearIdx(found);
      if (found !== -1) sfx.playNode(found + 1);
    }
  };

  const handleLeave = () => {
    pointerRef.current.active = false;
    setReticle((r) => ({ ...r, visible: false }));
    setNearIdx(-1);
    prevNearRef.current = -1;
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="hero-poster"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

      <div
        className={`hero-reticle ${reticle.visible ? 'is-visible' : ''}`}
        style={{ transform: `translate3d(${reticle.x}px, ${reticle.y}px, 0)` }}
        aria-hidden="true"
      />

      <div className="hero-pulses" aria-hidden="true">
        {copy.hero.pulses.map((pulse, idx) => (
          <div
            key={pulse.label}
            className={`hero-pulse-node ${nearIdx === idx ? 'is-lit' : ''}`}
            style={{ left: `${pulse.x * 100}%`, top: `${pulse.y * 100}%` }}
          >
            <span className="pulse-cross">+</span>
            <span className="pulse-text">{pulse.label}</span>
          </div>
        ))}
      </div>

      <div className="hero-poster-center">
        <div className="hero-italic-badge">{copy.hero.italicTag}</div>
        <h1 className="hero-monumental">
          <span className="monument-top">OWEN</span>
          <span className="monument-bottom">ELDEN</span>
        </h1>
        <p className="hero-canvas-hint">{copy.hero.canvasHint}</p>
      </div>

      <div className="hero-footer-bar">
        <span className="hero-corner">{copy.hero.bottomLeft}</span>
        <a
          href="#work"
          className="hero-scroll-cta"
          onMouseEnter={() => sfx.playHover()}
          onClick={() => sfx.playClick()}
        >
          {copy.hero.scrollHint}
        </a>
        <span className="hero-corner hero-corner-right">{copy.hero.bottomRight}</span>
      </div>
    </section>
  );
}
