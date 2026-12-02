import type { SignKey } from '@/components/Glyph';
import { slugFor, type PlacePoint } from './meta';

/**
 * The written part of a placement page ("Moon in Scorpio"), laid out like a tarot card meaning page:
 * keywords for the placement at its best and when it is under strain (the upright and reversed of
 * astrology), a description, then love, career, money, feelings and actions for each side.
 * Original Astronomads copy only.
 */
export type SideCopy = {
  /** Two or three paragraphs on the placement this way round */
  overview: string[];
  /** One line each, shown in bold under the overview, like a card's love/career/money lines */
  lines: { love: string; career: string; money: string };
  love: string[];
  career: string[];
  money: string[];
  /** How it feels from the inside */
  feelings: string[];
  /** How it shows in what the person does */
  actions: string[];
};

export type PlacementCopy = {
  /** A planet, the Ascendant, the Midheaven, the Part of Fortune or Lilith */
  point: PlacePoint;
  /** Exactly one of sign or house */
  sign?: SignKey;
  house?: number;
  /** One line for the hero and the share card */
  essence: string;
  /** The opening paragraph */
  intro: string;
  keywords: { best: string[]; strained: string[] };
  /** What the placement is: the point's job, the sign's style or the house's life area, and how they meet */
  description: string[];
  /** A short pull quote */
  quote: string;
  best: SideCopy;
  strained: SideCopy;
  /** How to work with it */
  growth: string[];
  faq: { q: string; a: string }[];
};

/** The page address of a written placement ("moon-in-scorpio", "leo-rising", "venus-in-7th-house"). */
export const placementSlug = (c: Pick<PlacementCopy, 'point' | 'sign' | 'house'>) => slugFor(c.point, c.house ? { house: c.house } : { sign: c.sign! });

