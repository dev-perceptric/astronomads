import type { ReactNode } from 'react';
import { Glyph, GlyphAt, type GlyphName, type SignKey } from '@/components/Glyph';
import { Glyph3D, Glyph3DAt } from '@/components/Glyph3D';
import { SIGNS, type BodyKey, type Element } from '@/lib/astro/constants';
import { pointColor } from '@/lib/astro/points';
import STICKERS from '@/data/stickers.json';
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

/* ---------- Collage: black and white cutouts of public domain photographs, stuck on like stickers ---------- */

type StickerName = keyof typeof STICKERS;
type Place = { x: number; y: number; h?: number; w?: number; rot: number; tape?: 'top' | 'left' | 'corner' };

/** A cutout photograph with a white die-cut edge and a drop shadow (both from the SVG filter), maybe taped down. */
function Sticker({ id, name, p, delay = 0 }: { id: string; name: StickerName; p: Place; delay?: number }) {
  const [iw, ih] = STICKERS[name] as [number, number];
  const h = p.h ?? ((p.w ?? 100) * ih) / iw;
  const w = p.w ?? (h * iw) / ih;
  return (
    <g className={v.floaty} style={{ animationDelay: `${delay}s` }}>
      <g transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}>
        <image href={`/stickers/${name}.webp`} x={r1(-w / 2)} y={r1(-h / 2)} width={r1(w)} height={r1(h)} filter={`url(#${id}-sticker)`} className={v.sticker} />
        {p.tape === 'top' && <rect x="-26" y={r1(-h / 2 - 10)} width="52" height="18" className={v.tape} transform="rotate(-4)" />}
        {p.tape === 'left' && <rect x={r1(-w / 2 - 20)} y="-9" width="46" height="18" className={v.tape} transform={`rotate(-38 ${r1(-w / 2)} 0)`} />}
        {p.tape === 'corner' && <rect x={r1(w / 2 - 44)} y={r1(-h / 2 + 2)} width="46" height="16" className={v.tape} transform={`rotate(38 ${r1(w / 2 - 21)} ${r1(-h / 2 + 10)})`} />}
      </g>
    </g>
  );
}

/** A symbol cut from black vinyl with a white edge: used for the sign, and for planets without a photograph. */
function Decal({ id, name, x, y, size, rot }: { id: string; name: GlyphName; x: number; y: number; size: number; rot: number }) {
  return (
    <g className={v.floaty} style={{ animationDelay: '0.6s' }}>
      <g transform={`translate(${x} ${y}) rotate(${rot})`} filter={`url(#${id}-decal)`}>
        <GlyphAt name={name} x={0} y={0} size={size} color="var(--void)" weight={2.8} />
      </g>
    </g>
  );
}

/** A label-maker strip. */
function Label({ x, y, rot, text, anchor = 'start' }: { x: number; y: number; rot: number; text: string; anchor?: 'start' | 'end' }) {
  const w = Math.round(text.length * 8.9 + 22);
  const x0 = anchor === 'end' ? -w : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={x0} y="-13" width={w} height="22" className={v.labelStrip} />
      <text x={x0 + 11} y="2.5" className={v.labelText}>
        {text}
      </text>
    </g>
  );
}

/** The planet: its NASA photograph where we have one, otherwise a vinyl decal of its symbol. */
function PlanetPiece({ id, theme, x, y, h, rot }: { id: string; theme: Theme; x: number; y: number; h: number; rot: number }) {
  return theme.body === 'moon' ? <Sticker id={id} name="moon" p={{ x, y, h, rot }} delay={1.2} /> : <Decal id={id} name={theme.body} x={x} y={y} size={h * 0.55} rot={rot} />;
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

function Motif({ id, kind, theme }: { id: string; kind: SceneKind; theme: Theme }) {
  switch (kind) {
    case 'love':
      return (
        <g>
          <PlanetPiece id={id} theme={theme} x={110} y={120} h={150} rot={-10} />
          <Sticker id={id} name="aphrodite" p={{ x: 260, y: 168, h: 236, rot: -5, tape: 'top' }} />
          <Sticker id={id} name="cupid" p={{ x: 470, y: 172, h: 196, rot: 7, tape: 'top' }} delay={0.8} />
          <Decal id={id} name={theme.sign} x={620} y={104} size={64} rot={8} />
        </g>
      );
    case 'career':
      return (
        <g>
          <PlanetPiece id={id} theme={theme} x={110} y={150} h={170} rot={6} />
          <Sticker id={id} name="wreath" p={{ x: 370, y: 82, w: 300, rot: -3, tape: 'left' }} />
          <Sticker id={id} name="key" p={{ x: 370, y: 198, w: 330, rot: -10 }} delay={0.7} />
          <Decal id={id} name={theme.sign} x={620} y={196} size={64} rot={-8} />
        </g>
      );
    case 'money':
      return (
        <g>
          <PlanetPiece id={id} theme={theme} x={92} y={104} h={140} rot={-8} />
          <Sticker id={id} name="stater" p={{ x: 196, y: 214, h: 124, rot: -12 }} delay={0.5} />
          <Sticker id={id} name="casket" p={{ x: 370, y: 176, h: 200, rot: -2, tape: 'top' }} />
          <Sticker id={id} name="tetradrachm" p={{ x: 548, y: 210, h: 132, rot: 10 }} delay={0.9} />
          <Decal id={id} name={theme.sign} x={630} y={84} size={58} rot={10} />
        </g>
      );
    case 'feelings':
      return (
        <g>
          <Sticker id={id} name="head" p={{ x: 262, y: 168, h: 232, rot: -4, tape: 'top' }} />
          <PlanetPiece id={id} theme={theme} x={500} y={100} h={160} rot={-6} />
          <Sticker id={id} name="shell" p={{ x: 560, y: 222, h: 116, rot: 12 }} delay={0.8} />
          <Decal id={id} name={theme.sign} x={110} y={92} size={60} rot={-8} />
        </g>
      );
    case 'actions':
      return (
        <g>
          <PlanetPiece id={id} theme={theme} x={100} y={104} h={150} rot={-12} />
          <path d="M392 78 C 460 30, 540 40, 592 96" className={v.doodle} />
          <path d="M582 84 L594 98 L576 100" className={v.doodle} />
          <Sticker id={id} name="horse" p={{ x: 300, y: 174, h: 226, rot: -3 }} />
          <Decal id={id} name={theme.sign} x={624} y={130} size={70} rot={6} />
        </g>
      );
    case 'growth':
      return (
        <g>
          <PlanetPiece id={id} theme={theme} x={124} y={130} h={168} rot={-6} />
          <Sticker id={id} name="wreath" p={{ x: 380, y: 262, w: 320, rot: -2 }} delay={0.6} />
          <Sticker id={id} name="pomegranate" p={{ x: 380, y: 146, h: 196, rot: 6, tape: 'top' }} />
          <Decal id={id} name={theme.sign} x={612} y={118} size={64} rot={6} />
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
          <filter id={`${id}-sticker`} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
            <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="edge" />
            <feFlood floodColor="white" />
            <feComposite in2="edge" operator="in" result="paper" />
            <feGaussianBlur in="edge" stdDeviation="5" result="soft" />
            <feOffset in="soft" dx="4" dy="8" result="off" />
            <feFlood floodColor="black" floodOpacity="0.6" />
            <feComposite in2="off" operator="in" result="shadow" />
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="paper" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id={`${id}-decal`} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
            <feMorphology in="SourceAlpha" operator="dilate" radius="4" result="edge" />
            <feFlood floodColor="white" />
            <feComposite in2="edge" operator="in" result="paper" />
            <feGaussianBlur in="edge" stdDeviation="3" result="soft" />
            <feOffset in="soft" dx="3" dy="5" result="off" />
            <feFlood floodColor="black" floodOpacity="0.55" />
            <feComposite in2="off" operator="in" result="shadow" />
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="paper" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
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
          <Motif id={id} kind={kind} theme={theme} />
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
        <Label x={34} y={H - 28} rot={-2} text={`${bodyName} in ${signName}`} />
        <Label x={W - 34} y={H - 26} rot={1.5} anchor="end" text={`${strained ? 'Under strain' : 'At its best'} · ${SECTION_LABEL[kind]}`} />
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
