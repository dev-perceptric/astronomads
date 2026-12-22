// Draws the engraved ornament for brand pages into public/ornaments/: frames (cut into nine by CSS
// border-image), the crests that sit on them, button plaques and the section divider.
// Run: node scripts/ornaments.mjs
import { mkdirSync, writeFileSync } from 'node:fs';

const OUT = 'public/ornaments';
mkdirSync(OUT, { recursive: true });
const f = (n) => (Math.round(n * 10) / 10).toString();
const TAU = Math.PI * 2;

/** A pen stroke that swells and thins: a filled outline around a line of points. */
function pen(pts, width) {
  const L = [], R = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const n = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d];
    const w = width(i / (pts.length - 1)) / 2;
    L.push([p[0] + n[0] * w, p[1] + n[1] * w]);
    R.push([p[0] - n[0] * w, p[1] - n[1] * w]);
  });
  return 'M' + [...L, ...R.reverse()].map((p) => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z';
}
const bez = (a, b, c, d, n = 14) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t;
    return [0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]);
  });
const dot = (x, y, r) => `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;

/** A stem that leaves `from` along `dir` and winds into a volute around `c`. */
function volute(from, dir, c, R, start, turns, spin, w = 2.6) {
  const s = [c[0] + R * Math.cos(start), c[1] + R * Math.sin(start)];
  const t = [-spin * Math.sin(start), spin * Math.cos(start)];
  const k = Math.hypot(s[0] - from[0], s[1] - from[1]) * 0.42;
  const pts = bez(from, [from[0] + dir[0] * k, from[1] + dir[1] * k], [s[0] - t[0] * k, s[1] - t[1] * k], s);
  const n = Math.round(turns * 26);
  for (let i = 1; i <= n; i++) {
    const q = i / n, r = R * (1 - q) ** 0.85 * 0.86 + R * 0.14, a = start + spin * q * turns * TAU;
    pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]);
  }
  const e = pts[pts.length - 1];
  return pen(pts, (q) => 0.7 + w * Math.sin(Math.min(1, q * 1.25) * Math.PI * 0.62) * (1 - q * 0.55)) + dot(e[0], e[1], w * 0.72);
}
/** A leaf from a base point, `len` long at angle `a`, curling to one side. */
function leaf(x, y, a, len, fat = 0.3, curl = 0) {
  const P = (u, v) => [x + Math.cos(a) * u - Math.sin(a) * v, y + Math.sin(a) * u + Math.cos(a) * v];
  const p = (u, v) => P(u, v).map(f).join(' ');
  const w = len * fat, c = curl * len;
  return `M${p(0, 0)}C${p(len * 0.2, -w)} ${p(len * 0.68, -w * 0.9 + c * 0.4)} ${p(len, c)}C${p(len * 0.72, w * 0.75 + c * 0.4)} ${p(len * 0.24, w)} ${p(0, 0)}Z`;
}
const star = (x, y, s, n = 4, inner = 0.2, turn = 0) =>
  'M' + Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 ? s * inner : s, a = turn - Math.PI / 2 + (i * Math.PI) / n;
    return `${f(x + r * Math.cos(a))} ${f(y + r * Math.sin(a))}`;
  }).join('L') + 'Z';
const sunRays = (x, y, r0, r1, n) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * TAU, h = (TAU / n) * 0.3, to = i % 2 ? r0 + (r1 - r0) * 0.6 : r1;
  return `M${f(x + r0 * Math.cos(a - h))} ${f(y + r0 * Math.sin(a - h))}L${f(x + to * Math.cos(a))} ${f(y + to * Math.sin(a))}L${f(x + r0 * Math.cos(a + h))} ${f(y + r0 * Math.sin(a + h))}Z`;
}).join('');

const INKS = {
  gilt: { ink: '#d9bb80', light: '#f6e7c3', ground: '#10132a' },
  bronze: { ink: '#8f6b34', light: '#b58f52', ground: '#f5f3f8' },
};

/** One corner (upper left), drawn once below its diagonal and once above. */
function cornerLarge({ ink, light }) {
  const half = [
    volute([128, 21], [-1, 0], [73, 41], 17, -Math.PI / 2, 1.7, -1, 3.2),
    volute([92, 24], [1, 0.25], [112, 39], 9.5, -Math.PI / 2, 1.5, 1, 2.2),
    volute([52, 40], [0.8, 0.9], [90, 62], 8, Math.PI * 0.6, 1.35, -1, 1.9),
    leaf(126, 22, 0.42, 22, 0.24, 0.12), leaf(134, 21, 0.1, 15, 0.26, 0.1),
    leaf(88, 25, 2.2, 13, 0.3, -0.2), leaf(101, 48, 1.15, 13, 0.3, 0.2), leaf(60, 55, 0.98, 20, 0.24, -0.22),
  ].join('');
  const bright = [leaf(44, 44, 0.42, 34, 0.17, -0.1), leaf(42, 42, 0.1, 22, 0.2, -0.2), dot(140, 30, 1.6), dot(99, 62, 1.7), dot(81, 73, 1.5)].join('');
  const rules = 'M170 6H50A44 44 0 0 1 6 50V170';
  return `
    <path d="${rules}" fill="none" stroke="${ink}" stroke-width="2.4"/>
    <path d="M170 21H128M21 170V128" fill="none" stroke="${ink}" stroke-width="1"/>
    <path d="M54 11.5A48 48 0 0 1 11.5 54" fill="none" stroke="${light}" stroke-width="0.9"/>
    <g fill="${ink}"><path d="${half}"/><path transform="matrix(0 1 1 0 0 0)" d="${half}"/></g>
    <g fill="${light}"><path d="${bright}"/><path transform="matrix(0 1 1 0 0 0)" d="${bright}"/>
      <path d="${leaf(42, 42, Math.PI / 4, 50, 0.16)}${dot(84, 84, 2)}${star(94, 94, 7)}"/></g>
    <g fill="${light}"><path d="${sunRays(20, 20, 8.6, 17, 16)}${dot(20, 20, 2)}"/></g>
    <circle cx="20" cy="20" r="6.6" fill="none" stroke="${light}" stroke-width="1.3"/>`;
}
function cornerSmall({ ink, light }) {
  const half = [
    volute([62, 10], [-1, 0], [34, 20], 9, -Math.PI / 2, 1.6, -1, 2),
    leaf(58, 10.5, 0.45, 12, 0.26, 0.12), leaf(43, 24, 0.9, 10, 0.3, 0.2),
  ].join('');
  return `
    <path d="M84 3.5H25A21.5 21.5 0 0 1 3.5 25V84" fill="none" stroke="${ink}" stroke-width="1.7"/>
    <path d="M84 10H60M10 84V60" fill="none" stroke="${ink}" stroke-width="0.8"/>
    <g fill="${ink}"><path d="${half}"/><path transform="matrix(0 1 1 0 0 0)" d="${half}"/></g>
    <path fill="${light}" d="${leaf(20, 20, Math.PI / 4, 22, 0.2)}${leaf(21, 20, 0.3, 14, 0.22, -0.1)}${leaf(20, 21, Math.PI / 2 - 0.3, 14, 0.22, 0.1)}${star(9.5, 9.5, 7, 8, 0.45)}${dot(39, 39, 1.3)}"/>`;
}
/** Nine-slice frame: four mirrored corners and one beaded tile on each side. */
function frame(name, tone, corner, slice, tile, edge) {
  const S = slice * 2 + tile, c = corner(tone), e = edge(tone, slice, tile);
  const put = (inner) => ['', `translate(${S} 0) scale(-1 1)`, `translate(0 ${S}) scale(1 -1)`, `translate(${S} ${S}) scale(-1 -1)`].map((t) => `<g transform="${t}">${inner}</g>`).join('');
  const clip = `<clipPath id="c"><path d="M0 0H${slice}V${slice}H0Z"/></clipPath>`;
  const sides = ['', `translate(0 ${S}) scale(1 -1)`, 'matrix(0 1 1 0 0 0)', `translate(${S} 0) matrix(0 1 -1 0 0 0)`].map((t) => `<g transform="${t}">${e}</g>`).join('');
  writeFileSync(`${OUT}/${name}.svg`, svg(S, S, `<defs>${clip}</defs>${put(`<g clip-path="url(#c)">${c}</g>`)}${sides}`));
}
const svg = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner.replace(/\n\s*/g, '')}</svg>\n`;

const edgeLarge = ({ ink, light }, s, t) =>
  `<path d="M${s} 6h${t}" stroke="${ink}" stroke-width="2.4"/><path d="M${s} 21h${t}" stroke="${ink}" stroke-width="1"/><path fill="${light}" d="${[0, 1].map((i) => dot(s + t * (0.25 + i * 0.5), 13.5, i ? 1.1 : 2)).join('')}"/>`;
const edgeSmall = ({ ink, light }, s, t) =>
  `<path d="M${s} 3.5h${t}" stroke="${ink}" stroke-width="1.7"/><path d="M${s} 10h${t}" stroke="${ink}" stroke-width="0.8"/><path fill="${light}" d="${dot(s + t / 2, 6.9, 1)}"/>`;

/** The crest on top of a frame (a crescent cradling a star) and the sun at its foot. */
function crest(name, { ink, light, ground }) {
  const side = [
    volute([20, 26], [1, -0.1], [54, 17], 12, Math.PI / 2, 1.6, -1, 3), volute([60, 30], [1, 0.2], [84, 23], 7, Math.PI / 2, 1.4, -1, 2.1),
    leaf(66, 30, 0.12, 40, 0.13, -0.06), leaf(40, 30, 0.35, 22, 0.24, 0.1), leaf(86, 30, -0.1, 30, 0.14, 0),
  ].join('');
  writeFileSync(`${OUT}/crest-${name}.svg`, svg(260, 64, `<g transform="translate(130 0)">
    <path d="M-27 40A27 27 0 1 1 27 40Z" fill="${ground}"/>
    <g fill="${ink}"><path d="${side}"/><path transform="scale(-1 1)" d="${side}"/></g>
    <circle cy="29" r="24" fill="${ground}" stroke="${ink}" stroke-width="1.4"/>
    <path fill="${light}" d="M10.500 13.500A17 17 0 1 0 10.500 44.500A14.200 14.200 0 1 1 10.500 13.500Z"/>
    <path fill="${light}" d="${star(6, 29, 9)}${sunRays(0, 29, 25.5, 32, 28)}"/></g>`));
  writeFileSync(`${OUT}/foot-${name}.svg`, svg(180, 44, `<g transform="translate(90 22)"><circle r="18" fill="${ground}"/>
    <g fill="${ink}">${[1, -1].map((m) => `<path transform="scale(${m} 1)" d="${leaf(19, 0, -0.32, 26, 0.2, 0.16)}${leaf(19, 0, 0.32, 26, 0.2, -0.16)}${leaf(20, 0, 0, 44, 0.09)}${dot(68, 0, 2)}${dot(75, 0, 1.3)}"/>`).join('')}</g>
    <path fill="${light}" d="${sunRays(0, 0, 9, 17.5, 20)}${dot(0, 0, 2.4)}"/><circle r="6.500" fill="none" stroke="${light}" stroke-width="1.3"/></g>`));
}
/** A ring of rays to set a symbol in. */
const sunburst = ({ ink, light }) => svg(200, 200, `<g transform="translate(100 100)"><path fill="${ink}" d="${sunRays(0, 0, 66, 98, 32)}"/><circle r="62" fill="none" stroke="${ink}" stroke-width="1.4"/><circle r="56" fill="none" stroke="${light}" stroke-width="1.6" stroke-dasharray="0.1 8.800" stroke-linecap="round"/></g>`);
/** A button plaque with scooped corners and a fine inner line. */
function plaque(name, fill, line, opacity = 1) {
  const S = 72, r = 11, sh = (d, q) => `M${d + q} ${d}H${S - d - q}A${q} ${q} 0 0 0 ${S - d} ${d + q}V${S - d - q}A${q} ${q} 0 0 0 ${S - d - q} ${S - d}H${d + q}A${q} ${q} 0 0 0 ${d} ${S - d - q}V${d + q}A${q} ${q} 0 0 0 ${d + q} ${d}Z`;
  writeFileSync(`${OUT}/plaque-${name}.svg`, svg(S, S, `<path d="${sh(0.75, r)}" fill="${fill}" fill-opacity="${opacity}" stroke="${line}" stroke-width="1.3"/><path d="${sh(5, r - 0.5)}" fill="none" stroke="${line}" stroke-width="0.7" stroke-opacity="0.75"/><path fill="${line}" d="${[[3.6, 3.6], [S - 3.6, 3.6], [3.6, S - 3.6], [S - 3.6, S - 3.6]].map(([x, y]) => dot(x, y, 1.7)).join('')}"/>`));
}
/** The carved window around a report: a beaded arch, a sun keystone, leafed capitals and corner scrolls. */
function arch({ ink, light, ground }) {
  const W = 500, H = 600, line = (d) => `M${d} ${H - d}V250A${250 - d} ${250 - d} 0 0 1 ${W - d} 250V${H - d}Z`;
  const beads = Array.from({ length: 45 }, (_, i) => { const a = Math.PI + (i / 44) * Math.PI; return dot(250 + 233 * Math.cos(a), 250 + 233 * Math.sin(a), i % 2 ? 1.2 : 2.2); }).join('')
    + Array.from({ length: 21 }, (_, i) => dot(17, 266 + i * 15, i % 2 ? 1.2 : 2.2) + dot(W - 17, 266 + i * 15, i % 2 ? 1.2 : 2.2)).join('');
  const foot = [volute([128, H - 34], [-1, 0], [72, H - 58], 19, Math.PI / 2, 1.7, 1, 3.4), volute([92, H - 36], [1, -0.2], [118, H - 54], 11, Math.PI / 2, 1.5, -1, 2.4),
    leaf(130, H - 34, -0.25, 40, 0.18, -0.1), leaf(34, H - 34, -0.5, 36, 0.2, 0.1)].join('');
  const footUp = [volute([34, H - 128], [0, 1], [58, H - 78], 13, Math.PI, 1.5, -1, 2.6), leaf(35, H - 126, -1.35, 40, 0.18, 0.1), leaf(34, H - 36, -1.05, 38, 0.2, -0.1)].join('');
  const cap = [leaf(34, 262, -1.2, 46, 0.2, 0.1), leaf(34, 262, 1.2, 46, 0.2, -0.1), leaf(34, 262, -0.55, 32, 0.24, 0.12), leaf(34, 262, 0.55, 32, 0.24, -0.12), leaf(34, 262, 0, 38, 0.2)].join('');
  const top = [volute([262, 36], [1, 0.1], [306, 58], 15, -Math.PI / 2 - 0.4, 1.6, 1, 3.2), volute([310, 46], [1, 0.3], [346, 72], 10, -Math.PI / 2, 1.5, 1, 2.4), leaf(352, 64, 0.62, 44, 0.17, -0.06), leaf(290, 40, 0.3, 26, 0.22, 0.1)].join('');
  const both = (d) => `<path d="${d}"/><path transform="translate(${W} 0) scale(-1 1)" d="${d}"/>`;
  writeFileSync(`${OUT}/arch-gilt.svg`, svg(W, H, `<g fill="none" stroke="${ink}"><path stroke-width="3" d="${line(5)}"/><path stroke-width="1.200" d="${line(29)}"/><path stroke-width="0.800" d="${line(35)}"/></g>
    <g fill="${ink}">${both(foot + footUp + top)}</g><g fill="${light}"><path d="${beads}"/>${both(cap + dot(34, 262, 5))}</g>
    <circle cx="250" cy="34" r="30" fill="${ground}" stroke="${ink}" stroke-width="2"/><path fill="${light}" d="${sunRays(250, 34, 11, 25, 20)}${dot(250, 34, 3)}"/><circle cx="250" cy="34" r="8.200" fill="none" stroke="${light}" stroke-width="1.600"/>`));
}
arch(INKS.gilt);
for (const [name, tone] of Object.entries(INKS)) {
  frame(`frame-${name}`, tone, cornerLarge, 156, 24, edgeLarge);
  frame(`frame-small-${name}`, tone, cornerSmall, 72, 14, edgeSmall);
  crest(name, tone);
}
writeFileSync(`${OUT}/sunburst-gilt.svg`, sunburst(INKS.gilt));
writeFileSync(`${OUT}/sunburst-bronze.svg`, sunburst(INKS.bronze));
plaque('astral', '#4a41cf', '#f0dcae');
plaque('moon', '#f3ecdc', '#8f6b34');
plaque('night', '#11142c', '#d9bb80');
plaque('clear', '#ffffff', '#8f6b34', 0.35);
