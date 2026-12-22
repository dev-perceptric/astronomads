import type { ReactNode } from 'react';
import { GlyphAt, type GlyphName } from '@/components/Glyph';
import { ELEMENT_COLORS } from '@/lib/astro/constants';
import { aspMeta, aspPoint, pointOf, type Cover as Art } from '@/lib/blog';
import { figure } from '@/lib/zodiac/figure';
import { SIGN_FACTS } from '@/lib/zodiac/signs';
import s from './cover.module.css';

/*
 * An article's cover: a small engraving on a night sky, drawn from what the article is about. A sign shows
 * its real constellation, an aspect shows its true angle, a house shows its slice of the chart.
 */
const W = 360;
const H = 240;
const X = W / 2;
const Y = H / 2;
const r1 = (n: number) => Math.round(n * 10) / 10;
/** Degrees counter-clockwise from the left, the way a chart is read */
const at = (deg: number, r: number, x = X, y = Y): [number, number] => [r1(x - r * Math.cos((deg * Math.PI) / 180)), r1(y + r * Math.sin((deg * Math.PI) / 180))];
const colorOf = (k: string) => ELEMENT_COLORS[SIGN_FACTS.find((f) => f.key === k)!.element];

function Sky({ seed }: { seed: string }) {
  let n = [...seed].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483647, 7) || 7;
  const rand = () => (n = (n * 16807) % 2147483647) / 2147483647;
  return (
    <g fill="#fff">
      {Array.from({ length: 46 }, (_, i) => (
        <circle key={i} cx={r1(rand() * W)} cy={r1(rand() * H)} r={r1(0.4 + rand() ** 4 * 1.5)} opacity={r1(0.2 + rand() * 0.6)} />
      ))}
    </g>
  );
}

function Ring({ r, x = X, y = Y, step = 10 }: { r: number; x?: number; y?: number; step?: number }) {
  const ticks = Array.from({ length: 360 / step }, (_, i) => {
    const [a, b] = at(i * step, r, x, y);
    const [c, d] = at(i * step, r - (i % 3 ? 4 : 8), x, y);
    return `M${a} ${b}L${c} ${d}`;
  }).join('');
  return (
    <g className={s.ring} fill="none" stroke="var(--gilt)">
      <circle cx={x} cy={y} r={r} strokeWidth="1.3" />
      <circle cx={x} cy={y} r={r - 12} strokeWidth="0.8" opacity="0.6" />
      <path d={ticks} strokeWidth="0.9" opacity="0.75" />
    </g>
  );
}

function Stars({ sign, size }: { sign: Parameters<typeof figure>[0]; size: number }) {
  const f = figure(sign, size, size / 90);
  return (
    <g transform={`translate(${X} ${Y})`}>
      {f.lines.map((l, i) => (
        <polyline key={i} points={l.map((p) => p.map(r1).join(',')).join(' ')} fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
      ))}
      {f.stars.map((p, i) => (
        <circle key={i} cx={r1(p.x)} cy={r1(p.y)} r={r1(p.r)} fill="currentColor" />
      ))}
    </g>
  );
}

const wedge = (from: number, to: number, r: number) => {
  const [a, b] = at(from, r);
  const [c, d] = at(to, r);
  return `M${X} ${Y}L${a} ${b}A${r} ${r} 0 0 0 ${c} ${d}Z`;
};

function draw(c: Art): ReactNode {
  if (c.kind === 'guide') {
    const R = 92;
    const cusps = c.art === 'houses' ? [0, 24, 52, 90, 128, 158, 180, 204, 232, 270, 308, 338] : [0, 90, 180, 270];
    return (
      <>
        <path d={c.art === 'houses' ? wedge(24, 52, R - 12) : `M${X - R + 12} ${Y}A${R - 12} ${R - 12} 0 0 1 ${X + R - 12} ${Y}Z`} fill="var(--astral)" opacity="0.5" />
        <Ring r={R} />
        <path d={cusps.map((d) => { const [a, b] = at(d, R - 12); const [e, f] = at(d, c.art === 'houses' ? 26 : 0); return `M${a} ${b}L${e} ${f}`; }).join('')} stroke="var(--moon)" strokeWidth="1.1" opacity="0.8" />
        {c.art === 'houses' && <circle cx={X} cy={Y} r="26" fill="none" stroke="var(--gilt)" strokeWidth="1" />}
        {(['sun', 'moon', 'venus', 'saturn'] as GlyphName[]).map((g, i) => {
          const [x, y] = at([68, 218, 256, 320][i], 54);
          return <GlyphAt key={g} name={g} x={x} y={y} size={21} color="var(--moon)" weight={1.5} />;
        })}
      </>
    );
  }
  if (c.kind === 'sign')
    return (
      <>
        <Ring r={104} />
        <g style={{ color: 'var(--moon)' }}>
          <Stars sign={c.sign} size={142} />
        </g>
        <circle cx={X + 76} cy={Y + 72} r="23" fill="#0d1024" stroke="var(--gilt)" />
        <GlyphAt name={c.sign} x={X + 76} y={Y + 72} size={25} color={colorOf(c.sign)} weight={1.7} />
      </>
    );
  if (c.kind === 'pair') {
    const D = 42;
    return (
      <>
        <path d={`M${X} ${Y - Math.sqrt(76 * 76 - D * D)}A76 76 0 0 1 ${X} ${Y + Math.sqrt(76 * 76 - D * D)}A76 76 0 0 1 ${X} ${Y - Math.sqrt(76 * 76 - D * D)}Z`} fill="var(--astral)" opacity="0.32" />
        <Ring r={76} x={X - D} />
        <Ring r={76} x={X + D} />
        <GlyphAt name={c.a} x={X - D - 24} y={Y} size={42} color={colorOf(c.a)} weight={1.9} />
        <GlyphAt name={c.b} x={X + D + 24} y={Y} size={42} color={colorOf(c.b)} weight={1.9} />
      </>
    );
  }
  if (c.kind === 'in-sign')
    return (
      <>
        <g style={{ color: 'var(--moon)', opacity: 0.55 }}>
          <Stars sign={c.sign} size={206} />
        </g>
        <circle cx={X} cy={Y} r="56" fill="#0d1024" opacity="0.88" />
        <Ring r={58} step={12} />
        <GlyphAt name={c.point} x={X} y={Y} size={46} color={pointOf(c.point).color} weight={2} />
        <circle cx={X + 50} cy={Y + 44} r="21" fill="#0d1024" stroke="var(--gilt)" />
        <GlyphAt name={c.sign} x={X + 50} y={Y + 44} size={22} color={colorOf(c.sign)} weight={1.6} />
      </>
    );
  if (c.kind === 'in-house') {
    const from = (c.house - 1) * 30;
    const [x, y] = at(from + 15, 60);
    return (
      <>
        <path d={wedge(from, from + 30, 88)} fill="var(--astral)" opacity="0.55" />
        <Ring r={100} />
        <path d={Array.from({ length: 12 }, (_, i) => { const [a, b] = at(i * 30, 88); const [e, f] = at(i * 30, 22); return `M${a} ${b}L${e} ${f}`; }).join('')} stroke="var(--moon)" strokeWidth="0.9" opacity="0.45" />
        <circle cx={X} cy={Y} r="22" fill="none" stroke="var(--gilt)" />
        <circle cx={x} cy={y} r="19" fill="#0d1024" stroke="var(--gilt)" />
        <GlyphAt name={c.point} x={x} y={y} size={21} color={pointOf(c.point).color} weight={1.7} />
      </>
    );
  }
  const m = aspMeta(c.aspect);
  const R = 84;
  // A conjunction sits side by side; every other aspect opens to its true angle around the middle.
  const half = Math.max(m.angle, 28) / 2;
  const [ax, ay] = at(270 + half, R);
  const [bx, by] = at(270 - half, R);
  return (
    <>
      <Ring r={R + 20} />
      {c.two && <circle cx={X} cy={Y} r={R - 24} fill="none" stroke="var(--gilt)" strokeDasharray="1.5 5" />}
      <path d={`M${X} ${Y}L${ax} ${ay}M${X} ${Y}L${bx} ${by}`} stroke="var(--moon)" strokeWidth="0.9" opacity="0.5" />
      {m.angle > 0 && <path d={`M${ax} ${ay}L${bx} ${by}`} stroke={m.color} strokeWidth="2.2" />}
      <circle cx={X} cy={Y} r="3" fill="var(--gilt)" />
      {[[ax, ay, c.a], [bx, by, c.b]].map(([x, y, k], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="19" fill="#0d1024" stroke="var(--gilt)" />
          <GlyphAt name={k as GlyphName} x={x as number} y={y as number} size={21} color={aspPoint(k as typeof c.a).color} weight={1.7} />
        </g>
      ))}
    </>
  );
}

export default function Cover({ art, seed, className = '' }: { art: Art; seed: string; className?: string }) {
  return (
    <span className={`${s.cover} ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
        <Sky seed={seed} />
        {draw(art)}
      </svg>
    </span>
  );
}
