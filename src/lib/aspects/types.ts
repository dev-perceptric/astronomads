import type { SideCopy } from '@/lib/placements/types';
import { aspectSlug, type AspName, type AspPoint } from './meta';

/**
 * The written part of an aspect page, laid out like the placement pages: keywords at its best and under
 * strain, a description, then each side in detail. Natal pages use the placement sections (love, career,
 * money, feelings, actions); synastry pages use sections for a couple. Original Astronomads copy only.
 */
export type SynastrySide = {
  /** Two or three paragraphs on the contact this way round */
  overview: string[];
  /** One line each, like a tarot card's */
  lines: { attraction: string; friendship: string; conflict: string };
  /** Chemistry, romance and desire */
  attraction: string[];
  /** Talk, fun and being friends */
  friendship: string[];
  /** How the two fight and make up */
  conflict: string[];
  /** Living together, commitment, years in */
  longRun: string[];
  /** How it feels for the person whose planet comes first in the title (their Venus in "Venus trine Mars") */
  forA: string[];
  /** How it feels for the person whose planet comes second */
  forB: string[];
};

/**
 * The aspect read through the signs it links (see signGroups and houseGroups in meta.ts), one paragraph each,
 * 60 to 100 words, in the order meta.ts gives: conjunction 12 signs (Aries first), trine 4 elements (fire, earth,
 * air, water), sextile 2 element pairs (fire and air, earth and water), square 3 modes (cardinal, fixed, mutable),
 * opposition 6 axes (Aries and Libra first). Quintiles and bi-quintiles have none.
 */
type Groups = {
  bySign?: string[];
  /** Natal conjunctions by house (12) and oppositions by house axis (6, 1st and 7th first), for pairs without the angles */
  byHouse?: string[];
  /** One paragraph on the aspect formed out of sign, for every aspect that has sign groups */
  outOfSign?: string;
};

type Base = {
  a: AspPoint;
  b: AspPoint;
  aspect: AspName;
  /** One line for the hero and search results */
  essence: string;
  /** The opening paragraph */
  intro: string;
  faq: { q: string; a: string }[];
};

export type NatalAspectCopy = Base &
  Groups & {
  kind: 'natal';
  keywords: { best: string[]; strained: string[] };
  /** What each point does, what the aspect does, and how they meet */
  description: string[];
  quote: string;
  best: SideCopy;
  strained: SideCopy;
  growth: string[];
};

export type SynastryAspectCopy = Base &
  Groups & {
  kind: 'synastry';
  keywords: { best: string[]; strained: string[] };
  description: string[];
  quote: string;
  best: SynastrySide;
  strained: SynastrySide;
  growth: string[];
};

/** A short page for an aspect that can never form in one birth chart (Sun square Mercury, for one). */
export type NeverAspectCopy = Base & {
  kind: 'never';
  /** Why it can't happen, in plain words */
  why: string[];
  /** What the reader can look at instead: the synastry contact, a transit, the aspect that does form */
  instead: string[];
};

export type AspectCopy = NatalAspectCopy | SynastryAspectCopy | NeverAspectCopy;

export const aspectCopySlug = (c: Pick<AspectCopy, 'kind' | 'a' | 'b' | 'aspect'>) => aspectSlug(c.kind === 'synastry' ? 'synastry' : 'natal', c.a, c.aspect, c.b);
