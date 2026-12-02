import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { BodyKey } from '@/lib/astro/constants';
import { LILITH_DAILY, meanLilith } from '@/lib/astro/lilith';

export type FamousWith = { name: string; occupation: string; date: string; lon: number; wiki: string; slug: string };

/** How far each body can move in a day, in degrees: people born that close to a sign edge are left out. */
const DAILY: Record<BodyKey, number> = { sun: 1.05, moon: 0, mercury: 2.2, venus: 1.3, mars: 0.8, jupiter: 0.25, saturn: 0.15, uranus: 0.07, neptune: 0.04, pluto: 0.04 };

type Raw = { fields: string[]; people: (string | number)[][] };
let cache: Raw | null = null;
const load = () => (cache ??= JSON.parse(readFileSync(path.join(process.cwd(), 'public/data/celebs.json'), 'utf8')) as Raw);

/**
 * Famous people with a planet in a sign, from public/data/celebs.json (Pantheon 2025, CC BY-SA 4.0,
 * positions at noon UTC). Only people whose planet stayed in that sign all day: for the Moon the file
 * marks this, and for the rest we leave out anyone born within a day's motion of the sign's edge.
 * Most famous first. Runs at build time.
 */
export function famousWith(body: BodyKey, sign: number, limit = 12): FamousWith[] {
  load();
  const f = cache!.fields;
  const at = (k: string) => f.indexOf(k);
  const iB = at(body);
  const out: FamousWith[] = [];
  for (const p of cache!.people) {
    const lon = Number(p[iB]) / 10;
    if (Math.floor(lon / 30) !== sign) continue;
    if (body === 'moon') {
      if (!p[at('moonSure')]) continue;
    } else {
      const inSign = lon - sign * 30;
      if (inSign < DAILY[body] || 30 - inSign < DAILY[body]) continue;
    }
    out.push({ name: String(p[at('name')]), occupation: String(p[at('occupation')]), date: String(p[at('date')]), lon, wiki: `https://en.wikipedia.org/wiki/${p[at('wiki')]}`, slug: String(p[at('wiki')]) });
    if (out.length >= limit) break;
  }
  return out;
}

/**
 * Famous people with Black Moon Lilith in a sign, worked out from the birth date (mean Lilith at noon UTC).
 * Lilith moves about 0.11° a day and the formula is within 0.15° of Swiss Ephemeris, so anyone within
 * 0.25° of a sign edge is left out.
 */
export function famousLilith(sign: number, limit = 12): FamousWith[] {
  const { fields: f, people } = load();
  const at = (k: string) => f.indexOf(k);
  const margin = LILITH_DAILY + 0.15;
  const out: FamousWith[] = [];
  for (const p of people) {
    const date = String(p[at('date')]);
    if (!/^-?\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    const lon = meanLilith(new Date(`${date}T12:00:00Z`));
    if (Math.floor(lon / 30) !== sign) continue;
    const inSign = lon - sign * 30;
    if (inSign < margin || 30 - inSign < margin) continue;
    out.push({ name: String(p[at('name')]), occupation: String(p[at('occupation')]), date, lon, wiki: `https://en.wikipedia.org/wiki/${p[at('wiki')]}`, slug: String(p[at('wiki')]) });
    if (out.length >= limit) break;
  }
  return out;
}
