import type { ReactNode } from 'react';
import { Glyph, GlyphAt, type SignKey } from '@/components/Glyph';
import { Glyph3D, Glyph3DAt } from '@/components/Glyph3D';
import { SIGNS, type BodyKey, type Element } from '@/lib/astro/constants';
import { pointColor } from '@/lib/astro/points';
import GAME_ICONS from '@iconify-json/game-icons/icons.json';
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

/* ---------- Library art: game-icons.net silhouettes (CC BY 3.0) and NASA photographs ---------- */

type IconName = keyof typeof GAME_ICONS.icons;
/** A game-icons.net silhouette, painted with `paint` (a color or a gradient url), centered on (x, y). */
function GI({ name, x, y, size, paint, className, flip = false }: { name: IconName; x: number; y: number; size: number; paint: string; className?: string; flip?: boolean }) {
  const icon = GAME_ICONS.icons[name] as { body: string };
  const k = size / 512;
  const body = icon.body.replace(/currentColor/g, paint);
  // The class goes on an outer group, so an animated transform never replaces the placement.
  return (
    <g className={className}>
      <g transform={`translate(${r1(x - size / 2 + (flip ? size : 0))} ${r1(y - size / 2)}) scale(${flip ? -k : k} ${k})`} dangerouslySetInnerHTML={{ __html: body }} />
    </g>
  );
}

/** The element's NASA photograph, in black and white, tinted with the element color and vignetted. */
function Photo({ id, element }: { id: string; element: Element }) {
  return (
    <g>
      <image href={`/plates/${element}.webp`} x="0" y="0" width={W} height={H} preserveAspectRatio="xMidYMid slice" className={v.photo} />
      <rect width={W} height={H} className={v.tint} />
      <rect width={W} height={H} fill={`url(#${id}-vignette)`} />
    </g>
  );
}

function Motif({ id, kind, theme, seed }: { id: string; kind: SceneKind; theme: Theme; seed: string }) {
  const r = seeded(seed + kind);
  const cx = W / 2;
  const gold = `url(#${id}-gold)`;
  switch (kind) {
    case 'love':
      return (
        <g>
          <circle cx={cx} cy={170} r="130" fill={`url(#${id}-rose)`} className={v.halo} />
          <path d={`M${cx - 150} 112 C ${cx - 80} 40, ${cx + 80} 40, ${cx + 150} 112`} className={v.starArc} />
          <Medallion id={id} theme={theme} x={cx - 160} y={118} r={30} showSign={false} />
          <g transform={`translate(${cx + 160} 118)`}>
            <circle r="44" fill={`url(#${id}-halo2)`} className={v.halo} />
            <circle r="30" className={v.satDisc} />
            <circle r="24" className={v.ringThin} />
            <GlyphAt name={theme.sign} x={0} y={0} size={34} color={theme.elLight} weight={1.6} />
          </g>
          <GI name="lovers" x={cx} y={176} size={176} paint={gold} className={v.hero} />
          <GI name="rose" x={86} y={244} size={66} paint={`url(#${id}-roseFill)`} className={v.prop} />
          <GI name="rose" x={W - 86} y={244} size={66} paint={`url(#${id}-roseFill)`} className={v.prop} flip />
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i} transform={`translate(${r1(170 + r() * 380)} ${r1(200 + r() * 40)}) scale(${r1(0.35 + r() * 0.4)})`}>
              <path d={HEART} className={v.riseHeart} style={{ animationDelay: `${r1(r() * 6)}s`, fill: i % 2 ? theme.pcLight : 'var(--p-venus)' }} />
            </g>
          ))}
        </g>
      );
    case 'career':
      return (
        <g>
          <GI name="stairs-goal" x={cx + 10} y={176} size={190} paint={gold} className={v.hero} />
          <Medallion id={id} theme={theme} x={W - 140} y={100} r={34} signAngle={150} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = ((i * 30 - 90) * Math.PI) / 180;
            return <line key={i} x1={r1(W - 140 + Math.cos(a) * 56)} y1={r1(100 + Math.sin(a) * 56)} x2={r1(W - 140 + Math.cos(a) * (i % 2 ? 64 : 74))} y2={r1(100 + Math.sin(a) * (i % 2 ? 64 : 74))} className={v.ray} style={{ animationDelay: `${i * 0.1}s` }} />;
          })}
        </g>
      );
    case 'money':
      return (
        <g>
          <path d={`M${cx - 36} 118 L${cx + 36} 118 L${cx + 130} 262 L${cx - 130} 262 Z`} fill={`url(#${id}-beam)`} className={v.beam} />
          <Medallion id={id} theme={theme} x={cx} y={84} r={30} signAngle={-10} />
          <GI name="open-treasure-chest" x={cx} y={202} size={160} paint={gold} className={v.hero} />
          <GI name="coins-pile" x={cx - 170} y={236} size={84} paint={gold} className={v.prop} />
          <GI name="coins-pile" x={cx + 170} y={236} size={84} paint={gold} className={v.prop} flip />
          {Array.from({ length: 6 }, (_, i) => (
            <g key={`f${i}`} transform={`translate(${r1(cx - 70 + r() * 140)} 170)`}>
              <g className={v.coinRise} style={{ animationDelay: `${r1(i * 0.9)}s` }}>
                <circle r="9" fill={`url(#${id}-coin)`} className={v.coinEdge} />
                <GlyphAt name={theme.sign} x={0} y={0} size={10} color="color-mix(in oklch, var(--p-sun), black 50%)" weight={1.5} />
              </g>
            </g>
          ))}
        </g>
      );
    case 'feelings':
      return (
        <g>
          <Medallion id={id} theme={theme} x={W - 170} y={96} r={40} signAngle={160} />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={250} cy={262} rx="90" ry="12" className={v.rippleRing} style={{ animationDelay: `${i * 1.4}s` }} />
          ))}
          <GI name="meditation" x={250} y={184} size={168} paint={gold} className={v.hero} />
          <GI name="lotus-flower" x={110} y={262} size={52} paint={`url(#${id}-roseFill)`} className={v.prop} />
          <GI name="lotus-flower" x={410} y={268} size={40} paint={`url(#${id}-roseFill)`} className={v.prop} />
          {Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx={r1(300 + r() * 300)} cy={r1(140 + r() * 90)} r="1.8" className={v.firefly} style={{ animationDelay: `${r1(r() * 4)}s` }} />
          ))}
        </g>
      );
    case 'actions':
      return (
        <g>
          <path d="M70 70 C 220 40, 330 50, 432 80" stroke={`url(#${id}-tail)`} className={v.tail} />
          <Medallion id={id} theme={theme} x={456} y={88} r={30} showSign={false} />
          <g transform="translate(610 176)">
            {[0, 1, 2].map((i) => (
              <circle key={i} r={22 + i * 10} className={v.target} style={{ animationDelay: `${i * 0.45}s` }} />
            ))}
            <circle r="21" className={v.satDisc} />
            <GlyphAt name={theme.sign} x={0} y={0} size={24} color={theme.elLight} weight={1.8} />
          </g>
          <GI name="hooded-figure" x={210} y={190} size={170} paint={gold} className={v.hero} />
          <g transform="translate(296 150)">
            <circle r="34" fill={`url(#${id}-glow)`} className={v.halo} />
            <GI name="lantern-flame" x={0} y={0} size={40} paint={gold} className={v.lanternIcon} />
          </g>
        </g>
      );
    case 'growth':
      return (
        <g>
          <GI name="holy-oak" x={cx} y={168} size={226} paint={gold} className={v.hero} />
          <Medallion id={id} theme={theme} x={cx + 210} y={96} r={32} signAngle={160} />
          <GI name="sprout" x={cx - 210} y={244} size={56} paint={`url(#${id}-leafFill)`} className={v.prop} />
          <GI name="seedling" x={cx - 150} y={250} size={44} paint={`url(#${id}-leafFill)`} className={v.prop} />
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i} transform={`translate(${r1(cx - 110 + r() * 220)} 130)`}>
              <ellipse rx="4.5" ry="2" className={v.fallLeaf} style={{ animationDelay: `${r1(r() * 7)}s`, fill: GOLD }} />
            </g>
          ))}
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
          <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="color-mix(in oklch, var(--gold), white 45%)" />
            <stop offset="0.45" stopColor={GOLD} />
            <stop offset="1" stopColor="color-mix(in oklch, var(--p-sun), black 25%)" />
          </linearGradient>
          <linearGradient id={`${id}-dim`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={theme.elLight} stopOpacity="0.55" />
            <stop offset="1" stopColor={theme.elLight} stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id={`${id}-roseFill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="color-mix(in oklch, var(--p-venus), white 30%)" />
            <stop offset="1" stopColor="color-mix(in oklch, var(--p-venus), black 25%)" />
          </linearGradient>
          <linearGradient id={`${id}-leafFill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="color-mix(in oklch, var(--p-jupiter), white 25%)" />
            <stop offset="1" stopColor="color-mix(in oklch, var(--p-jupiter), black 35%)" />
          </linearGradient>
          <radialGradient id={`${id}-vignette`} cx="0.5" cy="0.45" r="0.75">
            <stop offset="0.35" stopColor="var(--void)" stopOpacity="0.1" />
            <stop offset="1" stopColor="var(--void)" stopOpacity="0.85" />
          </radialGradient>
          <linearGradient id={`${id}-rock`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={theme.elLight} stopOpacity="0.9" />
            <stop offset="1" stopColor={theme.color} stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id={`${id}-road`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor={theme.elLight} stopOpacity="0.7" />
            <stop offset="1" stopColor={theme.elLight} stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={theme.pcLight} stopOpacity="0.4" />
            <stop offset="1" stopColor={theme.pcLight} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-flag`} x1="0" x2="1">
            <stop offset="0" stopColor={GOLD} />
            <stop offset="1" stopColor={theme.pcLight} />
          </linearGradient>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" stopColor={GOLD} stopOpacity="0.9" />
            <stop offset="1" stopColor={GOLD} stopOpacity="0" />
          </radialGradient>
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
          <Photo id={id} element={theme.element} />
          <Sky id={id} seed={seed} strained={strained} />
          <Motif id={id} kind={kind} theme={theme} seed={seed} />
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
