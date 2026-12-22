import { SIGNS } from '@/lib/astro/constants';
import type { SignKey } from '@/components/Glyph';
import { figure } from '@/lib/zodiac/figure';

const C = 700;
const OUT = 690;
const IN = 520;

const at = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [Math.round((C + r * Math.sin(a)) * 10) / 10, Math.round((C - r * Math.cos(a)) * 10) / 10];
};

/** The zodiac as an astrolabe ring: the twelve real constellations between two graduated circles. */
export default function ZodiacRing({ className }: { className?: string }) {
  const ticks: string[] = [];
  for (let d = 0; d < 360; d += 2) {
    const [x1, y1] = at(d, OUT);
    const [x2, y2] = at(d, OUT - (d % 30 === 0 ? 24 : d % 10 === 0 ? 14 : 7));
    ticks.push(`M${x1} ${y1}L${x2} ${y2}`);
  }
  return (
    <svg viewBox="0 0 1400 1400" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <circle cx={C} cy={C} r={OUT} strokeWidth="1.2" opacity="0.6" />
        <circle cx={C} cy={C} r={IN} strokeWidth="1" opacity="0.4" />
        <circle cx={C} cy={C} r={IN - 9} strokeWidth="1.6" opacity="0.5" strokeDasharray="0.1 9" strokeLinecap="round" />
        <path d={ticks.join('')} strokeWidth="1" opacity="0.5" />
      </g>
      {SIGNS.map((sg, i) => {
        const f = figure(sg.key as SignKey, 122, 1.25);
        const mid = i * 30 + 15;
        const [x, y] = at(mid, (IN + OUT) / 2 - 6);
        const [ax, ay] = at(i * 30, IN);
        const [bx, by] = at(i * 30, OUT - 24);
        return (
          <g key={sg.key}>
            <path d={`M${ax} ${ay}L${bx} ${by}`} stroke="currentColor" opacity="0.22" />
            <g transform={`translate(${x} ${y}) rotate(${mid})`}>
              {f.lines.map((l, n) => (
                <polyline key={n} points={l.map((p) => p.join(',')).join(' ')} fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
              ))}
              {f.stars.map((s, n) => (
                <circle key={n} cx={s.x} cy={s.y} r={s.r} fill="currentColor" />
              ))}
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/** One sign's constellation on its own, for tiles and lists. */
export function SignFigure({ sign, className }: { sign: SignKey; className?: string }) {
  const f = figure(sign, 84, 1.15);
  return (
    <svg viewBox="-54 -54 108 108" className={className} aria-hidden="true">
      {f.lines.map((l, n) => (
        <polyline key={n} className="fig-line" pathLength={1} strokeDasharray="1" points={l.map((p) => p.join(',')).join(' ')} fill="none" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
      ))}
      {f.stars.map((s, n) => (
        <circle key={n} className="fig-star" cx={s.x} cy={s.y} r={s.r} fill="currentColor" />
      ))}
    </svg>
  );
}
