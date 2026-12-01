import { SUN_IN_ARIES } from './sun-in-aries';
import { SUN_IN_TAURUS } from './sun-in-taurus';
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
import { MERCURY_IN_ARIES } from './mercury-in-aries';
import { MERCURY_IN_TAURUS } from './mercury-in-taurus';
import { MERCURY_IN_GEMINI } from './mercury-in-gemini';
import { VENUS_IN_ARIES } from './venus-in-aries';
import { VENUS_IN_TAURUS } from './venus-in-taurus';
import { VENUS_IN_GEMINI } from './venus-in-gemini';
import { MARS_IN_ARIES } from './mars-in-aries';
import { MARS_IN_TAURUS } from './mars-in-taurus';
import { MARS_IN_GEMINI } from './mars-in-gemini';
import { MARS_IN_CANCER } from './mars-in-cancer';
import { MARS_IN_LEO } from './mars-in-leo';
import { JUPITER_IN_ARIES } from './jupiter-in-aries';
import { JUPITER_IN_TAURUS } from './jupiter-in-taurus';
import { JUPITER_IN_GEMINI } from './jupiter-in-gemini';
import { JUPITER_IN_CANCER } from './jupiter-in-cancer';
import { SATURN_IN_ARIES } from './saturn-in-aries';
import { SATURN_IN_TAURUS } from './saturn-in-taurus';
import { SATURN_IN_GEMINI } from './saturn-in-gemini';
import { URANUS_IN_ARIES } from './uranus-in-aries';
import { URANUS_IN_TAURUS } from './uranus-in-taurus';
import { NEPTUNE_IN_ARIES } from './neptune-in-aries';
import { NEPTUNE_IN_TAURUS } from './neptune-in-taurus';
import { PLUTO_IN_ARIES } from './pluto-in-aries';
import { PLUTO_IN_TAURUS } from './pluto-in-taurus';
import { ARIES_RISING } from './aries-rising';
import { TAURUS_RISING } from './taurus-rising';
import { GEMINI_RISING } from './gemini-rising';
import { ARIES_MIDHEAVEN } from './aries-midheaven';
import { TAURUS_MIDHEAVEN } from './taurus-midheaven';
import { GEMINI_MIDHEAVEN } from './gemini-midheaven';
import { LILITH_IN_ARIES } from './lilith-in-aries';
import { LILITH_IN_TAURUS } from './lilith-in-taurus';
import { LILITH_IN_GEMINI } from './lilith-in-gemini';
import type { PlacementCopy } from '../types';

/** Placements whose page is written, by slug ("moon-in-scorpio", "leo-rising", "venus-in-7th-house"). Made by scripts/placement-pages.mjs. */
export const PLACEMENT_COPY: Record<string, PlacementCopy> = {
  'sun-in-aries': SUN_IN_ARIES,
  'sun-in-taurus': SUN_IN_TAURUS,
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
  'mercury-in-aries': MERCURY_IN_ARIES,
  'mercury-in-taurus': MERCURY_IN_TAURUS,
  'mercury-in-gemini': MERCURY_IN_GEMINI,
  'venus-in-aries': VENUS_IN_ARIES,
  'venus-in-taurus': VENUS_IN_TAURUS,
  'venus-in-gemini': VENUS_IN_GEMINI,
  'mars-in-aries': MARS_IN_ARIES,
  'mars-in-taurus': MARS_IN_TAURUS,
  'mars-in-gemini': MARS_IN_GEMINI,
  'mars-in-cancer': MARS_IN_CANCER,
  'mars-in-leo': MARS_IN_LEO,
  'jupiter-in-aries': JUPITER_IN_ARIES,
  'jupiter-in-taurus': JUPITER_IN_TAURUS,
  'jupiter-in-gemini': JUPITER_IN_GEMINI,
  'jupiter-in-cancer': JUPITER_IN_CANCER,
  'saturn-in-aries': SATURN_IN_ARIES,
  'saturn-in-taurus': SATURN_IN_TAURUS,
  'saturn-in-gemini': SATURN_IN_GEMINI,
  'uranus-in-aries': URANUS_IN_ARIES,
  'uranus-in-taurus': URANUS_IN_TAURUS,
  'neptune-in-aries': NEPTUNE_IN_ARIES,
  'neptune-in-taurus': NEPTUNE_IN_TAURUS,
  'pluto-in-aries': PLUTO_IN_ARIES,
  'pluto-in-taurus': PLUTO_IN_TAURUS,
  'aries-rising': ARIES_RISING,
  'taurus-rising': TAURUS_RISING,
  'gemini-rising': GEMINI_RISING,
  'aries-midheaven': ARIES_MIDHEAVEN,
  'taurus-midheaven': TAURUS_MIDHEAVEN,
  'gemini-midheaven': GEMINI_MIDHEAVEN,
  'lilith-in-aries': LILITH_IN_ARIES,
  'lilith-in-taurus': LILITH_IN_TAURUS,
  'lilith-in-gemini': LILITH_IN_GEMINI,
};
