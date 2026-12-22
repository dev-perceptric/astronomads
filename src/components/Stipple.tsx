'use client';

import { useEffect, useRef } from 'react';

type Kind = 'planet' | 'field' | 'bust-ring';
type Tone = 'void' | 'marble' | 'astral';

const COLORS: Record<Tone, string> = { void: '255,255,255', marble: '0,0,0', astral: '106,98,247' };

/**
 * Stippled point-cloud art drawn on canvas. A planet is a lit sphere of dots that turns slowly;
 * a field is a night sky: many faint stars and a few bright ones, gathered along a band like the
 * Milky Way, twinkling and drifting. Drawing pauses off screen. Still under reduced motion.
 */
export default function Stipple({ kind, tone = 'void', className }: { kind: Kind; tone?: Tone; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rgb = COLORS[tone];
    let raf = 0;
    let visible = true;
    let w = 0;
    let h = 0;

    // Deterministic random, so every visit draws the same picture.
    let seed = kind === 'planet' ? 7 : kind === 'field' ? 11 : 19;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

    // Sphere points, kept where light falls more often, so density follows form.
    const sphere: [number, number, number][] = [];
    const ring: [number, number][] = [];
    for (let i = 0; i < 5200; i++) {
      const u = rand() * 2 - 1;
      const t = rand() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      const p: [number, number, number] = [r * Math.cos(t), u, r * Math.sin(t)];
      const light = Math.max(0, -0.55 * p[0] - 0.45 * p[1] + 0.7 * p[2]);
      if (rand() < 0.12 + 0.88 * light ** 1.4) sphere.push(p);
    }
    for (let i = 0; i < 900; i++) {
      const a = rand() * Math.PI * 2;
      const d = 1.35 + rand() * 0.45 + (rand() < 0.5 ? 0 : rand() * 0.15);
      ring.push([a, d]);
    }
    // Each star: x, y, size, brightness, twinkle phase, twinkle speed, and whether it is tinted.
    type Star = { x: number; y: number; r: number; a: number; p: number; v: number; tint: boolean };
    const field: Star[] = [];
    if (kind === 'field') {
      for (let i = 0; i < 950; i++) {
        const x = rand();
        // Two thirds of the stars gather around a slanted band; the rest are scattered.
        const spread = (rand() + rand() + rand()) / 3 - 0.5;
        const y = i % 3 ? 0.82 - 0.62 * x + spread * 0.75 : rand();
        const m = rand() ** 7; // most stars are faint
        field.push({ x, y: ((y % 1) + 1) % 1, r: 0.45 + 1.35 * m + rand() * 0.3, a: 0.28 + 0.35 * rand() + 0.4 * m, p: rand() * 6.3, v: 0.4 + rand() * 1.1, tint: rand() < 0.3 });
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `rgba(${rgb},0.95)`;
      if (kind === 'field') {
        const t = still ? 0 : time / 1000;
        const base = tone === 'marble' ? rgb : '244,240,255';
        // Smaller skies show fewer stars, so words over them stay easy to read.
        const count = Math.min(field.length, Math.round((w * h) / 850));
        for (const s of field.slice(0, count)) {
          const x = ((s.x + t * 0.0006) % 1) * w;
          const y = s.y * h;
          const a = s.a * (still ? 1 : 0.78 + 0.22 * Math.sin(s.p + t * s.v));
          ctx.fillStyle = `rgba(${s.tint ? (tone === 'marble' ? rgb : '170,168,255') : base},${a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(x, y, s.r, 0, Math.PI * 2);
          ctx.fill();
          if (s.r > 1.68) {
            // The brightest stars carry a fine four-point glint.
            const g = s.r * 4.5;
            ctx.fillRect(x - g, y - 0.25, g * 2, 0.5);
            ctx.fillRect(x - 0.25, y - g, 0.5, g * 2);
          }
        }
      } else {
        const R = Math.min(w, h) * (kind === 'bust-ring' ? 0.27 : 0.4);
        const cx = w / 2;
        const cy = h / 2;
        const spin = still ? 0.6 : (time / 1000) * 0.1;
        const cos = Math.cos(spin);
        const sin = Math.sin(spin);
        for (const [x, y, z] of sphere) {
          const xr = x * cos + z * sin;
          const zr = -x * sin + z * cos;
          if (zr < -0.05) continue;
          const size = 0.7 + 1.1 * zr;
          ctx.beginPath();
          ctx.arc(cx + xr * R, cy + y * R, size, 0, Math.PI * 2);
          ctx.fill();
        }
        if (kind === 'bust-ring') {
          // A tilted orbit ring of dots around the planet.
          for (const [a, d] of ring) {
            const ang = a + (still ? 0 : (time / 1000) * 0.05);
            const rx = Math.cos(ang) * d * R;
            const ry = Math.sin(ang) * d * R * 0.28;
            const tilt = -0.32;
            const px = cx + rx * Math.cos(tilt) - ry * Math.sin(tilt);
            const py = cy + rx * Math.sin(tilt) + ry * Math.cos(tilt);
            const behind = Math.sin(ang) < 0 && Math.hypot(px - cx, py - cy) < R;
            if (behind) continue;
            ctx.beginPath();
            ctx.arc(px, py, 1.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      raf = !still && visible ? requestAnimationFrame(draw) : 0;
    };

    resize();
    draw(0);
    const ro = new ResizeObserver(() => {
      resize();
      if (still) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !still && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [kind, tone]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
