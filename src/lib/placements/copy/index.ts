import { MOON_IN_ARIES } from './moon-in-aries';
import { MOON_IN_TAURUS } from './moon-in-taurus';
import { MOON_IN_GEMINI } from './moon-in-gemini';
import { MOON_IN_CANCER } from './moon-in-cancer';
import { MOON_IN_LEO } from './moon-in-leo';
import { MOON_IN_VIRGO } from './moon-in-virgo';
import { MOON_IN_LIBRA } from './moon-in-libra';
import { MOON_IN_SCORPIO } from './moon-in-scorpio';
import { MOON_IN_SAGITTARIUS } from './moon-in-sagittarius';
import { MOON_IN_CAPRICORN } from './moon-in-capricorn';
import { MOON_IN_AQUARIUS } from './moon-in-aquarius';
import { MOON_IN_PISCES } from './moon-in-pisces';
import type { PlacementCopy } from '../types';

/** Placements whose page is written, by slug ("moon-in-scorpio", "leo-rising", "venus-in-7th-house"). Made by scripts/placement-pages.mjs. */
export const PLACEMENT_COPY: Record<string, PlacementCopy> = {
  'moon-in-aries': MOON_IN_ARIES,
  'moon-in-taurus': MOON_IN_TAURUS,
  'moon-in-gemini': MOON_IN_GEMINI,
  'moon-in-cancer': MOON_IN_CANCER,
  'moon-in-leo': MOON_IN_LEO,
  'moon-in-virgo': MOON_IN_VIRGO,
  'moon-in-libra': MOON_IN_LIBRA,
  'moon-in-scorpio': MOON_IN_SCORPIO,
  'moon-in-sagittarius': MOON_IN_SAGITTARIUS,
  'moon-in-capricorn': MOON_IN_CAPRICORN,
  'moon-in-aquarius': MOON_IN_AQUARIUS,
  'moon-in-pisces': MOON_IN_PISCES,
};
