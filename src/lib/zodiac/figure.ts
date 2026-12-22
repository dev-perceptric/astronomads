import stars from '@/data/zodiac-stars.json';
import type { SignKey } from '@/components/Glyph';

type Data = { center: number; lines: [number, number][][]; stars: [number, number, number, string][] };

export type Figure = { lines: [number, number][][]; stars: { x: number; y: number; r: number }[] };

/**
 * A sign's real constellation as a small line figure, centered on 0,0 with its longest side `size` long.
 * East is on the left, as on any sky chart. Dots are sized by the star's real brightness. Star data:
 * d3-celestial (BSD-3-Clause), from the Hipparcos catalogue.
 */
export function figure(sign: SignKey, size: number, dot = 1): Figure {
  const d = (stars as unknown as Record<string, Data>)[sign];
  const fig = d.lines.flat();
  const ras = fig.map((p) => p[0]);
  const decs = fig.map((p) => p[1]);
  const ra0 = (Math.min(...ras) + Math.max(...ras)) / 2;
  const dec0 = (Math.min(...decs) + Math.max(...decs)) / 2;
  const k = Math.cos((dec0 * Math.PI) / 180);
  const scale = size / Math.max((Math.max(...ras) - Math.min(...ras)) * k, Math.max(...decs) - Math.min(...decs));
  const r1 = (n: number) => Math.round(n * 10) / 10;
  const P = ([ra, dec]: [number, number]): [number, number] => [r1(-(ra - ra0) * k * scale), r1(-(dec - dec0) * scale)];
  const magnitude = ([ra, dec]: [number, number]) => d.stars.find((s) => Math.abs(s[0] - ra) < 0.05 && Math.abs(s[1] - dec) < 0.05)?.[2] ?? 4.5;
  const seen = new Set<string>();
  const out: Figure['stars'] = [];
  for (const p of fig) {
    const [x, y] = P(p);
    if (seen.has(`${x},${y}`)) continue;
    seen.add(`${x},${y}`);
    out.push({ x, y, r: r1(Math.max(0.9, 3.1 - 0.45 * magnitude(p)) * dot) });
  }
  return { lines: d.lines.map((l) => l.map(P)), stars: out };
}
