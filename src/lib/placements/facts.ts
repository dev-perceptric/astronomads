import type { BodyKey } from '@/lib/astro/constants';

/**
 * Essential dignity: where a planet works most easily (rulership, exaltation) and where it works
 * against the grain of the sign (detriment, fall). Classic rulers for the seven visible planets;
 * the outer planets get their modern rulerships only. Signs are 0 (Aries) to 11 (Pisces).
 */
const RULES: Partial<Record<BodyKey, number[]>> = {
  sun: [4], moon: [3], mercury: [2, 5], venus: [1, 6], mars: [0, 7], jupiter: [8, 11], saturn: [9, 10], uranus: [10], neptune: [11], pluto: [7],
};
const EXALTED: Partial<Record<BodyKey, number>> = { sun: 0, moon: 1, mercury: 5, venus: 11, mars: 9, jupiter: 3, saturn: 6 };

export type Dignity = 'rulership' | 'exaltation' | 'detriment' | 'fall' | 'peregrine';

export function dignity(body: BodyKey, sign: number): Dignity {
  if (RULES[body]?.includes(sign)) return 'rulership';
  if (EXALTED[body] === sign) return 'exaltation';
  if (RULES[body]?.some((s) => (s + 6) % 12 === sign)) return 'detriment';
  if (EXALTED[body] !== undefined && (EXALTED[body]! + 6) % 12 === sign) return 'fall';
  return 'peregrine';
}

export const DIGNITY_TEXT: Record<Dignity, string> = {
  rulership: 'At home: the planet rules this sign and works here with ease.',
  exaltation: 'Exalted: the planet is honored here and shows its finest side.',
  detriment: 'In detriment: the sign opposite its home, so the planet works against the grain and learns new skills.',
  fall: 'In fall: opposite its exaltation, so the planet has to try harder here and often grows the deepest.',
  peregrine: 'Peregrine: a guest in this sign, taking its color from the sign and from the rest of the chart.',
};

/** Roughly how long the body stays in one sign, for the "how often" line. */
export const STAY: Record<BodyKey, string> = {
  sun: 'about a month', moon: 'about two and a half days', mercury: 'two to nine weeks', venus: 'about four weeks, or four months when it turns retrograde',
  mars: 'six to seven weeks, or longer when it turns retrograde', jupiter: 'about a year', saturn: 'about two and a half years', uranus: 'about seven years',
  neptune: 'about fourteen years', pluto: 'twelve to thirty years',
};

/** The engine name astronomy-engine uses for each body. */
export const ENGINE: Record<BodyKey, 'Sun' | 'Moon' | 'Mercury' | 'Venus' | 'Mars' | 'Jupiter' | 'Saturn' | 'Uranus' | 'Neptune' | 'Pluto'> = {
  sun: 'Sun', moon: 'Moon', mercury: 'Mercury', venus: 'Venus', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune', pluto: 'Pluto',
};
