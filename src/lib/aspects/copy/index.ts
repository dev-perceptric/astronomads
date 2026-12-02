import { SUN_SQUARE_MERCURY } from './sun-square-mercury';
import { VENUS_SQUARE_MARS } from './venus-square-mars';
import { VENUS_TRINE_MARS } from './venus-trine-mars';
import { SYNASTRY_VENUS_CONJUNCT_MARS } from './synastry-venus-conjunct-mars';
import type { AspectCopy } from '../types';

/** Aspects whose page is written, by slug ("venus-trine-mars", "synastry-venus-trine-mars"). Made by scripts/aspect-pages.mjs. */
export const ASPECT_COPY: Record<string, AspectCopy> = {
  'sun-square-mercury': SUN_SQUARE_MERCURY,
  'venus-square-mars': VENUS_SQUARE_MARS,
  'venus-trine-mars': VENUS_TRINE_MARS,
  'synastry-venus-conjunct-mars': SYNASTRY_VENUS_CONJUNCT_MARS,
};
