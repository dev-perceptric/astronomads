import { MOON_ARIES } from './moon-aries';
import { MOON_TAURUS } from './moon-taurus';
import { MOON_GEMINI } from './moon-gemini';
import { MOON_CANCER } from './moon-cancer';
import { MOON_LEO } from './moon-leo';
import { MOON_VIRGO } from './moon-virgo';
import { MOON_LIBRA } from './moon-libra';
import { MOON_SCORPIO } from './moon-scorpio';
import { MOON_SAGITTARIUS } from './moon-sagittarius';
import { MOON_CAPRICORN } from './moon-capricorn';
import { MOON_AQUARIUS } from './moon-aquarius';
import { MOON_PISCES } from './moon-pisces';
import type { PlacementCopy } from '../types';

/** Placements whose page is written, by slug ("moon-in-scorpio"). Made by scripts/placement-pages.mjs. */
export const PLACEMENT_COPY: Record<string, PlacementCopy> = {
  'moon-in-aries': MOON_ARIES,
  'moon-in-taurus': MOON_TAURUS,
  'moon-in-gemini': MOON_GEMINI,
  'moon-in-cancer': MOON_CANCER,
  'moon-in-leo': MOON_LEO,
  'moon-in-virgo': MOON_VIRGO,
  'moon-in-libra': MOON_LIBRA,
  'moon-in-scorpio': MOON_SCORPIO,
  'moon-in-sagittarius': MOON_SAGITTARIUS,
  'moon-in-capricorn': MOON_CAPRICORN,
  'moon-in-aquarius': MOON_AQUARIUS,
  'moon-in-pisces': MOON_PISCES,
};
