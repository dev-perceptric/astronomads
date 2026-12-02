import type { GlyphName } from '@/components/Glyph';
import { BODIES, type BodyKey } from '@/lib/astro/constants';

/**
 * Aspect pages: two points at a set angle, in one birth chart (natal) or across two charts (synastry).
 * Natal pages cover 14 points, synastry pages 11 (the ten planets and the Ascendant), each pair once,
 * in the order below, with seven aspects.
 */
export type AspPoint = BodyKey | 'chiron' | 'nnode' | 'asc' | 'mc';
export type AspName = 'conjunction' | 'sextile' | 'square' | 'trine' | 'opposition' | 'quintile' | 'biquintile';

export type AspPointMeta = { key: AspPoint; name: string; slug: string; color: string; synastry: boolean; role: string };
export type AspMeta = { key: AspName; name: string; word: string; slug: string; angle: number; orb: number; nature: string; color: string; glyph: GlyphName; plate: 'fire' | 'earth' | 'air' | 'water' };

const GOLD = 'color-mix(in oklch, var(--p-moon), var(--p-sun) 35%)';
const ROLE: Record<BodyKey, string> = {
  sun: 'identity, purpose and vitality',
  moon: 'feelings, needs and comfort',
  mercury: 'thinking, talking and learning',
  venus: 'love, beauty, pleasure and money',
  mars: 'drive, desire, anger and courage',
  jupiter: 'growth, luck, faith and generosity',
  saturn: 'duty, limits, time and mastery',
  uranus: 'change, freedom and sudden insight',
  neptune: 'dreams, faith, art and illusion',
  pluto: 'power, depth and rebirth',
};

export const ASP_POINTS: AspPointMeta[] = [
  ...BODIES.map((b) => ({ key: b.key as AspPoint, name: b.name, slug: b.key, color: b.color, synastry: true, role: ROLE[b.key] })),
  { key: 'chiron', name: 'Chiron', slug: 'chiron', color: 'color-mix(in oklch, var(--p-saturn), var(--p-uranus))', synastry: false, role: 'the old wound and the healing it teaches' },
  { key: 'nnode', name: 'North Node', slug: 'north-node', color: 'var(--p-node)', synastry: false, role: 'the direction of growth and the life path' },
  { key: 'asc', name: 'Ascendant', slug: 'ascendant', color: GOLD, synastry: true, role: 'the body, first impressions and the way you meet the world' },
  { key: 'mc', name: 'Midheaven', slug: 'midheaven', color: GOLD, synastry: false, role: 'career, reputation and the path you climb in public' },
];
export const aspPoint = (k: AspPoint) => ASP_POINTS.find((p) => p.key === k)!;

/** Orbs for the five major aspects match the chart engine (src/lib/astro/constants.ts); the fifth harmonic aspects take 2°. */
export const ASPS: AspMeta[] = [
  { key: 'conjunction', name: 'Conjunction', word: 'conjunct', slug: 'conjunct', angle: 0, orb: 8, nature: 'Fusion', color: 'var(--asp-blend)', glyph: 'conjunction', plate: 'fire' },
  { key: 'sextile', name: 'Sextile', word: 'sextile', slug: 'sextile', angle: 60, orb: 4, nature: 'Opportunity', color: 'var(--asp-soft)', glyph: 'sextile', plate: 'air' },
  { key: 'square', name: 'Square', word: 'square', slug: 'square', angle: 90, orb: 6, nature: 'Friction', color: 'var(--asp-hard)', glyph: 'square', plate: 'earth' },
  { key: 'trine', name: 'Trine', word: 'trine', slug: 'trine', angle: 120, orb: 6, nature: 'Flow', color: 'var(--asp-ease)', glyph: 'trine', plate: 'water' },
  { key: 'opposition', name: 'Opposition', word: 'opposite', slug: 'opposite', angle: 180, orb: 7, nature: 'Polarity', color: 'var(--asp-hard)', glyph: 'opposition', plate: 'air' },
  { key: 'quintile', name: 'Quintile', word: 'quintile', slug: 'quintile', angle: 72, orb: 2, nature: 'Talent', color: 'var(--asp-quint)', glyph: 'quintile', plate: 'water' },
  { key: 'biquintile', name: 'Bi-Quintile', word: 'bi-quintile', slug: 'biquintile', angle: 144, orb: 2, nature: 'Talent', color: 'var(--asp-quint)', glyph: 'biquintile', plate: 'fire' },
];
export const aspMeta = (k: AspName) => ASPS.find((a) => a.key === k)!;

export type AspKind = 'natal' | 'synastry';
const cap = (t: string) => t.replace(/(^|[\s-])([a-z])/g, (_, s, c) => s + c.toUpperCase());

/** Points in page order, so each pair has one page: Venus trine Mars, never Mars trine Venus. */
export const pairOrder = (a: AspPoint, b: AspPoint) => ASP_POINTS.findIndex((p) => p.key === a) - ASP_POINTS.findIndex((p) => p.key === b);

/** "venus-trine-mars", "synastry-venus-trine-mars" */
export function aspectSlug(kind: AspKind, a: AspPoint, aspect: AspName, b: AspPoint): string {
  const [x, y] = pairOrder(a, b) <= 0 ? [a, b] : [b, a];
  return `${kind === 'synastry' ? 'synastry-' : ''}${aspPoint(x).slug}-${aspMeta(aspect).slug}-${aspPoint(y).slug}`;
}

/** "Venus Trine Mars", "Venus Trine Mars in Synastry" */
export function aspectTitle(kind: AspKind, a: AspPoint, aspect: AspName, b: AspPoint): string {
  const [x, y] = pairOrder(a, b) <= 0 ? [a, b] : [b, a];
  return `${aspPoint(x).name} ${cap(aspMeta(aspect).word)} ${aspPoint(y).name}${kind === 'synastry' ? ' in Synastry' : ''}`;
}

const hasPoint = (k: string, kind: AspKind): k is AspPoint => ASP_POINTS.some((p) => p.key === k && (kind === 'natal' || p.synastry));

/**
 * The article for an aspect found in a birth chart, or null when there is none. The South Node always sits
 * opposite the North Node, so a planet on the South Node reads as that planet opposite the North Node.
 */
export function natalAspectHref(a: string, aspect: AspName, b: string): string | null {
  let [x, y, asp] = [a, b, aspect];
  if (x === 'snode' || y === 'snode') {
    if (asp !== 'conjunction') return null;
    asp = 'opposition';
    if (x === 'snode') x = 'nnode';
    else y = 'nnode';
  }
  if (x === y || !hasPoint(x, 'natal') || !hasPoint(y, 'natal')) return null;
  return `/astrology/${aspectSlug('natal', x, asp, y)}`;
}

/** The article for a contact between two charts (one person's planet to the other's), or null. */
export function synastryAspectHref(a: string, aspect: AspName, b: string): string | null {
  if (a === b || !hasPoint(a, 'synastry') || !hasPoint(b, 'synastry')) return null;
  return `/astrology/${aspectSlug('synastry', a, aspect, b)}`;
}

/** Every pair for a kind of page, in page order. */
export function pairs(kind: AspKind): [AspPoint, AspPoint][] {
  const pts = ASP_POINTS.filter((p) => kind === 'natal' || p.synastry).map((p) => p.key);
  const out: [AspPoint, AspPoint][] = [];
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) out.push([pts[i], pts[j]]);
  return out;
}

/** How far apart two longitudes are, 0 to 180 degrees. */
export const separation = (x: number, y: number) => {
  const d = Math.abs((((x - y) % 360) + 360) % 360);
  return d > 180 ? 360 - d : d;
};

/** How far a separation is from an aspect's exact angle, in degrees (within orb when this is at most the orb). */
export const offBy = (sep: number, aspect: AspName) => Math.abs(sep - aspMeta(aspect).angle);

/**
 * The aspect read through the signs it links. Trines join signs of one element, sextiles join fire with air or
 * earth with water, squares join signs of one mode, oppositions join the two ends of an axis, and conjunctions sit
 * in one sign (and one house). Quintiles and bi-quintiles follow no sign pattern, so they have no groups.
 * Signs are 0 (Aries) to 11 (Pisces).
 */
export type SignGroup = { key: string; title: string; signs: number[] };
const SIGN_NAMES = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const list = (xs: number[]) => xs.map((i) => SIGN_NAMES[i]).join(', ');

export function signGroups(aspect: AspName): { heading: string; groups: SignGroup[] } | null {
  switch (aspect) {
    case 'conjunction':
      return { heading: 'by sign', groups: SIGN_NAMES.map((n, i) => ({ key: n.toLowerCase(), title: `In ${n}`, signs: [i] })) };
    case 'trine':
      return {
        heading: 'by element',
        groups: (['fire', 'earth', 'air', 'water'] as const).map((e, k) => ({ key: e, title: `${e[0].toUpperCase() + e.slice(1)} trine: ${list([k, k + 4, k + 8])}`, signs: [k, k + 4, k + 8] })),
      };
    case 'sextile':
      return {
        heading: 'by element',
        groups: [
          { key: 'fire-air', title: 'Fire and air', signs: [0, 2, 4, 6, 8, 10] },
          { key: 'earth-water', title: 'Earth and water', signs: [1, 3, 5, 7, 9, 11] },
        ],
      };
    case 'square':
      return {
        heading: 'by modality',
        groups: (['cardinal', 'fixed', 'mutable'] as const).map((mo, k) => ({ key: mo, title: `${mo[0].toUpperCase() + mo.slice(1)} square: ${list([k, k + 3, k + 6, k + 9])}`, signs: [k, k + 3, k + 6, k + 9] })),
      };
    case 'opposition':
      return { heading: 'by axis', groups: [0, 1, 2, 3, 4, 5].map((k) => ({ key: `${SIGN_NAMES[k]}-${SIGN_NAMES[k + 6]}`.toLowerCase(), title: `${SIGN_NAMES[k]} and ${SIGN_NAMES[k + 6]}`, signs: [k, k + 6] })) };
    default:
      return null;
  }
}

export type HouseGroup = { key: string; title: string; houses: number[] };
const ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];

/**
 * Conjunctions by house and oppositions by house axis, for natal pages only, and only for pairs without the
 * Ascendant or Midheaven (those sit on house cusps themselves). Houses are 1 to 12.
 */
export function houseGroups(kind: AspKind, a: AspPoint, b: AspPoint, aspect: AspName): { heading: string; groups: HouseGroup[] } | null {
  if (kind !== 'natal' || [a, b].some((x) => x === 'asc' || x === 'mc')) return null;
  if (aspect === 'conjunction') return { heading: 'by house', groups: ORD.map((o, i) => ({ key: o, title: `In the ${o} house`, houses: [i + 1] })) };
  if (aspect === 'opposition') return { heading: 'by house axis', groups: [0, 1, 2, 3, 4, 5].map((k) => ({ key: `${ORD[k]}-${ORD[k + 6]}`, title: `${ORD[k]} and ${ORD[k + 6]} houses`, houses: [k + 1, k + 7] })) };
  return null;
}

/** Aspects that can also form out of sign (by degree, across the usual sign line), which pages explain in a note. */
export const hasOutOfSign = (aspect: AspName) => signGroups(aspect) !== null;
