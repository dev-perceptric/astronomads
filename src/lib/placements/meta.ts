import type { SignKey } from '@/components/Glyph';
import { BODIES, SIGNS, type BodyKey } from '@/lib/astro/constants';

/**
 * Everything a placement page can be about: the ten planets, the two angles (Ascendant and Midheaven),
 * and two calculated points (the Part of Fortune and Black Moon Lilith), each in a sign or in a house.
 */
export type PlacePoint = BodyKey | 'asc' | 'mc' | 'fortune' | 'lilith';

export type PointMeta = {
  key: PlacePoint;
  name: string;
  /** How the point is written in a page address: "sun", "part-of-fortune" */
  slug: string;
  /** Color on brand pages (tokens only) */
  color: string;
  /** Has pages for houses (the angles are house cusps themselves, so they have none) */
  houses: boolean;
  /** What the point stands for, in a few words */
  role: string;
};

const GOLD = 'color-mix(in oklch, var(--p-moon), var(--p-sun) 35%)';
const extra: PointMeta[] = [
  { key: 'asc', name: 'Ascendant', slug: 'rising', color: GOLD, houses: false, role: 'first impressions, the body and the way you meet the world' },
  { key: 'mc', name: 'Midheaven', slug: 'midheaven', color: GOLD, houses: false, role: 'career, reputation and the path you climb in public' },
  { key: 'fortune', name: 'Part of Fortune', slug: 'part-of-fortune', color: 'var(--p-jupiter)', houses: true, role: 'luck, wellbeing and where life flows with ease' },
  { key: 'lilith', name: 'Lilith', slug: 'lilith', color: 'var(--p-pluto)', houses: true, role: 'the wild, untamed self and what will not be pushed down' },
];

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

export const POINTS: PointMeta[] = [...BODIES.map((b) => ({ key: b.key as PlacePoint, name: b.name, slug: b.key, color: b.color, houses: true, role: ROLE[b.key] })), ...extra];
export const pointMeta = (k: PlacePoint) => POINTS.find((p) => p.key === k)!;
export const isBody = (k: PlacePoint): k is BodyKey => BODIES.some((b) => b.key === k);

export type HouseKind = 'angular' | 'succedent' | 'cadent';
export type HouseMeta = {
  n: number;
  ord: string;
  roman: string;
  /** The life areas it covers, shortest first */
  area: string;
  kind: HouseKind;
  /** The sign that matches it in the natural zodiac (0 = Aries for the 1st house) */
  sign: number;
};

const AREA = [
  'self, body and first impressions',
  'money, values and what you own',
  'talk, learning, siblings and the neighborhood',
  'home, family, roots and private life',
  'joy, romance, children and creativity',
  'work, health and daily routines',
  'partners, marriage and open rivals',
  'shared money, intimacy, death and rebirth',
  'travel, study, faith and big ideas',
  'career, status and public life',
  'friends, groups, hopes and causes',
  'solitude, the hidden, rest and endings',
];
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
export const ordinalOf = (n: number) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;

export const HOUSES: HouseMeta[] = AREA.map((area, i) => ({ n: i + 1, ord: ordinalOf(i + 1), roman: ROMAN[i], area, kind: (['angular', 'succedent', 'cadent'] as const)[i % 3], sign: i }));

/** The house where tradition says each visible planet is happiest (the planetary joys). */
export const JOYS: Partial<Record<BodyKey, number>> = { mercury: 1, moon: 3, venus: 5, mars: 6, sun: 9, jupiter: 11, saturn: 12 };

export type Where = { sign: SignKey; house?: undefined } | { house: number; sign?: undefined };

const signName = (k: SignKey) => SIGNS.find((s) => s.key === k)!.name;

/** The page address for a placement: "sun-in-aries", "aries-rising", "aries-midheaven", "part-of-fortune-in-aries", "venus-in-7th-house". */
export function slugFor(point: PlacePoint, where: Where): string {
  const m = pointMeta(point);
  if (where.house !== undefined) return `${m.slug}-in-${ordinalOf(where.house)}-house`;
  if (point === 'asc') return `${where.sign}-rising`;
  if (point === 'mc') return `${where.sign}-midheaven`;
  return `${m.slug}-in-${where.sign}`;
}

/** The page title: "Sun in Aries", "Aries Rising", "Aries Midheaven", "Venus in the 7th House". */
export function titleFor(point: PlacePoint, where: Where): string {
  const m = pointMeta(point);
  if (where.house !== undefined) return `${m.name} in the ${ordinalOf(where.house)} House`;
  if (point === 'asc') return `${signName(where.sign)} Rising`;
  if (point === 'mc') return `${signName(where.sign)} Midheaven`;
  return `${m.name} in ${signName(where.sign)}`;
}

/** A short line on how the point moves and what it takes to know it, shown under the keyword cards. */
export function movementNote(point: PlacePoint): string {
  switch (point) {
    case 'asc':
      return 'The rising sign changes about every two hours as the Earth turns, so it takes an exact birth time and place to know it.';
    case 'mc':
      return 'The Midheaven moves through every sign in a day, so it takes an exact birth time and place to know it.';
    case 'fortune':
      return 'The Part of Fortune is worked out from the Ascendant, the Sun and the Moon, so it moves round the zodiac in about a day and needs an exact birth time.';
    case 'lilith':
      return 'Black Moon Lilith is the far point of the Moon’s average orbit. It stays in each sign for about nine months and goes round the zodiac in about nine years.';
    default:
      return '';
  }
}
