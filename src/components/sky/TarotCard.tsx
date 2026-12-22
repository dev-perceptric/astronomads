import { useId } from 'react';

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Rays around a point, alternating long and short, as on an engraved sun. */
function rays(cx: number, cy: number, from: number, long: number, short: number, count: number) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const to = i % 2 ? short : long;
    d += `M${r1(cx + Math.sin(a) * from)} ${r1(cy - Math.cos(a) * from)}L${r1(cx + Math.sin(a) * to)} ${r1(cy - Math.cos(a) * to)}`;
  }
  return d;
}

/** Tapered flames around the Sun. */
function flames(cx: number, cy: number, from: number, to: number, count: number) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const w = (Math.PI / count) * 0.62;
    const p = (r: number, t: number) => `${r1(cx + Math.sin(t) * r)} ${r1(cy - Math.cos(t) * r)}`;
    d += `M${p(from, a - w)}Q${p((from + to) / 2, a + w * 0.9)} ${p(to, a)}Q${p((from + to) / 2, a + w * 1.7)} ${p(from, a + w)}Z`;
  }
  return d;
}

const star = (x: number, y: number, s: number) =>
  `M${x} ${y - s}L${r1(x + s * 0.13)} ${r1(y - s * 0.13)}L${x + s} ${y}L${r1(x + s * 0.13)} ${r1(y + s * 0.13)}L${x} ${y + s}L${r1(x - s * 0.13)} ${r1(y + s * 0.13)}L${x - s} ${y}L${r1(x - s * 0.13)} ${r1(y - s * 0.13)}Z`;

const FACES = {
  moon: { numeral: 'XVIII', stars: [[62, 96, 5], [184, 88, 7], [176, 176, 4], [70, 190, 6], [120, 66, 4]] },
  sun: { numeral: 'XIX', stars: [[58, 226, 4], [182, 226, 4]] },
  lovers: { numeral: 'VI', stars: [[120, 74, 9], [64, 100, 4], [176, 100, 4], [82, 258, 4], [158, 258, 4]] },
} as const;

/** Our own line-engraved tarot faces: the Moon, the Sun and the Lovers, in one color on night. */
export default function TarotCard({ face, className }: { face: keyof typeof FACES; className?: string }) {
  const id = useId();
  const f = FACES[face];
  const arch = 'M34 316V134A86 86 0 0 1 206 134V316Z';
  return (
    <svg viewBox="0 0 240 400" className={className} aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <path d={arch} />
        </clipPath>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="1.1">
        <rect x="9" y="9" width="222" height="382" rx="15" opacity="0.75" />
        <rect x="14" y="14" width="212" height="372" rx="11" opacity="0.35" />
        {/* Scrolls in the four corners, stars between them */}
        {['', 'translate(240 0) scale(-1 1)', 'translate(6 394) scale(0.7 -0.7)', 'translate(234 394) scale(-0.7 -0.7)'].map((t) => (
          <g key={t} transform={t}>
            <path d="M20 62C20 38 38 20 62 20M20 50C30 50 37 44 36 36C35 30 27 30 27 36C27 40 32 40 32 37M50 20C50 30 44 37 36 36" />
            <path d="M40 40C48 38 54 42 58 50C50 52 43 48 40 40ZM40 40C38 48 42 54 50 58C52 50 48 43 40 40Z" fill="currentColor" stroke="none" />
            <path d={star(21, 21, 5.5)} fill="currentColor" stroke="none" />
          </g>
        ))}
        <path d={arch} />
        <path d="M28 322V134A92 92 0 0 1 212 134V322Z" opacity="0.4" />
      </g>
      <g clipPath={`url(#${id})`} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round">
        {face === 'moon' && (
          <>
            <path className="tarot-turn" style={{ transformOrigin: '120px 138px' }} d={rays(120, 138, 52, 74, 62, 48)} opacity="0.6" />
            <circle cx="120" cy="138" r="45" opacity="0.5" />
            <path d="M136 97A44 44 0 1 0 136 179A34 34 0 1 1 136 97Z" fill="currentColor" stroke="none" />
            {/* Two towers, and the path between them down to the water */}
            <path d="M46 290V236H50V230H56V236H60V230H66V236H70V290M194 290V236H190V230H184V236H180V230H174V236H170V290" />
            <path d="M56 250V260M184 250V260" strokeWidth="2.4" />
            <path d="M104 316C96 300 138 292 126 276C118 264 122 254 120 244M136 316C132 302 150 292 136 276C126 264 124 254 121 244" opacity="0.8" />
            <path d="M20 290C50 282 74 292 100 288M138 288C166 292 190 282 220 290" />
            <path d="M34 300H86M34 308H92M150 300H206M146 308H206" opacity="0.45" />
          </>
        )}
        {face === 'sun' && (
          <>
            <path d={rays(120, 160, 74, 150, 104, 64)} opacity="0.42" />
            <path className="tarot-turn" style={{ transformOrigin: '120px 160px' }} d={flames(120, 160, 45, 78, 14)} fill="currentColor" stroke="none" />
            <circle cx="120" cy="160" r="40" />
            <circle cx="120" cy="160" r="34" opacity="0.5" />
            <circle cx="120" cy="160" r="5" fill="currentColor" stroke="none" />
            <path d="M20 292C60 262 92 262 126 286C152 270 186 268 220 288V330H20Z" fill="var(--card-ground)" />
            <path d="M34 302C64 280 92 280 118 300M60 308C82 294 96 296 108 310M140 300C164 284 186 284 206 296M158 308C176 298 190 300 204 308" opacity="0.5" />
          </>
        )}
        {face === 'lovers' && (
          <>
            <path d={rays(120, 176, 0, 132, 112, 72)} opacity="0.26" />
            <circle cx="96" cy="176" r="50" fill="var(--card-ground)" />
            <circle cx="144" cy="176" r="50" fill="var(--card-ground)" />
            <circle className="tarot-left" cx="96" cy="176" r="50" />
            <path className="tarot-left" d={rays(96, 176, 44, 50, 47, 36)} opacity="0.6" />
            <path className="tarot-right" d={rays(144, 176, 44, 50, 47, 36)} opacity="0.6" />
            <path d="M120 132A50 50 0 0 1 120 220A50 50 0 0 1 120 132Z" fill="currentColor" stroke="none" />
            <circle cx="76" cy="176" r="9" />
            <circle cx="76" cy="176" r="1.8" fill="currentColor" stroke="none" />
            <path d="M170 166A11 11 0 1 0 170 186A8.5 8.5 0 1 1 170 166Z" fill="currentColor" stroke="none" />
            <path d="M34 300C62 280 92 282 120 296C148 282 178 280 206 300" />
            <path d="M34 308C64 290 94 292 120 304C146 292 176 290 206 308" opacity="0.5" />
          </>
        )}
        <g className="tarot-stars" fill="currentColor" stroke="none">
          {f.stars.map(([x, y, s]) => (
            <path key={`${x}-${y}`} d={star(x, y, s)} />
          ))}
        </g>
      </g>
      <text x="120" y="38" textAnchor="middle" fill="currentColor" fontSize="15" letterSpacing="1.5" style={{ fontFamily: 'var(--roman)' }}>
        {f.numeral}
      </text>
    </svg>
  );
}
