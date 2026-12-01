import type { ReactNode } from 'react';
import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { SIGNS, type BodyKey, type Element } from '@/lib/astro/constants';
import { pointColor } from '@/lib/astro/points';
import v from './scenes.module.css';

/*
 * Drawn scenes for placement pages: plain SVG and CSS, no photos and no generated images. Each scene
 * pairs a subject for the section (two hearts for love, rising bars for career, coins for money, ripples
 * for feelings, a comet path for actions, steps for growth) with the sign's element along the bottom
 * (waves, flames, hills, wind). "At its best" scenes sit on a light card tinted with the element color;
 * "under strain" scenes turn to night with clouds and rain. Motion stops under prefers-reduced-motion.
 */

export type SceneKind = 'love' | 'career' | 'money' | 'feelings' | 'actions' | 'growth';
type Theme = { body: BodyKey; sign: SignKey; element: Element; color: string };

/** Same stars on server and browser: a small seeded random. */
function seeded(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const W = 640;
const H = 220;

function Stars({ seed, n = 34 }: { seed: string; n?: number }) {
  const r = seeded(seed);
  return (
    <g className={v.stars}>
      {Array.from({ length: n }, (_, i) => {
        const x = Math.round(r() * W);
        const y = Math.round(r() * 120);
        const s = 0.6 + r() * 1.6;
        return <circle key={i} cx={x} cy={y} r={s.toFixed(1)} style={{ animationDelay: `${(r() * 4).toFixed(2)}s` }} />;
      })}
    </g>
  );
}

/** The element along the bottom of every scene. */
function ElementBand({ element }: { element: Element }) {
  if (element === 'water')
    return (
      <g className={v.waves}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M-80 ${178 + i * 14} ${Array.from({ length: 12 }, (_, k) => `q 30 ${i % 2 ? 9 : -9} 60 0`).join(' ')}`} style={{ animationDuration: `${7 + i * 2}s`, opacity: 0.85 - i * 0.2 }} />
        ))}
      </g>
    );
  if (element === 'fire')
    return (
      <g className={v.flames}>
        {Array.from({ length: 11 }, (_, i) => {
          const x = 30 + i * 58;
          const h = 26 + ((i * 37) % 22);
          return <path key={i} d={`M${x} 214 q -14 -${h * 0.5} 0 -${h} q 14 ${h * 0.5} 0 ${h} z`} style={{ animationDelay: `${(i % 5) * 0.23}s` }} />;
        })}
      </g>
    );
  if (element === 'earth')
    return (
      <g className={v.hills}>
        <path d="M0 220 Q 120 160 250 196 T 470 182 T 640 190 V 220 Z" />
        <path d="M0 220 Q 160 186 330 206 T 640 200 V 220 Z" className={v.hillFront} />
        {[90, 300, 520].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i === 1 ? 200 : 190})`}>
            <g className={v.sprout} style={{ animationDelay: `${i * 0.4}s` }}>
              <path d="M0 0 v -16" />
              <path d="M0 -10 q -10 -4 -12 -12 q 10 0 12 12" />
              <path d="M0 -14 q 10 -4 12 -12 q -10 0 -12 12" />
            </g>
          </g>
        ))}
      </g>
    );
  return (
    <g className={v.wind}>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${-40 + i * 90} ${170 + i * 11} c 60 -14 120 14 180 0 s 90 -16 120 -4`} style={{ animationDelay: `${i * 0.6}s` }} />
      ))}
    </g>
  );
}

function Subject({ kind, theme }: { kind: SceneKind; theme: Theme }) {
  const cx = W / 2;
  const pc = pointColor(theme.body);
  switch (kind) {
    case 'love':
      return (
        <g>
          <g className={v.pulse}>
            <path transform={`translate(${cx - 28} 92)`} d="M0 14 C0 -6 -30 -6 -30 14 C-30 32 0 48 0 58 C0 48 30 32 30 14 C30 -6 0 -6 0 14 Z" className={v.heartA} style={{ fill: theme.color }} />
            <path transform={`translate(${cx + 28} 92)`} d="M0 14 C0 -6 -30 -6 -30 14 C-30 32 0 48 0 58 C0 48 30 32 30 14 C30 -6 0 -6 0 14 Z" className={v.heartB} style={{ stroke: pc }} />
          </g>
          {[-150, -90, 110, 170].map((dx, i) => (
            <g key={dx} transform={`translate(${cx + dx} 150) scale(0.32)`}>
              <path className={v.float} style={{ animationDelay: `${i * 0.9}s`, fill: i % 2 ? pc : theme.color }} d="M0 14 C0 -6 -30 -6 -30 14 C-30 32 0 48 0 58 C0 48 30 32 30 14 C30 -6 0 -6 0 14 Z" />
            </g>
          ))}
        </g>
      );
    case 'career':
      return (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} className={v.bar} x={cx - 90 + i * 48} y={150 - (i + 1) * 24} width="32" height={(i + 1) * 24} rx="4" style={{ animationDelay: `${i * 0.15}s`, fill: i === 3 ? theme.color : undefined }} />
          ))}
          <g transform={`translate(${cx + 70} 34)`}>
            <path className={v.twinkle} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" style={{ fill: pc }} />
          </g>
          <path d={`M${cx - 110} 150 H ${cx + 110}`} className={v.line} />
        </g>
      );
    case 'money':
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${cx - 40} ${150 - i * 11})`}>
              <ellipse rx="34" ry="9" cy="6" className={v.coinSide} />
              <ellipse rx="34" ry="9" className={v.coin} style={{ fill: i === 4 ? theme.color : undefined }} />
            </g>
          ))}
          <g className={v.drop}>
            <ellipse rx="22" ry="22" cy="60" className={v.coin} style={{ fill: pc }} />
            <path d="M-6 52 h12 M-6 60 h12 M-6 68 h12" className={v.coinMark} />
          </g>
        </g>
      );
    case 'feelings':
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={cx} cy={150} rx="60" ry="14" className={v.ripple} style={{ animationDelay: `${i * 1.1}s`, stroke: theme.color }} />
          ))}
          <g className={v.bob}>
            <foreignObject x={cx - 30} y={56} width="60" height="60">
              <Glyph3D name={theme.body} size={60} color={pc} />
            </foreignObject>
          </g>
        </g>
      );
    case 'actions':
      return (
        <g>
          <path d={`M${cx - 220} 150 Q ${cx} 10 ${cx + 220} 120`} className={v.path} />
          <circle r="9" className={v.comet} style={{ fill: pc }}>
            <animateMotion dur="5s" repeatCount="indefinite" path={`M${cx - 220} 150 Q ${cx} 10 ${cx + 220} 120`} />
          </circle>
          <path transform={`translate(${cx + 220} 120) rotate(30)`} d="M-12 -8 L4 0 L-12 8" className={v.arrow} style={{ stroke: theme.color }} />
        </g>
      );
    case 'growth':
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} className={v.step} x={cx - 150 + i * 60} y={160 - i * 24} width="60" height={i * 24 + 24} style={{ animationDelay: `${i * 0.35}s` }} />
          ))}
          <g transform={`translate(${cx + 120} 52)`}>
            <path className={v.twinkle} d="M0 -16 L5 -5 L16 0 L5 5 L0 16 L-5 5 L-16 0 L-5 -5 Z" style={{ fill: theme.color }} />
          </g>
        </g>
      );
  }
}

/** A drawn banner for one section. `strained` turns it to a stormy night. */
export function Scene({ kind, theme, strained = false, label }: { kind: SceneKind; theme: Theme; strained?: boolean; label: string }) {
  return (
    <figure className={`${v.scene} ${strained ? v.storm : v.day}`} style={{ ['--el' as string]: theme.color, ['--pc' as string]: pointColor(theme.body) }} aria-label={label} role="img">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Stars seed={`${theme.sign}-${kind}-${strained}`} n={strained ? 18 : 30} />
        <ElementBand element={theme.element} />
        <Subject kind={kind} theme={theme} />
        {strained && (
          <g className={v.weather}>
            <path className={v.cloud} d="M60 46 a26 26 0 0 1 50 -10 a20 20 0 0 1 36 12 a16 16 0 0 1 0 30 h-84 a18 18 0 0 1 -2 -32 z" />
            <path className={v.cloud} style={{ animationDelay: '-6s' }} d="M440 34 a26 26 0 0 1 50 -10 a20 20 0 0 1 36 12 a16 16 0 0 1 0 30 h-84 a18 18 0 0 1 -2 -32 z" />
            {Array.from({ length: 26 }, (_, i) => (
              <line key={i} className={v.rain} x1={(i * 53) % W} y1={(i * 31) % 90} x2={((i * 53) % W) - 8} y2={((i * 31) % 90) + 18} style={{ animationDelay: `${((i * 0.13) % 1).toFixed(2)}s` }} />
            ))}
          </g>
        )}
      </svg>
    </figure>
  );
}

/** The zodiac wheel with the planet gliding round to its sign: the picture for the description. */
export function OrbitWheel({ theme, signIndex }: { theme: Theme; signIndex: number }) {
  const R = 150;
  const C = 180;
  const mid = signIndex * 30 + 15;
  // Aries starts at the left (like a chart wheel), signs run counterclockwise.
  const at = (deg: number, r: number): [number, number] => [C - r * Math.cos((deg * Math.PI) / 180), C + r * Math.sin((deg * Math.PI) / 180)];
  return (
    <figure className={v.wheel} style={{ ['--el' as string]: theme.color, ['--target' as string]: `${-mid}deg` }} aria-label={`The ${SIGNS[signIndex].name} part of the zodiac`} role="img">
      <svg viewBox="0 0 360 360" aria-hidden="true">
        <circle cx={C} cy={C} r={R + 22} className={v.ring} />
        <circle cx={C} cy={C} r={R - 22} className={v.ring} />
        {SIGNS.map((s, i) => {
          const [x1, y1] = at(i * 30, R - 22);
          const [x2, y2] = at(i * 30, R + 22);
          const [gx, gy] = at(i * 30 + 15, R);
          const here = i === signIndex;
          return (
            <g key={s.key}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} className={v.tick} />
              {here && <path d={sector(C, R - 22, R + 22, i * 30, i * 30 + 30)} className={v.sector} />}
              <foreignObject x={gx - 11} y={gy - 11} width="22" height="22">
                <Glyph name={s.key as SignKey} size={22} color={here ? 'var(--marble)' : 'currentColor'} weight={1.8} />
              </foreignObject>
            </g>
          );
        })}
        <g className={v.orbit}>
          <foreignObject x={C - R + 22 + 8} y={C - 22} width="44" height="44" className={v.orbitBody}>
            <Glyph3D name={theme.body} size={44} color={pointColor(theme.body)} />
          </foreignObject>
        </g>
        <circle cx={C} cy={C} r="6" className={v.hub} />
      </svg>
    </figure>
  );
}

function sector(c: number, r1: number, r2: number, a1: number, a2: number) {
  const p = (deg: number, r: number) => `${(c - r * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(c + r * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`;
  return `M${p(a1, r1)} L${p(a1, r2)} A${r2} ${r2} 0 0 0 ${p(a2, r2)} L${p(a2, r1)} A${r1} ${r1} 0 0 1 ${p(a1, r1)} Z`;
}

/** Small line icons for the love, career and money lines: they draw themselves when seen. */
export function LineIcon({ kind }: { kind: 'love' | 'career' | 'money' }): ReactNode {
  const d = {
    love: 'M12 20 C12 20 3 14 3 8.5 C3 5.5 5.5 3.5 8 3.5 C10 3.5 11.3 4.7 12 6 C12.7 4.7 14 3.5 16 3.5 C18.5 3.5 21 5.5 21 8.5 C21 14 12 20 12 20 Z',
    career: 'M4 8 H20 V19 H4 Z M9 8 V5.5 H15 V8 M4 13 H20',
    money: 'M12 3 A9 9 0 1 0 12.01 3 M14.5 8.5 C14 7.5 13 7 12 7 C10.3 7 9.5 8 9.5 9 C9.5 11.5 14.5 10.5 14.5 13.5 C14.5 14.7 13.4 15.7 12 15.7 C10.8 15.7 9.8 15.1 9.4 14 M12 5.5 V7 M12 15.7 V17.5',
  }[kind];
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" className={v.lineIcon} aria-hidden="true">
      <path d={d} pathLength={1} />
    </svg>
  );
}
