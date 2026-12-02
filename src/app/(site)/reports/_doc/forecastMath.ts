import * as Astronomy from 'astronomy-engine';
import { eclipticLongitude, findAspect, houseOf, moonPhase, positionsAt, separation, type Chart } from '@/lib/astro/chart';
import { norm, type AspectDef, type BodyKey } from '@/lib/astro/constants';
import { SLOW, type SkyHit } from '@/lib/astro/relate';
import { natalPoints, transitsAt, type Transit } from '@/lib/astro/transits';
import { crossings, engineOf, progressedTimeline, progressions, RETRO_BODIES, signChanges, speed, YEAR_DAYS, type Retrograde, type Station } from '@/lib/astro/timing';

/*
 * The math behind the forecast reports: transit passages with every exact pass and their orb
 * window, new and full Moons, best and gentle days, retrogrades and progressions. All from the engine.
 */

export const DAY = 86400e3;
export const FAST: BodyKey[] = ['sun', 'mercury', 'venus', 'mars'];
export { SLOW };
export type NatalKey = Transit['natal'];

/** How close a transit must be to count, in degrees. Matches the daily horoscope. */
export const ORB: Record<BodyKey, number> = { moon: 4, sun: 2.5, mercury: 2, venus: 2, mars: 2, jupiter: 2, saturn: 1.5, uranus: 1.2, neptune: 1.2, pluto: 1.2 };
const MOVER_WEIGHT: Record<BodyKey, number> = { moon: 0.55, sun: 0.75, mercury: 0.65, venus: 0.7, mars: 0.75, jupiter: 0.85, saturn: 0.95, uranus: 0.9, neptune: 0.85, pluto: 0.9 };
const NATAL_WEIGHT: Partial<Record<NatalKey, number>> = { sun: 1, moon: 1, asc: 0.95, mc: 0.85, venus: 0.85, mars: 0.8, mercury: 0.8, jupiter: 0.65, saturn: 0.7, uranus: 0.45, neptune: 0.45, pluto: 0.5 };
const ASPECT_WEIGHT: Record<string, number> = { conjunction: 1, opposition: 0.9, square: 0.9, trine: 0.75, sextile: 0.6 };

const lonAt = (b: BodyKey, t: number) => eclipticLongitude(engineOf(b), new Date(t));
const wrap = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
const offset = (b: BodyKey, natalLon: number, angle: number, t: number) => Math.abs(separation(lonAt(b, t), natalLon) - angle);

/** A transit from first touch to last: every exact pass inside its orb window. */
export type Passage = {
  mover: BodyKey;
  natal: NatalKey;
  natalLon: number;
  def: AspectDef;
  passes: Date[];
  start: Date;
  end: Date;
  /** The natal house the moving planet crosses at the middle pass (null without a birth time). */
  house: number | null;
  weight: number;
};

const EDGE_STEP: Record<BodyKey, number> = { moon: 3600e3, sun: 12 * 3600e3, mercury: 12 * 3600e3, venus: 12 * 3600e3, mars: DAY, jupiter: 2 * DAY, saturn: 3 * DAY, uranus: 4 * DAY, neptune: 4 * DAY, pluto: 4 * DAY };
const SEARCH_STEP: Record<BodyKey, number> = { moon: 3600e3 * 4, sun: DAY, mercury: DAY, venus: DAY, mars: 2 * DAY, jupiter: 2 * DAY, saturn: 4 * DAY, uranus: 4 * DAY, neptune: 4 * DAY, pluto: 4 * DAY };
const ASPECT_ANGLES = [0, 60, 90, 120, 180];

/** Small memo shared by every forecast on a page, so the same search runs once. */
const memo = new Map<string, unknown>();
export function cached<T>(key: string, make: () => T): T {
  if (memo.has(key)) return memo.get(key) as T;
  const v = make();
  if (memo.size > 60) memo.delete(memo.keys().next().value as string);
  memo.set(key, v);
  return v;
}

/**
 * Every exact aspect from moving planets to a set of points over a span. The same search as
 * `exactHits` in relate.ts (step, then narrow the crossing to minutes), but it computes only the
 * moving planet at each step, which makes it fast enough to run for a year of fast planets in the page.
 */
export function exactPasses(movers: BodyKey[], targets: { key: string; lon: number }[], from: Date, to: Date): SkyHit[] {
  const out: SkyHit[] = [];
  for (const mover of movers) {
    const step = SEARCH_STEP[mover];
    const goals: { key: string; lon: number; aim: number }[] = [];
    for (const tg of targets)
      for (const ang of ASPECT_ANGLES) {
        goals.push({ key: tg.key, lon: tg.lon, aim: norm(tg.lon + ang) });
        if (ang !== 0 && ang !== 180) goals.push({ key: tg.key, lon: tg.lon, aim: norm(tg.lon - ang) });
      }
    let a = from.getTime();
    let la = lonAt(mover, a);
    for (let b = a + step; a < to.getTime(); b += step) {
      const lb = lonAt(mover, b);
      for (const g of goals) {
        const fa = wrap(la - g.aim);
        const fb = wrap(lb - g.aim);
        if (Math.sign(fa) === Math.sign(fb) || Math.abs(fa) > 30 || Math.abs(fb) > 30) continue;
        let lo = a;
        let hi = b;
        const rising = fb > fa;
        while (hi - lo > 600e3) {
          const mid = (lo + hi) / 2;
          const v = wrap(lonAt(mover, mid) - g.aim);
          if (rising ? v >= 0 : v <= 0) hi = mid;
          else lo = mid;
        }
        if (hi > to.getTime()) continue;
        const def = findAspect(lonAt(mover, hi), g.lon)?.def;
        if (def) out.push({ date: new Date(hi), mover, target: g.key, targetLon: g.lon, def });
      }
      a = b;
      la = lb;
    }
  }
  return out.sort((x, y) => x.date.getTime() - y.date.getTime());
}
const GAP: Record<BodyKey, number> = { moon: 2, sun: 60, mercury: 120, venus: 200, mars: 300, jupiter: 330, saturn: 330, uranus: 330, neptune: 330, pluto: 330 };

/** Where the transit leaves its orb, walking from an exact pass forward (dir 1) or back (dir -1). */
function edge(mover: BodyKey, natalLon: number, angle: number, t0: number, dir: 1 | -1): number {
  const step = EDGE_STEP[mover];
  const limit = (SLOW.includes(mover) ? 600 : 90) * DAY;
  const orb = ORB[mover];
  let inside = t0;
  for (let t = t0 + dir * step; Math.abs(t - t0) <= limit; t += dir * step) {
    if (offset(mover, natalLon, angle, t) > orb) {
      let lo = inside;
      let hi = t;
      while (Math.abs(hi - lo) > 2 * 3600e3) {
        const mid = (lo + hi) / 2;
        if (offset(mover, natalLon, angle, mid) > orb) hi = mid;
        else lo = mid;
      }
      return lo;
    }
    inside = t;
  }
  return inside;
}

/**
 * Every transit from these planets to the birth chart that is in orb at some point between two dates.
 * Exact passes come from `exactPasses`, searched with a margin so a chapter already running is complete.
 */
export function passages(chart: Chart, movers: BodyKey[], from: Date, to: Date, only?: NatalKey[]): Passage[] {
  return cached(`p|${chart.utc.getTime()}|${chart.asc}|${movers.join()}|${from.getTime()}|${to.getTime()}|${only?.join() ?? ''}`, () => findPassages(chart, movers, from, to, only));
}

function findPassages(chart: Chart, movers: BodyKey[], from: Date, to: Date, only?: NatalKey[]): Passage[] {
  const targets = natalPoints(chart).filter((p) => !only || only.includes(p.key));
  if (!targets.length || !movers.length) return [];
  const slow = movers.every((m) => SLOW.includes(m));
  const pad = (slow ? 400 : 120) * DAY;
  const hits = exactPasses(movers, targets, new Date(from.getTime() - pad), new Date(to.getTime() + pad));
  const groups = new Map<string, { mover: BodyKey; natal: NatalKey; natalLon: number; def: AspectDef; passes: Date[] }[]>();
  for (const h of hits) {
    // Squares, sextiles and trines form on two sides of a point: keep the waxing and waning ones apart.
    const side = h.def.angle === 0 || h.def.angle === 180 ? 0 : Math.sign(wrap(lonAt(h.mover, h.date.getTime()) - h.targetLon));
    const key = `${h.mover}|${h.target}|${h.def.kind}|${side}`;
    const list = groups.get(key) ?? [];
    const last = list[list.length - 1];
    if (last && h.date.getTime() - last.passes[last.passes.length - 1].getTime() < GAP[h.mover] * DAY) last.passes.push(h.date);
    else list.push({ mover: h.mover, natal: h.target as NatalKey, natalLon: h.targetLon, def: h.def, passes: [h.date] });
    groups.set(key, list);
  }
  const out: Passage[] = [];
  for (const list of groups.values())
    for (const g of list) {
      const first = g.passes[0].getTime();
      const last = g.passes[g.passes.length - 1].getTime();
      const start = edge(g.mover, g.natalLon, g.def.angle, first, -1);
      const end = edge(g.mover, g.natalLon, g.def.angle, last, 1);
      if (end < from.getTime() || start > to.getTime()) continue;
      const mid = g.passes[Math.floor(g.passes.length / 2)].getTime();
      const house = chart.houses ? houseOf(lonAt(g.mover, mid), chart.houses) : null;
      const weight = MOVER_WEIGHT[g.mover] * (NATAL_WEIGHT[g.natal] ?? 0.5) * ASPECT_WEIGHT[g.def.kind] * (1 + 0.15 * (g.passes.length - 1));
      out.push({ ...g, start: new Date(start), end: new Date(end), house, weight });
    }
  return out.sort((a, b) => a.start.getTime() - b.start.getTime());
}

/** Exact passes that fall inside a span. */
export const passesIn = (p: Passage, from: Date, to: Date) => p.passes.filter((d) => d >= from && d < to);
/** A passage is running at some point inside a span. */
export const overlaps = (p: Passage, from: Date, to: Date) => p.start < to && p.end >= from;

/* ---------- New and full Moons ---------- */

export type Lunation = { date: Date; kind: 'new' | 'full'; lon: number; sign: number; house: number | null; eclipse: string | null; touches: { key: NatalKey; def: AspectDef; orb: number }[] };

export function lunations(chart: Chart, from: Date, to: Date): Lunation[] {
  const eclipses: { date: Date; label: string }[] = [];
  let lunar = Astronomy.SearchLunarEclipse(new Date(from.getTime() - 2 * DAY));
  while (lunar.peak.date < to) {
    eclipses.push({ date: lunar.peak.date, label: `${lunar.kind} lunar eclipse` });
    lunar = Astronomy.NextLunarEclipse(lunar.peak);
  }
  let solar = Astronomy.SearchGlobalSolarEclipse(new Date(from.getTime() - 2 * DAY));
  while (solar.peak.date < to) {
    eclipses.push({ date: solar.peak.date, label: `${solar.kind} solar eclipse` });
    solar = Astronomy.NextGlobalSolarEclipse(solar.peak);
  }
  const out: Lunation[] = [];
  const points = natalPoints(chart);
  for (const [kind, target] of [
    ['new', 0],
    ['full', 180],
  ] as const) {
    let t = from.getTime();
    while (t < to.getTime()) {
      const found = Astronomy.SearchMoonPhase(target, new Date(t), 40);
      if (!found || found.date >= to) break;
      const date = found.date;
      const lon = eclipticLongitude('Moon', date);
      const touches = points
        .map((p) => ({ key: p.key, hit: findAspect(lon, p.lon) }))
        .filter((x) => x.hit && x.hit.orb <= 4 && (x.hit.def.kind === 'conjunction' || x.hit.def.kind === 'opposition' || x.hit.def.kind === 'square'))
        .map((x) => ({ key: x.key, def: x.hit!.def, orb: x.hit!.orb }))
        .sort((a, b) => a.orb - b.orb);
      const ecl = eclipses.find((e) => Math.abs(e.date.getTime() - date.getTime()) < DAY);
      out.push({ date, kind, lon, sign: Math.floor(lon / 30), house: chart.houses ? houseOf(lon, chart.houses) : null, eclipse: ecl ? ecl.label : null, touches });
      t = date.getTime() + 20 * DAY;
    }
  }
  return out.sort((a, b) => a.date.getTime() - b.date.getTime());
}

/* ---------- Best days and gentle days ---------- */

export type DayScore = { date: Date; score: number; lift: Transit | null; drag: Transit | null; moonSign: number };

const BLEND_LEAN: Record<BodyKey, number> = { sun: 0.5, moon: 0.4, mercury: 0.2, venus: 0.7, mars: -0.3, jupiter: 0.8, saturn: -0.6, uranus: -0.3, neptune: -0.2, pluto: -0.5 };
const toneValue = (t: Transit) => (t.def.tone === 'ease' ? 1 : t.def.tone === 'tension' ? -1 : BLEND_LEAN[t.transit]);

/** One score per day at noon: the sum of every transit, helpful ones up and testing ones down. */
export function dayScores(chart: Chart, from: Date, days: number): DayScore[] {
  const out: DayScore[] = [];
  for (let i = 0; i < days; i++) {
    const date = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate() + i, 12));
    const list = transitsAt(chart, date);
    let score = 0;
    let lift: Transit | null = null;
    let drag: Transit | null = null;
    for (const t of list) {
      const v = toneValue(t) * t.weight;
      score += v;
      if (v > 0 && (!lift || v > toneValue(lift) * lift.weight)) lift = t;
      if (v < 0 && (!drag || v < toneValue(drag) * drag.weight)) drag = t;
    }
    out.push({ date, score, lift, drag, moonSign: Math.floor(eclipticLongitude('Moon', date) / 30) });
  }
  return out;
}

/** The best and the most testing days of a list, in date order, each with a different transit behind it. */
export function pickDays(scores: DayScore[], n: number): { best: DayScore[]; easy: DayScore[] } {
  const reason = (t: Transit | null) => (t ? `${t.transit}-${t.def.kind}-${t.natal}` : '');
  const pick = (list: DayScore[], ok: (d: DayScore) => boolean, why: (d: DayScore) => Transit | null) => {
    const used = new Set<string>();
    const out: DayScore[] = [];
    for (const d of list) {
      if (out.length >= n || !ok(d)) continue;
      const k = reason(why(d));
      if (used.has(k)) continue;
      used.add(k);
      out.push(d);
    }
    return out.sort((a, b) => a.date.getTime() - b.date.getTime());
  };
  const sorted = [...scores].sort((a, b) => b.score - a.score);
  return {
    best: pick(sorted, (d) => d.score > 0 && d.lift !== null, (d) => d.lift),
    easy: pick([...sorted].reverse(), (d) => d.score < 0 && d.drag !== null, (d) => d.drag),
  };
}

/* ---------- Retrogrades ---------- */

export type RetroTouch = Retrograde & { points: NatalKey[]; houses: number[]; signs: number[] };

const STATION_STEP: Partial<Record<BodyKey, number>> = { mercury: DAY, venus: 2 * DAY, mars: 2 * DAY, jupiter: 4 * DAY, saturn: 4 * DAY, uranus: 5 * DAY, neptune: 5 * DAY, pluto: 5 * DAY };
const RETRO_PAD: Partial<Record<BodyKey, number>> = { mercury: 60, venus: 80, mars: 120 };

/**
 * The same periods as `retrogrades` in timing.ts (stations, then the shadow crossings), with a coarser
 * first pass: the planet's motion is sampled once per step, and each turn is then narrowed with `speed`.
 */
function retroPeriods(body: BodyKey, from: Date, to: Date): Retrograde[] {
  const engine = engineOf(body);
  const pad = (RETRO_PAD[body] ?? 220) * DAY;
  const step = STATION_STEP[body] ?? 4 * DAY;
  const a0 = from.getTime() - pad;
  const a1 = to.getTime() + pad;
  const list: Station[] = [];
  let prevLon = lonAt(body, a0);
  let prevMove = 0;
  for (let t = a0 + step; t <= a1 + step; t += step) {
    const lon = lonAt(body, t);
    const move = wrap(lon - prevLon);
    if (prevMove !== 0 && Math.sign(move) !== Math.sign(prevMove)) {
      // The turn lies between t - 2 steps and t.
      const toRetro = move < 0;
      let lo = t - 2 * step;
      let hi = t;
      while (hi - lo > 60e3) {
        const mid = (lo + hi) / 2;
        const v = speed(engine, mid);
        if (toRetro ? v < 0 : v > 0) hi = mid;
        else lo = mid;
      }
      list.push({ body, kind: toRetro ? 'retrograde' : 'direct', date: new Date(hi), lon: lonAt(body, hi) });
    }
    prevLon = lon;
    prevMove = move;
  }
  const out: Retrograde[] = [];
  for (let i = 0; i < list.length - 1; i++) {
    const start = list[i];
    const end = list[i + 1];
    if (start.kind !== 'retrograde' || end.kind !== 'direct') continue;
    if (end.date < from || start.date > to) continue;
    const before = crossings(engine, end.lon, new Date(start.date.getTime() - pad), start.date);
    const after = crossings(engine, start.lon, end.date, new Date(end.date.getTime() + pad));
    out.push({ body, start, end, preShadow: before.length ? before[before.length - 1] : null, postShadow: after.length ? after[0] : null });
  }
  return out;
}

/** Every retrograde touching the span, with the natal points inside the stretch of sky it covers twice. */
export function retroTouches(chart: Chart, from: Date, to: Date, bodies: BodyKey[] = RETRO_BODIES): RetroTouch[] {
  return cached(`r|${chart.utc.getTime()}|${chart.asc}|${from.getTime()}|${to.getTime()}|${bodies.join()}`, () => findRetros(chart, from, to, bodies));
}

function findRetros(chart: Chart, from: Date, to: Date, bodies: BodyKey[]): RetroTouch[] {
  const pts = natalPoints(chart);
  const out: RetroTouch[] = [];
  for (const b of bodies)
    for (const r of retroPeriods(b, from, to)) {
      const lo = r.end.lon;
      const span = norm(r.start.lon - lo);
      const inside = (x: number) => norm(x - lo) <= span + 0.5 || norm(lo - x) <= 0.5;
      const points = pts.filter((p) => inside(p.lon)).map((p) => p.key);
      const houses = chart.houses ? [...new Set([houseOf(r.start.lon, chart.houses), houseOf(r.end.lon, chart.houses)])] : [];
      const signs = [...new Set([Math.floor(r.start.lon / 30), Math.floor(r.end.lon / 30)])];
      out.push({ ...r, points, houses, signs });
    }
  return out.sort((a, b) => a.start.date.getTime() - b.start.date.getTime());
}

/* ---------- Sign changes of the slow planets ---------- */

export function slowIngresses(from: Date, to: Date): { body: BodyKey; date: Date; sign: number }[] {
  const out: { body: BodyKey; date: Date; sign: number }[] = [];
  for (const b of ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto'] as BodyKey[]) for (const c of signChanges(engineOf(b), from, to, 3 * DAY)) out.push({ body: b, ...c });
  return out.sort((a, b) => a.date.getTime() - b.date.getTime());
}

/* ---------- Progressions ---------- */

export type ProgressedSpan = {
  moonSign: number;
  sunSign: number;
  phase: number;
  phaseStart: Date;
  phaseEnd: Date;
  moonLon: number;
  sunLon: number;
  /** Changes of sign or lunation phase inside the span, as real dates */
  moonChanges: { date: Date; sign: number }[];
  sunChanges: { date: Date; sign: number }[];
  phaseChanges: { date: Date; phase: number }[];
};

export function progressedSpan(chart: Chart, lat: number, from: Date, to: Date): ProgressedSpan {
  const sun = chart.placements.find((p) => p.body === 'sun')!.lon;
  const now = progressions(chart.utc, sun, chart.mc, lat, from);
  const years = Math.ceil((to.getTime() - chart.utc.getTime()) / (YEAR_DAYS * DAY)) + 1;
  const tl = progressedTimeline(chart.utc, years);
  const within = <T extends { date: Date }>(l: T[]) => l.filter((c) => c.date >= from && c.date < to);
  const moonLon = now.positions.find((p) => p.body === 'moon')!.lon;
  const sunLon = now.positions.find((p) => p.body === 'sun')!.lon;
  return {
    moonSign: Math.floor(moonLon / 30),
    sunSign: Math.floor(sunLon / 30),
    phase: now.phase,
    phaseStart: now.phaseStart,
    phaseEnd: now.phaseEnd,
    moonLon,
    sunLon,
    moonChanges: within(tl.moon),
    sunChanges: within(tl.sun),
    phaseChanges: within(tl.phases),
  };
}

/* ---------- The Moon through a day ---------- */

export type MoonDayInfo = { date: Date; sign: number; lon: number; phase: string; illumination: number; entersAt: Date | null; enters: number | null; house: number | null; contacts: Transit[] };

export function moonDay(chart: Chart, day: Date): MoonDayInfo {
  const noon = new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), 12));
  const lon = eclipticLongitude('Moon', noon);
  const ph = moonPhase(noon);
  const start = new Date(noon.getTime() - 12 * 3600e3);
  const change = signChanges('Moon', start, new Date(noon.getTime() + 12 * 3600e3), 3600e3)[0] ?? null;
  const contacts = transitsAt(chart, noon).filter((t) => t.transit === 'moon');
  return { date: noon, sign: Math.floor(lon / 30), lon, phase: ph.name, illumination: ph.illumination, entersAt: change ? change.date : null, enters: change ? change.sign : null, house: chart.houses ? houseOf(lon, chart.houses) : null, contacts };
}

/** The transits of a day from the fast planets (the Moon left out), strongest first. */
export function fastOfDay(chart: Chart, day: Date): Transit[] {
  const noon = new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), 12));
  return transitsAt(chart, noon).filter((t) => FAST.includes(t.transit));
}

/** The strongest transit of a day from the planets other than the Moon. */
export function strongestOfDay(chart: Chart, day: Date): Transit | null {
  const noon = new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), 12));
  return transitsAt(chart, noon).find((t) => t.transit !== 'moon') ?? null;
}

/** Where each planet sits on a date, for a sky snapshot. */
export const skyAt = (date: Date) => positionsAt(date);

/* ---------- Tone of a span ---------- */

const PASSAGE_LEAN: Record<BodyKey, number> = { ...BLEND_LEAN };
/** How helpful (above 0) or testing (below 0) a passage is, scaled by its weight. */
export const passageValue = (p: Passage) => (p.def.tone === 'ease' ? 1 : p.def.tone === 'tension' ? -1 : PASSAGE_LEAN[p.mover]) * p.weight;

/** The balance of a set of passages: mostly helping, mostly testing, or mixed. */
export function spanTone(list: Passage[]): 'ease' | 'tension' | 'mixed' {
  let up = 0;
  let down = 0;
  for (const p of list) {
    const v = passageValue(p);
    if (v > 0) up += v;
    else down -= v;
  }
  if (up > down * 1.4) return 'ease';
  if (down > up * 1.4) return 'tension';
  return 'mixed';
}

/** The slow planet with the most weight over a span, counting how much of the span each chapter covers. */
export function leadPlanet(list: Passage[], from: Date, to: Date): BodyKey | null {
  const total = to.getTime() - from.getTime();
  const score = new Map<BodyKey, number>();
  for (const p of list) {
    if (!SLOW.includes(p.mover)) continue;
    const cover = (Math.min(p.end.getTime(), to.getTime()) - Math.max(p.start.getTime(), from.getTime())) / total;
    if (cover <= 0) continue;
    score.set(p.mover, (score.get(p.mover) ?? 0) + p.weight * (0.3 + cover));
  }
  return [...score.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
}
