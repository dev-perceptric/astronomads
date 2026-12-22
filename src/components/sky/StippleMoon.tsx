'use client';

import { useEffect, useRef } from 'react';

/** The lunar seas: longitude, latitude (east and north positive), radii in degrees, and how dark each is. */
const SEAS: [number, number, number, number, number][] = [
  [-16, 33, 20, 15, 0.62], // Imbrium
  [-57, 18, 17, 30, 0.52], // Procellarum
  [-40, -2, 18, 13, 0.42],
  [17, 28, 12, 10, 0.62], // Serenitatis
  [31, 8, 14, 11, 0.66], // Tranquillitatis
  [59, 17, 9, 7, 0.66], // Crisium
  [51, -8, 10, 13, 0.52], // Fecunditatis
  [35, -15, 7, 7, 0.52], // Nectaris
  [-39, -24, 8, 8, 0.6], // Humorum
  [-17, -21, 14, 11, 0.5], // Nubium
  [4, 56, 34, 4.5, 0.4], // Frigoris
  [3, 13, 6, 5, 0.42], // Vaporum
];
/** Bright young craters with rays: longitude, latitude, reach in degrees. */
const RAYS: [number, number, number][] = [
  [-11, -43, 52], // Tycho
  [-20, 10, 17], // Copernicus
  [-38, 8, 11], // Kepler
  [-47, 24, 8], // Aristarchus
];

/**
 * The Moon in stippled dots, like an old engraving: the real seas and ray craters, lit at the given
 * phase angle (0 new, 90 first quarter, 180 full, 270 last quarter), seen from the north. Drawn once.
 */
export default function StippleMoon({ angle, className }: { angle: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const D = Math.PI / 180;

    const paint = () => {
      const size = canvas.clientWidth;
      if (!size) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const R = size / 2 - 2;
      let seed = 41;
      const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
      // Where the sunlight comes from: from the right while waxing, from the left while waning.
      const sx = Math.sin(angle * D);
      const sz = -Math.cos(angle * D);
      const n = Math.min(90000, Math.round(R * R * 3.4));
      for (let i = 0; i < n; i++) {
        const x = rand() * 2 - 1;
        const y = rand() * 2 - 1;
        const rr = x * x + y * y;
        if (rr > 1) continue;
        const z = Math.sqrt(1 - rr);
        const lat = Math.asin(y) / D;
        const lon = Math.atan2(x, z) / D;
        let albedo = 0.92;
        for (const [a, b, ra, rb, dark] of SEAS) {
          // Wavy shores, so the seas never read as ovals.
          const wave = 1 + 0.16 * Math.sin(lon * 0.33 + a) + 0.13 * Math.sin(lat * 0.41 + b) + 0.07 * Math.sin((lon + lat) * 0.9);
          const q = Math.hypot((lon - a) / ra, (lat - b) / rb) / wave;
          if (q < 1.12) albedo = Math.min(albedo, 0.92 - dark * Math.min(1, (1.12 - q) * 2.4));
        }
        for (const [a, b, reach] of RAYS) {
          const dx = (lon - a) * Math.cos(lat * D);
          const dy = lat - b;
          const q = Math.hypot(dx, dy) / reach;
          if (q < 1) albedo += (1 - q) ** 2 * 0.3 * (0.5 + 0.5 * Math.cos(Math.atan2(dy, dx) * 11 + a) ** 3) + (q < 0.07 ? 0.3 : 0);
        }
        const lit = Math.max(0, Math.min(1, (x * sx + z * sz) * 2.6 + 0.06));
        const earthshine = 0.05;
        const light = Math.min(1, albedo) * (earthshine + (1 - earthshine) * lit) * (0.72 + 0.28 * z);
        if (rand() > light ** 1.15) continue;
        ctx.fillStyle = `rgba(246,239,222,${(0.45 + 0.55 * light).toFixed(2)})`;
        const s = 0.6 + 0.6 * light;
        ctx.fillRect(size / 2 + x * R, size / 2 - y * R, s, s);
      }
    };

    paint();
    let last = canvas.clientWidth;
    const ro = new ResizeObserver(() => {
      if (Math.abs(canvas.clientWidth - last) < 2) return;
      last = canvas.clientWidth;
      paint();
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [angle]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
