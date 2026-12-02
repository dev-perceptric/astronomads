// How common each natal aspect is, for the "How common" fact on aspect pages, and which aspects can never
// happen in one birth chart. Samples the sky every 6 hours from 1900 to 2025 with astronomy-engine (the same
// engine as src/lib/astro) and counts how often each pair of points is within orb of each aspect.
// Writes src/data/aspect-stats.json. src/lib/aspects/aspects.test.ts checks the result and the node math.
//   node scripts/aspect-stats.mjs        (about a minute)
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as A from 'astronomy-engine';

const DEG = Math.PI / 180;
const norm = (x) => ((x % 360) + 360) % 360;
export const BODIES = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
const ENGINE = { sun: 'Sun', moon: 'Moon', mercury: 'Mercury', venus: 'Venus', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune', pluto: 'Pluto' };
// Same angles and orbs as src/lib/aspects/meta.ts.
export const ASPECTS = { conjunction: [0, 8], sextile: [60, 4], square: [90, 6], trine: [120, 6], opposition: [180, 7], quintile: [72, 2], biquintile: [144, 2] };
const SLUG = { conjunction: 'conjunct', sextile: 'sextile', square: 'square', trine: 'trine', opposition: 'opposite', quintile: 'quintile', biquintile: 'biquintile' };

export const lonOf = (body, date) => (body === 'moon' ? A.EclipticGeoMoon(date).lon : A.Ecliptic(A.GeoVector(ENGINE[body], date, true)).elon);

/** The Moon's true North Node, as trueNode in src/lib/astro/chart.ts. */
export function trueNodeAt(date) {
  const st = A.GeoMoonState(date);
  const rot = A.Rotation_EQJ_ECT(date);
  const r = A.RotateVector(rot, new A.Vector(st.x, st.y, st.z, st.t));
  const v = A.RotateVector(rot, new A.Vector(st.vx, st.vy, st.vz, st.t));
  const hx = r.y * v.z - r.z * v.y;
  const hy = r.z * v.x - r.x * v.z;
  return norm(Math.atan2(hx, -hy) / DEG);
}

export const separation = (x, y) => {
  const d = Math.abs(norm(x - y));
  return d > 180 ? 360 - d : d;
};

/** Widest separation seen for each pair, for the never pages (Mercury stays within about 28° of the Sun). */
export const widest = {};

/** Share of moments between two dates when each pair is within orb of each aspect. */
export function shares(from, to, stepHours) {
  const pts = [...BODIES, 'nnode'];
  const counts = {};
  let n = 0;
  for (let t = from.getTime(); t < to.getTime(); t += stepHours * 3600000) {
    const d = new Date(t);
    const lon = Object.fromEntries(BODIES.map((b) => [b, lonOf(b, d)]));
    lon.nnode = trueNodeAt(d);
    n++;
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++) {
        const key = `${pts[i]}|${pts[j]}`;
        const c = (counts[key] ??= Object.fromEntries(Object.keys(ASPECTS).map((k) => [k, 0])));
        const sep = separation(lon[pts[i]], lon[pts[j]]);
        if (sep > (widest[key] ?? 0)) widest[key] = sep;
        for (const [k, [angle, orb]] of Object.entries(ASPECTS)) if (Math.abs(sep - angle) <= orb) c[k]++;
      }
  }
  return Object.fromEntries(Object.entries(counts).map(([k, c]) => [k, Object.fromEntries(Object.entries(c).map(([a, x]) => [a, Math.round((x / n) * 1e5) / 1e5]))]));
}

/** Which aspects the Ascendant and Midheaven can make with each other between 60°S and 60°N, and how far apart they get. */
export const ascMcRange = [180, 0];
export function ascMcAspects() {
  const eps = 23.44 * DEG;
  const found = new Set();
  for (let lat = -60; lat <= 60; lat += 1)
    for (let ramc = 0; ramc < 360; ramc += 0.5) {
      const r = ramc * DEG;
      const mc = norm(Math.atan2(Math.sin(r), Math.cos(r) * Math.cos(eps)) / DEG);
      const asc = norm(Math.atan2(Math.cos(r), -(Math.sin(r) * Math.cos(eps) + Math.tan(lat * DEG) * Math.sin(eps))) / DEG);
      const sep = separation(asc, mc);
      ascMcRange[0] = Math.min(ascMcRange[0], sep);
      ascMcRange[1] = Math.max(ascMcRange[1], sep);
      for (const [k, [angle, orb]] of Object.entries(ASPECTS)) if (Math.abs(sep - angle) <= orb) found.add(k);
    }
  return [...found];
}

/** When a pair of slow planets was or will be within orb of an aspect, as [from, to] years, scanning 1400 to 2600. */
export function periods(x, y, aspect) {
  const [angle, orb] = ASPECTS[aspect];
  const out = [];
  let start = null;
  for (let t = Date.UTC(1400, 0, 1); t < Date.UTC(2600, 0, 1); t += 10 * 86400000) {
    const d = new Date(t);
    const on = Math.abs(separation(lonOf(x, d), lonOf(y, d)) - angle) <= orb;
    if (on && start === null) start = d.getUTCFullYear();
    if (!on && start !== null) {
      const last = out[out.length - 1];
      // Retrograde passes in and out of orb within a few years count as one period.
      if (last && start - last[1] <= 3) last[1] = d.getUTCFullYear();
      else out.push([start, d.getUTCFullYear()]);
      start = null;
    }
  }
  return out;
}

const NAME = { sun: 'sun', moon: 'moon', mercury: 'mercury', venus: 'venus', mars: 'mars', jupiter: 'jupiter', saturn: 'saturn', uranus: 'uranus', neptune: 'neptune', pluto: 'pluto', nnode: 'north-node' };

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const from = new Date('1900-01-01T00:00:00Z');
  const to = new Date('2026-01-01T00:00:00Z');
  const share = shares(from, to, 6);
  const ascMc = ascMcAspects();
  const never = [];
  // Never in one chart: the Sun, Mercury and Venus stay close together, so most aspects between them are impossible.
  const inner = ['sun', 'mercury', 'venus'];
  for (const [pair, c] of Object.entries(share)) {
    const [x, y] = pair.split('|');
    if (!inner.includes(x) || !inner.includes(y)) continue;
    for (const [k, v] of Object.entries(c)) if (v === 0) never.push(`${NAME[x]}-${SLUG[k]}-${NAME[y]}`);
  }
  for (const k of Object.keys(ASPECTS)) if (!ascMc.includes(k)) never.push(`ascendant-${SLUG[k]}-midheaven`);
  // Slow pairs with no one born between 1900 and 2025: when it last happened and when it next will.
  const history = {};
  for (const [pair, c] of Object.entries(share)) {
    const [x, y] = pair.split('|');
    if (inner.includes(x) && inner.includes(y)) continue;
    for (const [k, v] of Object.entries(c)) if (v === 0) (history[pair] ??= {})[k] = periods(x, y, k);
  }
  const out = { note: 'Share of moments from 1900 to 2025 (every 6 hours) with each natal aspect within orb, by astronomy-engine. Made by scripts/aspect-stats.mjs.', from: '1900-01-01', to: '2025-12-31', stepHours: 6, share, widest: { 'sun|mercury': Math.round(widest['sun|mercury'] * 10) / 10, 'sun|venus': Math.round(widest['sun|venus'] * 10) / 10, 'mercury|venus': Math.round(widest['mercury|venus'] * 10) / 10 }, ascMc, ascMcRange: ascMcRange.map((x) => Math.round(x)), never, history };
  writeFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'aspect-stats.json'), JSON.stringify(out, null, 1));
  console.log('pairs', Object.keys(share).length, 'never', never.length, never.join(' '));
}
