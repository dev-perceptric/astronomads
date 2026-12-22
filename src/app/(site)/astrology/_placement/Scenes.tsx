import type { ReactNode } from 'react';
import { Glyph, GlyphAt, type GlyphName, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { SIGNS, type Element } from '@/lib/astro/constants';
import STICKERS from '@/data/stickers.json';
import v from './scenes.module.css';

/*
 * Collage plates for placement pages: the element's NASA photograph as the backdrop, cutout stickers of
 * public domain objects on top (The Met, CC0), the planet as its NASA photograph or a vinyl decal of its
 * symbol, and the sign (or the house number) as a vinyl decal. "Undeveloped" plates add clouds, rain and
 * lightning. Plain SVG and CSS; motion stops under prefers-reduced-motion.
 */

export type SceneKind = 'love' | 'career' | 'money' | 'feelings' | 'actions' | 'growth';
/** What a plate shows: the point (planet, angle or calculated point) and the sign or house it sits in. */
export type Theme = {
  slug: string;
  title: string;
  point: GlyphName;
  /** The point's color */
  pc: string;
  mark: { sign: SignKey } | { roman: string };
  /** Aspect pages: a second planet in place of the sign, joined to the first by a drawn line in the aspect's color */
  pair?: { b: GlyphName; pcB: string; aspect: GlyphName; color: string; dashed?: boolean };
  element: Element;
  color: string;
  elLight: string;
  pcLight: string;
};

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
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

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
function Decal({ id, name, x, y, size, rot, color = 'var(--void)' }: { id: string; name: GlyphName; x: number; y: number; size: number; rot: number; color?: string }) {
  return (
    <g className={v.floaty} style={{ animationDelay: '0.6s' }}>
      <g transform={`translate(${x} ${y}) rotate(${rot})`} filter={`url(#${id}-decal)`}>
        <GlyphAt name={name} x={0} y={0} size={size} color={color} weight={2.8} />
      </g>
    </g>
  );
}

/** A label-maker strip. */
function Label({ x, y, rot, text, anchor = 'start' }: { x: number; y: number; rot: number; text: string; anchor?: 'start' | 'end' }) {
  const w = Math.round(text.length * 10.2 + 22);
  const x0 = anchor === 'end' ? -w : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={x0} y="-13" width={w} height="22" className={v.labelStrip} />
      <text x={x0 + 11} y="2.5" textLength={w - 22} className={v.labelText}>
        {text}
      </text>
    </g>
  );
}

/** The planet: its NASA photograph where we have one, otherwise a vinyl decal of its symbol. */
function PlanetPiece({ id, theme, x, y, h, rot, point = theme.point }: { id: string; theme: Theme; x: number; y: number; h: number; rot: number; point?: GlyphName }) {
  const photo = (point === 'moon' ? 'moon' : `planet-${point}`) as StickerName;
  // Saturn is wide with its rings, so it is sized by width.
  if (photo in STICKERS) return <Sticker id={id} name={photo} p={point === 'saturn' ? { x, y, w: h * 1.3, rot } : { x, y, h: point === 'moon' ? h : h * 0.82, rot }} delay={1.2} />;
  return <Decal id={id} name={point} x={x} y={y} size={h * 0.55} rot={rot} />;
}

/** The sign as a vinyl decal, or on house pages the house number in Roman numerals. */
function Mark({ id, theme, x, y, size, rot }: { id: string; theme: Theme; x: number; y: number; size: number; rot: number }) {
  if (theme.pair) return <PlanetPiece id={id} theme={theme} point={theme.pair.b} x={x} y={y} h={size * 1.9} rot={rot} />;
  if ('sign' in theme.mark) return <Decal id={id} name={theme.mark.sign} x={x} y={y} size={size} rot={rot} />;
  return (
    <g className={v.floaty} style={{ animationDelay: '0.6s' }}>
      <g transform={`translate(${x} ${y}) rotate(${rot})`} filter={`url(#${id}-decal)`}>
        <text x="0" y={r1(size * 0.3)} textAnchor="middle" className={v.numeral} style={{ fontSize: `${r1(size * (theme.mark.roman.length > 2 ? 0.62 : 0.8))}px` }}>
          {theme.mark.roman}
        </text>
      </g>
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

/** Aspect pages: a hand drawn line from one planet to the other in the aspect's color, the aspect symbol at its peak. */
function AspectArc({ id, theme, from, to, part = 'line' }: { id: string; theme: Theme; from: [number, number]; to: [number, number]; part?: 'line' | 'glyph' }) {
  if (!theme.pair) return null;
  const [x1, y1] = from;
  const [x2, y2] = to;
  const cx = (x1 + x2) / 2;
  const cy = Math.max(26, Math.min(y1, y2) - 80);
  // The peak of the curve (t = 0.5 on the quadratic)
  const px = r1((x1 + 2 * cx + x2) / 4);
  const py = r1((y1 + 2 * cy + y2) / 4);
  // The line sits behind the stickers; the symbol is stuck on top of them.
  if (part === 'glyph') return <Decal id={id} name={theme.pair.aspect} x={px} y={py} size={44} rot={-4} color={theme.pair.color} />;
  return <path d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`} pathLength={1} className={`${v.arc} ${theme.pair.dashed ? v.arcDashed : ''}`} style={{ stroke: theme.pair.color }} />;
}

function Motif({ id, kind, theme }: { id: string; kind: SceneKind; theme: Theme }) {
  switch (kind) {
    case 'love':
      return (
        <g>
          <AspectArc id={id} theme={theme} from={[110, 120]} to={[620, 104]} />
          <PlanetPiece id={id} theme={theme} x={110} y={120} h={150} rot={-10} />
          <Sticker id={id} name="venus" p={{ x: 252, y: 160, h: 262, rot: -4 }} />
          <Sticker id={id} name="psyche" p={{ x: 466, y: 184, w: 250, rot: 5 }} delay={0.8} />
          <Mark id={id} theme={theme} x={620} y={104} size={64} rot={8} />
          <AspectArc id={id} theme={theme} from={[110, 120]} to={[620, 104]} part="glyph" />
        </g>
      );
    case 'career':
      return (
        <g>
          <AspectArc id={id} theme={theme} from={[110, 150]} to={[620, 196]} />
          <PlanetPiece id={id} theme={theme} x={110} y={150} h={170} rot={6} />
          <Sticker id={id} name="wreath" p={{ x: 370, y: 82, w: 300, rot: -3, tape: 'left' }} />
          <Sticker id={id} name="key" p={{ x: 370, y: 198, w: 330, rot: -10 }} delay={0.7} />
          <Mark id={id} theme={theme} x={620} y={196} size={64} rot={-8} />
          <AspectArc id={id} theme={theme} from={[110, 150]} to={[620, 196]} part="glyph" />
        </g>
      );
    case 'money':
      return (
        <g>
          <AspectArc id={id} theme={theme} from={[92, 104]} to={[630, 84]} />
          <PlanetPiece id={id} theme={theme} x={92} y={104} h={140} rot={-8} />
          <Sticker id={id} name="stater" p={{ x: 196, y: 214, h: 124, rot: -12 }} delay={0.5} />
          <Sticker id={id} name="casket" p={{ x: 370, y: 176, h: 200, rot: -2, tape: 'top' }} />
          <Sticker id={id} name="tetradrachm" p={{ x: 548, y: 210, h: 132, rot: 10 }} delay={0.9} />
          <Mark id={id} theme={theme} x={630} y={84} size={58} rot={10} />
          <AspectArc id={id} theme={theme} from={[92, 104]} to={[630, 84]} part="glyph" />
        </g>
      );
    case 'feelings':
      return (
        <g>
          <AspectArc id={id} theme={theme} from={[520, 98]} to={[100, 86]} />
          <PlanetPiece id={id} theme={theme} x={520} y={98} h={150} rot={-6} />
          <Sticker id={id} name="nymph" p={{ x: 300, y: 196, w: 360, rot: -3 }} />
          <Sticker id={id} name="shell" p={{ x: 600, y: 226, h: 100, rot: 12 }} delay={0.8} />
          <Mark id={id} theme={theme} x={100} y={86} size={60} rot={-8} />
          <AspectArc id={id} theme={theme} from={[520, 98]} to={[100, 86]} part="glyph" />
        </g>
      );
    case 'actions':
      return (
        <g>
          <AspectArc id={id} theme={theme} from={[100, 104]} to={[624, 130]} />
          <PlanetPiece id={id} theme={theme} x={100} y={104} h={150} rot={-12} />
          <path d="M392 78 C 460 30, 540 40, 592 96" className={v.doodle} />
          <path d="M582 84 L594 98 L576 100" className={v.doodle} />
          <Sticker id={id} name="horse" p={{ x: 320, y: 168, h: 250, rot: -3 }} />
          <Mark id={id} theme={theme} x={624} y={130} size={70} rot={6} />
          <AspectArc id={id} theme={theme} from={[100, 104]} to={[624, 130]} part="glyph" />
        </g>
      );
    case 'growth':
      return (
        <g>
          <AspectArc id={id} theme={theme} from={[124, 130]} to={[612, 118]} />
          <PlanetPiece id={id} theme={theme} x={124} y={130} h={168} rot={-6} />
          <Sticker id={id} name="peacock" p={{ x: 380, y: 160, h: 262, rot: 3 }} />
          <Mark id={id} theme={theme} x={612} y={118} size={64} rot={6} />
          <AspectArc id={id} theme={theme} from={[124, 130]} to={[612, 118]} part="glyph" />
        </g>
      );
  }
}

const SECTION_LABEL: Record<SceneKind, string> = { love: 'Love', career: 'Career', money: 'Money', feelings: 'Feelings', actions: 'Actions', growth: 'Growth' };

/** A framed celestial plate for one section, with the article's planet and sign. `strained` turns it to storm. */
export function Scene({ kind, theme, strained = false, label, section }: { kind: SceneKind; theme: Theme; strained?: boolean; label: string; section?: string }) {
  const id = `sc-${theme.slug}-${kind}${section ? `-${section.toLowerCase().replace(/[^a-z]+/g, '')}` : ''}${strained ? '-x' : ''}`;
  const seed = `${theme.slug}-${kind}`;
  return (
    <figure className={`${v.plate} ${strained ? v.storm : ''}`} style={{ ['--el' as string]: theme.color, ['--pc' as string]: theme.pc }} role="img" aria-label={label}>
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
        <Label x={34} y={H - 28} rot={-2} text={theme.title} />
        <Label x={W - 34} y={H - 26} rot={1.5} anchor="end" text={`${strained ? 'Undeveloped' : 'Developed'} · ${section ?? SECTION_LABEL[kind]}`} />
      </svg>
    </figure>
  );
}

/** The zodiac wheel (or the wheel of houses) with the point gliding round to its place: the picture for the description. */
export function OrbitWheel({ theme, index, ring = 'signs' }: { theme: Theme; index: number; ring?: 'signs' | 'houses' }) {
  const signIndex = index;
  const R = 150;
  const C = 180;
  const mid = signIndex * 30 + 15;
  // Aries starts at the left (like a chart wheel), signs run counterclockwise.
  const at = (deg: number, r: number): [number, number] => [C - r * Math.cos((deg * Math.PI) / 180), C + r * Math.sin((deg * Math.PI) / 180)];
  return (
    <figure className={v.wheel} style={{ ['--el' as string]: theme.color, ['--target' as string]: `${-mid}deg` }} aria-label={ring === 'signs' ? `The ${SIGNS[signIndex].name} part of the zodiac` : `The ${ROMAN[signIndex]} house of the chart`} role="img">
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
              {ring === 'signs' ? (
                <foreignObject x={gx - 11} y={gy - 11} width="22" height="22">
                  <Glyph name={s.key as SignKey} size={22} color={here ? 'var(--marble)' : 'currentColor'} weight={1.8} />
                </foreignObject>
              ) : (
                <text x={r1(gx)} y={r1(gy + 5)} textAnchor="middle" className={v.wheelNumeral} style={here ? { fill: 'var(--marble)' } : undefined}>
                  {ROMAN[i]}
                </text>
              )}
            </g>
          );
        })}
        <g className={v.orbit}>
          <foreignObject x={C - R + 22 + 8} y={C - 22} width="44" height="44" className={v.orbitBody}>
            <Glyph3D name={theme.point} size={44} color={theme.pc} />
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
