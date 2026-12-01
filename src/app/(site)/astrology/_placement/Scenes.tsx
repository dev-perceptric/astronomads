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

/* ---------- Illustration pieces: silhouettes, landscapes and props, drawn by hand in a 100-unit figure box ---------- */

type Pose = 'stand' | 'walk' | 'seated';
type Arms = 'down' | 'hold' | 'reach' | 'lantern' | 'hug' | 'staff';

/** A person in silhouette with a thin rim of light. Feet at (x, y); `s` is the height in pixels / 100. */
function Person({ x, y, s, facing = 1, pose = 'stand', arms = 'down', dress = false, hair = false, hood = false, rim }: { x: number; y: number; s: number; facing?: 1 | -1; pose?: Pose; arms?: Arms; dress?: boolean; hair?: boolean; hood?: boolean; rim: string }) {
  const body =
    pose === 'seated'
      ? 'M-4 -52 C-12 -44 -15 -26 -13 -8 C-12 -2 -6 0 2 0 L22 0 C24 -2 24 -6 20 -8 L16 -10 C18 -18 20 -26 16 -32 C12 -36 6 -34 4 -30 C4 -36 2 -46 -4 -52 Z'
      : pose === 'walk'
        ? 'M-5 -78 C-10 -74 -12 -62 -12 -50 C-12 -42 -12 -36 -13 -30 L-17 0 L-10 0 L-3 -30 L4 -28 L12 0 L19 0 L10 -32 C12 -40 12 -46 12 -50 C12 -62 10 -74 5 -78 Z'
        : dress
          ? 'M-5 -78 C-10 -74 -12 -62 -10 -50 L-19 -5 C-10 -1 10 -1 19 -5 L10 -50 C12 -62 10 -74 5 -78 Z M-6 -6 L-5 0 L-1 0 L-1 -6 Z M1 -6 L1 0 L5 0 L6 -6 Z'
          : 'M-5 -78 C-10 -74 -12 -62 -12 -50 C-12 -40 -10 -30 -9 -18 L-8 0 L-2 0 L-1 -30 L1 -30 L2 0 L8 0 L9 -18 C10 -30 12 -40 12 -50 C12 -62 10 -74 5 -78 Z';
  const head = pose === 'seated' ? { cx: 1, cy: -60 } : { cx: 0, cy: -87 };
  const arm = {
    down: 'M8 -72 C12 -60 12 -50 10 -42',
    hold: 'M8 -72 C14 -62 20 -56 27 -53',
    reach: 'M8 -72 C16 -70 24 -72 32 -78',
    lantern: 'M8 -72 C14 -64 20 -60 26 -58',
    hug: 'M0 -48 C6 -40 10 -34 15 -30',
    staff: 'M8 -72 C14 -66 18 -60 22 -56',
  }[arms];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} className={v.person} style={{ ['--rim' as string]: rim }}>
      {hood && <path d="M-6 -80 C-16 -70 -22 -40 -28 -4 L10 -4 C10 -30 10 -60 6 -80 Z" className={v.cloak} />}
      {hair && <path transform={`translate(${head.cx} ${head.cy + 87})`} d="M-6 -93 C0 -99 8 -95 7 -87 C6 -85 4 -85 2 -87 C-2 -85 -5 -80 -6 -68 C-8 -64 -11 -68 -11 -76 C-11 -85 -9 -91 -6 -93 Z" />}
      <path d={body} />
      {pose !== 'seated' && <rect x="-2.2" y="-82" width="4.4" height="6" />}
      {hood ? <path d="M-8 -86 C-8 -99 9 -99 8 -88 C7 -82 1 -80 -8 -79 Z" /> : <ellipse cx={head.cx} cy={head.cy} rx="6.6" ry="7.6" />}
      <path d={arm} className={v.limb} />
      {pose !== 'seated' && arms !== 'down' && <path d="M-8 -72 C-12 -60 -12 -50 -10 -42" className={v.limb} />}
    </g>
  );
}

/** Fine stipple dots inside a shape: the engraved shading of the plates. */
function Shade({ id, d, box, n, seed, color }: { id: string; d: string; box: [number, number, number, number]; n: number; seed: string; color: string }) {
  const r = seeded(seed);
  const [bx, by, bw, bh] = box;
  return (
    <g clipPath={`url(#${id})`}>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      {Array.from({ length: n }, (_, i) => {
        // Denser toward the bottom right: light comes from the top left.
        const u = Math.sqrt(r());
        const w = Math.sqrt(r());
        return <circle key={i} cx={r1(bx + u * bw)} cy={r1(by + w * bh)} r={r1(0.5 + r() * 0.8)} fill={color} opacity={r1(0.25 + r() * 0.5)} />;
      })}
    </g>
  );
}

/** A curling vine with leaves for the card corners. Drawn for the top left, mirrored for the rest. */
function CornerVine({ x, y, sx, sy, color }: { x: number; y: number; sx: 1 | -1; sy: 1 | -1; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`} className={v.vineCorner} style={{ ['--vc' as string]: color }}>
      <path d="M0 0 C 26 2, 44 14, 48 36 C 50 48, 42 56, 34 52 C 28 49, 30 40, 37 41" className={v.vineStem} />
      <path d="M0 0 C 2 22, 12 38, 30 46" className={v.vineStem} />
      <path d="M20 4 C 24 -1, 30 -2, 33 1 C 29 5, 24 6, 20 4 Z" className={v.vineLeaf} />
      <path d="M44 24 C 50 22, 54 26, 53 30 C 49 30, 46 28, 44 24 Z" className={v.vineLeaf} />
      <path d="M4 22 C -1 25, -1 31, 2 33 C 5 30, 5 26, 4 22 Z" className={v.vineLeaf} />
      <path d="M17 37 C 15 42, 18 47, 22 47 C 22 43, 20 39, 17 37 Z" className={v.vineLeaf} />
      <circle cx="37" cy="41" r="2.2" className={v.vineBud} />
    </g>
  );
}

/** A rose: spiral petals in the planet's color. */
function Rose({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className={v.rose} style={{ ['--rc' as string]: color }}>
      <path d="M0 -10 C 9 -10, 12 -2, 10 4 C 7 11, -5 12, -9 5 C -12 -1, -8 -9, 0 -10 Z" className={v.petalOuter} />
      <path d="M-1 -6 C 5 -7, 8 -2, 6 3 C 4 7, -4 7, -6 2 C -7 -2, -5 -5, -1 -6 Z" className={v.petal} />
      <path d="M0 -3 C 3 -3, 4 0, 2 2 C 0 4, -3 3, -3 0 C -3 -2, -2 -3, 0 -3 Z" className={v.petalCore} />
      <path d="M-4 9 C -10 16, -16 18, -22 16 C -18 12, -12 10, -4 9 Z" className={v.vineLeaf} />
    </g>
  );
}

function Motif({ id, kind, theme, seed }: { id: string; kind: SceneKind; theme: Theme; seed: string }) {
  const r = seeded(seed + kind);
  const cx = W / 2;
  const rim = theme.pcLight;
  switch (kind) {
    case 'love':
      return (
        <g>
          <circle cx={cx} cy={92} r="120" fill={`url(#${id}-rose)`} className={v.halo} />
          {/* The two medallions meet like an eclipse above the couple. */}
          <Medallion id={id} theme={theme} x={cx - 30} y={70} r={32} showSign={false} />
          <g transform={`translate(${cx + 30} 70)`}>
            <circle r="32" className={v.satDisc} style={{ fillOpacity: 0.8 }} />
            <circle r="26" className={v.ringThin} />
            <GlyphAt name={theme.sign} x={0} y={0} size={36} color={theme.elLight} weight={1.6} />
          </g>
          <path d={`M${cx - 74} 128 C ${cx - 40} 108, ${cx + 40} 108, ${cx + 74} 128`} className={v.starArc} />
          <Person x={cx - 44} y={250} s={1.22} pose="stand" arms="hold" rim={rim} />
          <Person x={cx + 44} y={250} s={1.18} facing={-1} pose="stand" arms="hold" dress hair rim={rim} />
          <circle cx={cx} cy={185} r="5" className={v.touch} />
          <Rose x={92} y={232} s={1.6} color="var(--p-venus)" />
          <Rose x={128} y={248} s={1.1} color="var(--p-venus)" />
          <Rose x={W - 96} y={236} s={1.5} color="var(--p-venus)" />
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i} transform={`translate(${r1(170 + r() * 380)} ${r1(150 + r() * 70)}) scale(${r1(0.35 + r() * 0.4)})`}>
              <path d={HEART} className={v.riseHeart} style={{ animationDelay: `${r1(r() * 6)}s`, fill: i % 2 ? theme.pcLight : 'var(--p-venus)' }} />
            </g>
          ))}
        </g>
      );
    case 'career': {
      const peak = 'M250 252 L330 170 L352 182 L392 128 L414 140 L460 74 L486 104 L506 96 L560 172 L582 164 L660 252 Z';
      return (
        <g>
          <path d="M90 252 L170 196 L214 210 L268 168 L330 252 Z" className={v.farHill} />
          <path d={peak} fill={`url(#${id}-rock)`} />
          <Shade id={`${id}-sh`} d={peak} box={[250, 74, 410, 178]} n={320} seed={seed + 'm'} color="var(--void)" />
          <path d="M440 98 L460 74 L486 104 L474 100 L466 110 L456 98 Z" className={v.snow} />
          <path d="M290 250 C 340 232, 330 214, 380 204 S 430 170, 410 160 S 450 128, 456 104" className={v.trail} />
          <Person x={438} y={136} s={0.34} pose="walk" arms="staff" rim={rim} />
          <path d="M447 117 L452 136" className={v.staff} />
          <path d="M460 74 V 34" className={v.pole} />
          <path d="M460 34 C 474 30, 486 40, 500 36 L 500 56 C 486 60, 474 50, 460 54 Z" className={v.flag} fill={`url(#${id}-flag)`} />
          <GlyphAt name={theme.sign} x={481} y={45} size={16} color="var(--void)" weight={2} />
          <Medallion id={id} theme={theme} x={180} y={96} r={34} showSign={false} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = ((i * 30 - 90) * Math.PI) / 180;
            return <line key={i} x1={r1(180 + Math.cos(a) * 56)} y1={r1(96 + Math.sin(a) * 56)} x2={r1(180 + Math.cos(a) * (i % 2 ? 64 : 72))} y2={r1(96 + Math.sin(a) * (i % 2 ? 64 : 72))} className={v.ray} style={{ animationDelay: `${i * 0.1}s` }} />;
          })}
        </g>
      );
    }
    case 'money': {
      const box = `M${cx - 78} 196 L${cx + 78} 196 L${cx + 72} 252 L${cx - 72} 252 Z`;
      return (
        <g>
          <path d={`M${cx - 40} 120 L${cx + 40} 120 L${cx + 120} 252 L${cx - 120} 252 Z`} fill={`url(#${id}-beam)`} className={v.beam} />
          <Medallion id={id} theme={theme} x={cx} y={70} r={32} showSign={false} />
          <ellipse cx={cx} cy={196} rx="74" ry="16" fill={`url(#${id}-glow)`} className={v.halo} />
          {/* Lid, tipped open */}
          <path d={`M${cx - 80} 194 L${cx - 86} 150 C ${cx - 70} 118, ${cx + 70} 118, ${cx + 86} 150 L${cx + 80} 194 Z`} className={v.wood} />
          <path d={`M${cx - 74} 186 L${cx - 79} 152 C ${cx - 64} 126, ${cx + 64} 126, ${cx + 79} 152 L${cx + 74} 186 Z`} fill={`url(#${id}-glow)`} opacity="0.55" />
          {[-52, 52].map((dx) => (
            <path key={`lb${dx}`} d={`M${cx + dx - 6} 194 L${cx + dx * 1.08 - 6} 133 L${cx + dx * 1.08 + 6} 131 L${cx + dx + 6} 194 Z`} className={v.band} />
          ))}
          {Array.from({ length: 16 }, (_, i) => (
            <ellipse key={i} cx={r1(cx - 60 + r() * 120)} cy={r1(190 + r() * 10)} rx="9" ry="3.4" fill={`url(#${id}-coin)`} className={v.coinEdge} />
          ))}
          <path d={box} className={v.wood} />
          <Shade id={`${id}-sh`} d={box} box={[cx - 78, 196, 156, 56]} n={120} seed={seed + 'c'} color="var(--void)" />
          {[-52, 52].map((dx) => (
            <rect key={dx} x={cx + dx - 6} y="196" width="12" height="56" className={v.band} />
          ))}
          <rect x={cx - 78} y="192" width="156" height="8" className={v.band} />
          <g transform={`translate(${cx} 222)`}>
            <circle r="15" className={v.lock} />
            <GlyphAt name={theme.sign} x={0} y={0} size={18} color="var(--void)" weight={2} />
          </g>
          {Array.from({ length: 6 }, (_, i) => (
            <g key={`f${i}`} transform={`translate(${r1(cx - 70 + r() * 140)} 180)`}>
              <g className={v.coinRise} style={{ animationDelay: `${r1(i * 0.9)}s` }}>
                <circle r="9" fill={`url(#${id}-coin)`} className={v.coinEdge} />
                <GlyphAt name={theme.sign} x={0} y={0} size={10} color="color-mix(in oklch, var(--p-sun), black 50%)" weight={1.5} />
              </g>
            </g>
          ))}
          {[[cx - 110, 252], [cx + 110, 252]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${i ? -1 : 1} 1)`}>
              <path d="M0 0 C -4 -20, 6 -36, 0 -56" className={v.vineStem} style={{ ['--vc' as string]: theme.elLight }} />
              <path d="M0 -20 C -12 -22, -16 -32, -14 -38 C -6 -34, -2 -28, 0 -20 Z M0 -36 C 10 -38, 16 -48, 14 -54 C 6 -50, 2 -44, 0 -36 Z" className={v.vineLeaf} style={{ ['--vc' as string]: theme.elLight }} />
            </g>
          ))}
        </g>
      );
    }
    case 'feelings': {
      const rock = 'M120 252 C 120 232, 146 220, 176 222 C 210 220, 236 230, 244 252 Z';
      return (
        <g>
          <Medallion id={id} theme={theme} x={500} y={92} r={40} signAngle={160} />
          <path d={`M470 222 L530 222 L560 320 L440 320 Z`} fill={`url(#${id}-path)`} className={v.reflect} />
          <rect x="0" y="221" width={W} height="1.5" className={v.horizon} />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={500} cy={240} rx="60" ry="8" className={v.rippleRing} style={{ animationDelay: `${i * 1.4}s` }} />
          ))}
          <path d={rock} fill={`url(#${id}-rock)`} />
          <Shade id={`${id}-sh`} d={rock} box={[120, 220, 124, 32]} n={110} seed={seed + 'r'} color="var(--void)" />
          <Person x={168} y={224} s={1.05} pose="seated" arms="hug" hair rim={rim} />
          {[100, 108, 252, 258, 264].map((x, i) => (
            <path key={x} d={`M${x} 252 C ${x + 2} 236, ${x - 2} 222, ${x + (i % 2 ? 6 : -4)} 206`} className={v.reed} style={{ animationDelay: `${i * 0.3}s` }} />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <circle key={i} cx={r1(240 + r() * 200)} cy={r1(120 + r() * 80)} r="1.6" className={v.firefly} style={{ animationDelay: `${r1(r() * 4)}s` }} />
          ))}
        </g>
      );
    }
    case 'actions': {
      const road = `M150 320 C 230 270, 330 250, 420 220 C 470 204, 520 190, 566 176 L 574 178 C 530 194, 490 212, 450 232 C 370 270, 300 296, 290 320 Z`;
      return (
        <g>
          <path d={road} fill={`url(#${id}-road)`} />
          <Shade id={`${id}-sh`} d={road} box={[150, 176, 424, 144]} n={140} seed={seed + 'd'} color="var(--void)" />
          <path d="M80 70 C 220 40, 330 50, 420 74" stroke={`url(#${id}-tail)`} className={v.tail} />
          <Medallion id={id} theme={theme} x={444} y={80} r={30} showSign={false} />
          <g transform="translate(570 160)">
            {[0, 1, 2].map((i) => (
              <circle key={i} r={18 + i * 9} className={v.target} style={{ animationDelay: `${i * 0.45}s` }} />
            ))}
            <circle r="17" className={v.satDisc} />
            <GlyphAt name={theme.sign} x={0} y={0} size={20} color={theme.elLight} weight={1.8} />
          </g>
          <Person x={236} y={272} s={1.24} pose="walk" arms="lantern" hood rim={rim} />
          <g transform="translate(270 199)">
            <circle r="26" fill={`url(#${id}-glow)`} className={v.halo} />
            <path d="M0 -14 V -9" className={v.staff} />
            <path d="M-6 -9 H6 L5 7 H-5 Z" className={v.lantern} />
            <circle r="3.4" cy="-1" className={v.flameDot} />
          </g>
        </g>
      );
    }
    case 'growth': {
      const trunk = `M${cx - 14} 244 C ${cx - 10} 220, ${cx - 16} 190, ${cx - 6} 160 L ${cx + 6} 160 C ${cx + 14} 190, ${cx + 10} 220, ${cx + 16} 244 Z`;
      const leaves = Array.from({ length: 150 }, () => {
        const a = r() * Math.PI * 2;
        const d = Math.sqrt(r());
        return [r1(cx + Math.cos(a) * d * 150), r1(110 + Math.sin(a) * d * 64), r1(r() * 180), r1(4 + r() * 5), r1(r())] as const;
      });
      return (
        <g>
          <path d={`M${cx - 130} 256 C ${cx - 80} 230, ${cx + 80} 230, ${cx + 130} 256 Z`} fill={`url(#${id}-rock)`} />
          <Shade id={`${id}-isl`} d={`M${cx - 130} 256 C ${cx - 80} 230, ${cx + 80} 230, ${cx + 130} 256 Z`} box={[cx - 130, 230, 260, 26]} n={90} seed={seed + 'i'} color="var(--void)" />
          {[[-2, 0, -60, -46], [0, 0, 70, -40], [0, 0, -30, -70], [0, 0, 36, -76]].map(([, , dx, dy], i) => (
            <path key={i} d={`M${cx} 168 C ${cx + dx * 0.3} ${168 + dy * 0.6}, ${cx + dx * 0.7} ${168 + dy * 0.9}, ${cx + dx} ${168 + dy}`} className={v.branch} />
          ))}
          <path d={trunk} className={v.trunk} />
          <Shade id={`${id}-sh`} d={trunk} box={[cx - 16, 160, 32, 94]} n={70} seed={seed + 't'} color="var(--void)" />
          {[-1, 1].map((sx) => (
            <path key={sx} d={`M${cx + sx * 12} 242 C ${cx + sx * 30} 246, ${cx + sx * 50} 248, ${cx + sx * 76} 252`} className={v.root} />
          ))}
          <g className={v.canopy}>
            {leaves.map(([x, y, rot, size, tone], i) => (
              <ellipse key={i} cx={x} cy={y} rx={size} ry={size * 0.45} transform={`rotate(${rot} ${x} ${y})`} fill={tone > 0.9 ? GOLD : tone > 0.45 ? theme.elLight : `color-mix(in oklch, ${theme.elLight}, white 30%)`} opacity={tone > 0.9 ? 0.95 : 0.8} />
            ))}
          </g>
          <Medallion id={id} theme={theme} x={cx} y={104} r={32} signAngle={20} />
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i} transform={`translate(${r1(cx - 120 + r() * 240)} 140)`}>
              <ellipse rx="4.5" ry="2" className={v.fallLeaf} style={{ animationDelay: `${r1(r() * 7)}s`, fill: theme.elLight }} />
            </g>
          ))}
        </g>
      );
    }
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
          <Sky id={id} seed={seed} strained={strained} />
          <Ground id={id} element={theme.element} seed={seed} />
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
          <CornerVine x={16} y={16} sx={1} sy={1} color={theme.elLight} />
          <CornerVine x={W - 16} y={16} sx={-1} sy={1} color={theme.elLight} />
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
