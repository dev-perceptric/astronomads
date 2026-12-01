/**
 * Black Moon Lilith: the mean lunar apogee, the far end of the Moon's average orbit.
 * Mean perigee from Meeus (Astronomical Algorithms, 2nd ed., ch. 47, with the equinox of date), plus 180°.
 * Within 0.15° of Swiss Ephemeris MEAN_APOG from 1850 to 2100 (Swiss adds small periodic terms).
 * It moves about 0.11° a day, round the zodiac in about 8.85 years.
 */
export const LILITH_DAILY = 0.1114;

/** Mean Lilith's ecliptic longitude in degrees (0 = 0° Aries) at a moment in time. */
export function meanLilith(date: Date): number {
  // Terrestrial Time is about a minute ahead of UTC in this era; Lilith moves 0.00008° in that time, so UTC is used directly.
  const T = (date.getTime() / 86400000 + 2440587.5 - 2451545.0) / 36525;
  const perigee = 83.3532465 + 4069.0137287 * T - 0.01032 * T * T - T ** 3 / 80053 + T ** 4 / 18999000;
  return (((perigee + 180) % 360) + 360) % 360;
}
