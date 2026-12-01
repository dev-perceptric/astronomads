import type { ReactNode } from 'react';
import { Glyph, GlyphAt, type SignKey } from '@/components/Glyph';
import { Glyph3D, Glyph3DAt } from '@/components/Glyph3D';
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
export type Theme = { body: BodyKey; sign: SignKey; element: Element; color: string; elLight: string; pcLight: string };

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

const W = 720;
const H = 320;
const r1 = (n: number) => Math.round(n * 10) / 10;
const GOLD = 'var(--gold)';

/** A four point sparkle centered on 0,0. */
const SPARK = (s: number) => `M0 ${-s} C${s * 0.12} ${-s * 0.12} ${s * 0.12} ${-s * 0.12} ${s} 0 C${s * 0.12} ${s * 0.12} ${s * 0.12} ${s * 0.12} 0 ${s} C${-s * 0.12} ${s * 0.12} ${-s * 0.12} ${s * 0.12} ${-s} 0 C${-s * 0.12} ${-s * 0.12} ${-s * 0.12} ${-s * 0.12} 0 ${-s} Z`;
const HEART = 'M0 -6 C0 -14 -12 -14 -12 -5 C-12 3 -3 8 0 12 C3 8 12 3 12 -5 C12 -14 0 -14 0 -6 Z';

function Sky({ id, seed, strained }: { id: string; seed: string; strained: boolean }) {
  const r = seeded(seed);
  // A Milky Way of fine stipple along a gentle diagonal band.
  const dust = Array.from({ length: 150 }, () => {
    const t = r();
    const x = t * W;
    const band = 70 + t * 70 + Math.sin(t * 5) * 18;
    const g = (r() + r() + r() - 1.5) * 34;
    return [r1(x), r1(band + g), r1(0.35 + r() * 0.9), r1(0.15 + r() * 0.5)] as const;
  });
  const stars = Array.from({ length: 46 }, () => [r1(r() * W), r1(r() * (H - 90)), r1(0.5 + r() * 1.3), r1(r() * 5)] as const);
  const sparks = Array.from({ length: 6 }, (_, i) => [r1(40 + r() * (W - 80)), r1(20 + r() * 120), r1(4 + r() * 5), i] as const);
  return (
    <g>
      <rect width={W} height={H} fill="var(--void)" />
      <ellipse cx={W * 0.22} cy={H * 0.35} rx="260" ry="150" fill={`url(#${id}-nebA)`} />
      <ellipse cx={W * 0.8} cy={H * 0.3} rx="230" ry="140" fill={`url(#${id}-nebB)`} />
      <g className={v.dust}>
        {dust.map(([x, y, rr, o], i) => (
          <circle key={i} cx={x} cy={y} r={rr} opacity={o} />
        ))}
      </g>
      <g className={v.stars}>
        {stars.map(([x, y, rr, d], i) => (
          <circle key={i} cx={x} cy={y} r={rr} style={{ animationDelay: `${d}s` }} />
        ))}
      </g>
      {!strained &&
        sparks.map(([x, y, s, i]) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d={SPARK(s)} className={v.spark} style={{ animationDelay: `${i * 0.7}s` }} />
          </g>
        ))}
    </g>
  );
}

function Ground({ id, element, seed }: { id: string; element: Element; seed: string }) {
  const r = seeded(seed + 'g');
  if (element === 'water')
    return (
      <g>
        {[0, 1, 2].map((i) => {
          const y = 250 + i * 20;
          const amp = 7 - i * 1.5;
          const d = `M-120 ${y} ${Array.from({ length: 16 }, (_, k) => `q 30 ${k % 2 ? amp : -amp} 60 0`).join(' ')} V ${H} H -120 Z`;
          return <path key={i} d={d} fill={`url(#${id}-ground)`} opacity={0.45 + i * 0.22} className={v.wave} style={{ animationDuration: `${9 + i * 3}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }} />;
        })}
      </g>
    );
  if (element === 'fire')
    return (
      <g>
        {[0, 1].map((layer) =>
          Array.from({ length: 13 }, (_, i) => {
            const x = -20 + i * 60 + layer * 30;
            const h = 30 + r() * 30 - layer * 10;
            return (
              <g key={`${layer}-${i}`} transform={`translate(${x} ${H})`}>
                <path d={`M-22 0 C-24 ${-h * 0.45} -6 ${-h * 0.6} 0 ${-h} C6 ${-h * 0.6} 24 ${-h * 0.45} 22 0 Z`} fill={`url(#${id}-flame)`} opacity={layer ? 0.95 : 0.6} className={v.flame} style={{ animationDelay: `${r1(r() * 1.4)}s` }} />
              </g>
            );
          }),
        )}
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={`e${i}`} cx={r1(r() * W)} cy={H - 30} r={r1(1 + r() * 1.6)} className={v.ember} style={{ animationDelay: `${r1(r() * 4)}s`, animationDuration: `${r1(3 + r() * 3)}s` }} />
        ))}
      </g>
    );
  if (element === 'earth')
    return (
      <g>
        <path d={`M0 ${H} L0 248 L90 214 L170 238 L260 196 L360 236 L450 206 L560 240 L650 210 L720 232 L720 ${H} Z`} fill={`url(#${id}-ground)`} opacity="0.55" />
        <path d={`M0 ${H} L0 270 Q 120 240 230 262 T 470 256 T 720 262 L720 ${H} Z`} fill={`url(#${id}-ground)`} opacity="0.95" />
        {[70, 150, 590, 650].map((x, i) => (
          <g key={x} transform={`translate(${x} ${262 - (i % 2) * 6})`}>
            <g className={v.sway} style={{ animationDelay: `${i * 0.5}s` }}>
              <path d="M0 0 V-26 M0 -12 C-8 -14 -12 -20 -12 -26 C-5 -25 0 -20 0 -12 M0 -18 C8 -20 12 -26 12 -32 C5 -31 0 -26 0 -18" className={v.leaf} />
            </g>
          </g>
        ))}
        <rect x="0" y="236" width={W} height="30" fill={`url(#${id}-mist)`} className={v.mist} />
      </g>
    );
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M-60 ${244 + i * 16} C 120 ${214 + i * 16}, 240 ${274 + i * 16}, 400 ${244 + i * 16} S 640 ${226 + i * 16}, 800 ${248 + i * 16}`} className={v.ribbon} stroke={`url(#${id}-ribbon)`} style={{ animationDelay: `${i * 0.8}s`, strokeWidth: 3 - i * 0.5 }} />
      ))}
      {[120, 560].map((x, i) => (
        <g key={x} transform={`translate(${x} ${226 + i * 10})`}>
          <path className={v.puff} style={{ animationDelay: `${i * 2}s` }} d="M-30 10 a14 14 0 0 1 14 -16 a18 18 0 0 1 32 -2 a12 12 0 0 1 14 18 z" />
        </g>
      ))}
    </g>
  );
}

/** The planet in an astrolabe medallion, its sign in a smaller medallion on an orbit. */
function Medallion({ id, theme, x, y, r, signAngle = -38, showSign = true }: { id: string; theme: Theme; x: number; y: number; r: number; signAngle?: number; showSign?: boolean }) {
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const a = (i * 5 * Math.PI) / 180;
    const long = i % 6 === 0;
    const r0 = r + 4;
    const r2 = r + (long ? 12 : 8);
    return <line key={i} x1={r1(Math.cos(a) * r0)} y1={r1(Math.sin(a) * r0)} x2={r1(Math.cos(a) * r2)} y2={r1(Math.sin(a) * r2)} />;
  });
  const sr = r * 0.42;
  const orbit = r + 34;
  const sa = (signAngle * Math.PI) / 180;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.9} fill={`url(#${id}-halo)`} className={v.halo} />
      {showSign && <circle r={orbit} className={v.orbitPath} />}
      <g className={v.ticks}>{ticks}</g>
      <circle r={r + 16} className={v.ringThin} />
      <circle r={r} fill={`url(#${id}-disc)`} className={v.ring} />
      <circle r={r - 7} className={v.ringThin} />
      <Glyph3DAt name={theme.body} x={0} y={0} size={r * 1.15} color={theme.pcLight} ground="dark" />
      {showSign && (
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="60s" repeatCount="indefinite" />
          <g transform={`translate(${r1(Math.cos(sa) * orbit)} ${r1(Math.sin(sa) * orbit)})`}>
            <g>
              <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="-360 0 0" dur="60s" repeatCount="indefinite" />
              <circle r={sr + 9} fill={`url(#${id}-halo2)`} />
              <circle r={sr} className={v.satDisc} />
              <circle r={sr - 4} className={v.ringThin} />
              <GlyphAt name={theme.sign} x={0} y={0} size={sr * 1.15} color={theme.elLight} weight={1.7} />
            </g>
          </g>
        </g>
      )}
    </g>
  );
}

function Motif({ id, kind, theme, seed }: { id: string; kind: SceneKind; theme: Theme; seed: string }) {
  const r = seeded(seed + kind);
  const cx = W / 2;
  switch (kind) {
    case 'love':
      return (
        <g>
          <circle cx={cx} cy={140} r="96" fill={`url(#${id}-rose)`} className={v.halo} />
          <path d={`M${cx} 196 C ${cx - 150} 120, ${cx - 120} 20, ${cx} 74 C ${cx + 120} 20, ${cx + 150} 120, ${cx} 196 Z`} className={v.heartLine} pathLength={1} />
          <Medallion id={id} theme={theme} x={cx - 62} y={128} r={42} showSign={false} />
          <g transform={`translate(${cx + 62} 128)`}>
            <circle r="58" fill={`url(#${id}-halo2)`} className={v.halo} />
            <circle r="42" className={v.satDisc} />
            <circle r="35" className={v.ringThin} />
            <GlyphAt name={theme.sign} x={0} y={0} size={48} color={theme.elLight} weight={1.6} />
          </g>
          <path d={`M${cx - 20} 128 h 40`} className={v.tie} />
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} transform={`translate(${r1(110 + r() * 500)} ${r1(170 + r() * 60)}) scale(${r1(0.45 + r() * 0.5)})`}>
              <path d={HEART} className={v.riseHeart} style={{ animationDelay: `${r1(r() * 5)}s`, fill: i % 2 ? theme.pcLight : theme.elLight }} />
            </g>
          ))}
        </g>
      );
    case 'career':
      return (
        <g>
          {[0, 1, 2, 3].map((i) => {
            const w = 64;
            const x = 130 + i * 72;
            const h = 34 + i * 30;
            return (
              <g key={i} className={v.pillar} style={{ animationDelay: `${i * 0.12}s` }}>
                <rect x={x} y={250 - h} width={w - 10} height={h} rx="3" fill={`url(#${id}-pillar)`} />
                <rect x={x - 3} y={250 - h - 5} width={w - 4} height="5" rx="2" className={v.capital} />
              </g>
            );
          })}
          <Medallion id={id} theme={theme} x={560} y={124} r={40} signAngle={160} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = ((i * 30 - 90) * Math.PI) / 180;
            return <line key={i} x1={r1(560 + Math.cos(a) * 60)} y1={r1(124 + Math.sin(a) * 60)} x2={r1(560 + Math.cos(a) * 68)} y2={r1(124 + Math.sin(a) * 68)} className={v.ray} style={{ animationDelay: `${i * 0.1}s` }} />;
          })}
          <path d="M120 250 H 420" className={v.baseLine} />
          <path d="M420 152 C 450 140, 480 136, 512 132" className={v.tie} />
        </g>
      );
    case 'money': {
      const orbit = `M ${cx - 190} 150 A 190 52 0 1 0 ${cx + 190} 150 A 190 52 0 1 0 ${cx - 190} 150`;
      return (
        <g>
          <ellipse cx={cx} cy={150} rx="190" ry="52" className={v.orbitPath} />
          <Medallion id={id} theme={theme} x={cx} y={140} r={46} signAngle={-150} />
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i}>
              <g>
                <animateMotion dur="14s" repeatCount="indefinite" begin={`-${r1(i * 2)}s`} path={orbit} />
                <ellipse rx="15" ry="15" fill={`url(#${id}-coin)`} className={v.coinEdge} />
                <circle r="10.5" className={v.coinRim} />
                <GlyphAt name={theme.sign} x={0} y={0} size={14} color="color-mix(in oklch, var(--p-sun), black 50%)" weight={1.4} />
              </g>
            </g>
          ))}
        </g>
      );
    }
    case 'feelings':
      return (
        <g>
          <Medallion id={id} theme={theme} x={cx} y={112} r={46} signAngle={-20} />
          <rect x={cx - 46} y="220" width="92" height="100" fill={`url(#${id}-path)`} className={v.reflect} />
          <rect x="0" y="219" width={W} height="2" className={v.horizon} />
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={cx} cy={236} rx="70" ry="10" className={v.rippleRing} style={{ animationDelay: `${i * 1.2}s` }} />
          ))}
        </g>
      );
    case 'actions':
      return (
        <g>
          <path d={`M40 250 C 200 230, 330 150, 446 124`} stroke={`url(#${id}-tail)`} className={v.tail} />
          <path d={`M60 270 C 220 246, 350 168, 448 132`} stroke={`url(#${id}-tail)`} className={v.tail} style={{ strokeWidth: 3, opacity: 0.6 }} />
          {Array.from({ length: 8 }, (_, i) => (
            <circle key={i} cx={r1(120 + i * 44)} cy={r1(232 - i * 15 + r() * 10)} r={r1(1.2 + r() * 1.5)} className={v.trailSpark} style={{ animationDelay: `${i * 0.25}s` }} />
          ))}
          <Medallion id={id} theme={theme} x={490} y={112} r={40} showSign={false} />
          <g transform="translate(640 70)">
            {[0, 1, 2].map((i) => (
              <circle key={i} r={22 + i * 10} className={v.target} style={{ animationDelay: `${i * 0.4}s` }} />
            ))}
            <circle r="20" className={v.satDisc} />
            <GlyphAt name={theme.sign} x={0} y={0} size={24} color={theme.elLight} weight={1.7} />
          </g>
        </g>
      );
    case 'growth':
      return (
        <g>
          <path d={`M${cx - 230} 262 C ${cx - 160} 250, ${cx - 140} 200, ${cx - 70} 196 S ${cx} 150, ${cx + 30} 128`} className={v.vine} pathLength={1} />
          {[0.15, 0.35, 0.55, 0.75].map((t, i) => {
            const x = cx - 230 + t * 260;
            const y = 262 - t * 134;
            return (
              <g key={i} transform={`translate(${r1(x)} ${r1(y)})`}>
                <path d="M0 0 C-10 -2 -14 -10 -14 -16 C-6 -15 0 -9 0 0 M0 0 C10 -2 14 -10 14 -16 C6 -15 0 -9 0 0" className={v.leafPair} style={{ animationDelay: `${0.6 + i * 0.35}s` }} />
              </g>
            );
          })}
          <Medallion id={id} theme={theme} x={cx + 70} y={104} r={44} signAngle={-25} />
        </g>
      );
  }
}

const SECTION_LABEL: Record<SceneKind, string> = { love: 'Love', career: 'Career', money: 'Money', feelings: 'Feelings', actions: 'Actions', growth: 'Growth' };

/** A framed celestial plate for one section, with the article's planet and sign. `strained` turns it to storm. */
export function Scene({ kind, theme, strained = false, label }: { kind: SceneKind; theme: Theme; strained?: boolean; label: string }) {
  const id = `sc-${theme.body}-${theme.sign}-${kind}${strained ? '-x' : ''}`;
  const seed = `${theme.body}-${theme.sign}-${kind}`;
  const bodyName = theme.body[0].toUpperCase() + theme.body.slice(1);
  const signName = theme.sign[0].toUpperCase() + theme.sign.slice(1);
  return (
    <figure className={`${v.plate} ${strained ? v.storm : ''}`} style={{ ['--el' as string]: theme.color, ['--pc' as string]: pointColor(theme.body) }} role="img" aria-label={label}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id={`${id}-nebA`}>
            <stop offset="0" stopColor={theme.elLight} stopOpacity="0.55" />
            <stop offset="1" stopColor={theme.color} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-nebB`}>
            <stop offset="0" stopColor={theme.pcLight} stopOpacity="0.35" />
            <stop offset="1" stopColor={theme.pcLight} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-halo`}>
            <stop offset="0" stopColor={theme.pcLight} stopOpacity="0.5" />
            <stop offset="0.45" stopColor={theme.pcLight} stopOpacity="0.12" />
            <stop offset="1" stopColor={theme.pcLight} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-halo2`}>
            <stop offset="0" stopColor={theme.elLight} stopOpacity="0.55" />
            <stop offset="1" stopColor={theme.elLight} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-rose`}>
            <stop offset="0" stopColor="var(--p-venus)" stopOpacity="0.45" />
            <stop offset="1" stopColor="var(--p-venus)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-disc`} cx="0.35" cy="0.3">
            <stop offset="0" stopColor={theme.elLight} stopOpacity="0.5" />
            <stop offset="1" stopColor="var(--void)" />
          </radialGradient>
          <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={theme.elLight} />
            <stop offset="1" stopColor={theme.color} stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id={`${id}-flame`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={theme.color} />
            <stop offset="0.6" stopColor="var(--p-sun)" />
            <stop offset="1" stopColor={GOLD} stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id={`${id}-mist`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--marble)" stopOpacity="0" />
            <stop offset="1" stopColor="var(--marble)" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id={`${id}-ribbon`} x1="0" x2="1">
            <stop offset="0" stopColor={theme.elLight} stopOpacity="0" />
            <stop offset="0.5" stopColor={theme.elLight} />
            <stop offset="1" stopColor={theme.pcLight} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-pillar`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={theme.elLight} stopOpacity="0.8" />
            <stop offset="1" stopColor={theme.color} stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={`${id}-tail`} x1="0" x2="1">
            <stop offset="0" stopColor={theme.pcLight} stopOpacity="0" />
            <stop offset="1" stopColor={theme.pcLight} />
          </linearGradient>
          <linearGradient id={`${id}-path`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={theme.pcLight} stopOpacity="0.55" />
            <stop offset="1" stopColor={theme.pcLight} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-scrim`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--void)" stopOpacity="0" />
            <stop offset="1" stopColor="var(--void)" stopOpacity="0.7" />
          </linearGradient>
          <radialGradient id={`${id}-cloud`} cx="0.5" cy="0.35">
            <stop offset="0" stopColor="var(--marble)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--marble)" stopOpacity="0.06" />
          </radialGradient>
          <radialGradient id={`${id}-coin`} cx="0.35" cy="0.3">
            <stop offset="0" stopColor="var(--marble)" />
            <stop offset="0.4" stopColor={GOLD} />
            <stop offset="1" stopColor="var(--p-sun)" />
          </radialGradient>
        </defs>
        <g className={v.art}>
          <Sky id={id} seed={seed} strained={strained} />
          <Motif id={id} kind={kind} theme={theme} seed={seed} />
          <Ground id={id} element={theme.element} seed={seed} />
        </g>
        {strained && (
          <g>
            <rect width={W} height={H} className={v.gloom} />
            {[60, 300, 520].map((x, i) => (
              <g key={x} transform={`translate(${x} ${18 + (i % 2) * 14})`}>
                <path className={v.stormCloud} fill={`url(#${id}-cloud)`} style={{ animationDelay: `${-i * 5}s` }} d="M0 40 a30 30 0 0 1 40 -30 a38 38 0 0 1 70 -4 a28 28 0 0 1 36 34 z" />
              </g>
            ))}
            <path d="M470 54 l-18 40 h16 l-22 44 l40 -52 h-17 l15 -32 z" className={v.bolt} />
            {Array.from({ length: 40 }, (_, i) => (
              <line key={i} x1={(i * 37) % W} y1={(i * 23) % 120} x2={((i * 37) % W) - 9} y2={((i * 23) % 120) + 20} className={v.rain} style={{ animationDelay: `${r1((i * 0.137) % 1)}s` }} />
            ))}
          </g>
        )}
 <rect x="0" y={H - 64} width={W} height="64" fill={`url(#${id}-scrim)`} />
        <g className={v.frame}>
          <rect x="10" y="10" width={W - 20} height={H - 20} rx="12" />
          {[
            [24, 24],
            [W - 24, 24],
            [24, H - 24],
            [W - 24, H - 24],
          ].map(([x, y]) => (
            <path key={`${x}${y}`} d={SPARK(5)} transform={`translate(${x} ${y})`} className={v.corner} />
          ))}
          <text x="40" y={H - 20} className={v.caption}>
            {bodyName} · {signName}
          </text>
          <text x={W - 40} y={H - 20} textAnchor="end" className={v.caption}>
            {strained ? 'Under strain' : 'At its best'} · {SECTION_LABEL[kind]}
          </text>
        </g>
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
