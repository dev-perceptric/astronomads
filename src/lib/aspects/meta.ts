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
