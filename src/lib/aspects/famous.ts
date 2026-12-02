import { readFileSync } from 'node:fs';
import path from 'node:path';
import { trueNode } from '@/lib/astro/chart';
import type { FamousWith } from '@/lib/placements/famous';
import { aspMeta, offBy, separation, type AspName, type AspPoint } from './meta';

/**
 * Famous people born with a natal aspect, from public/data/celebs.json (Pantheon 2025, CC BY-SA 4.0, positions at
 * noon UTC; the North Node worked out by trueNode). Only people whose aspect held all day: the aspect must stay in
 * orb even after both points move a full day's motion, so the Moon (13° a day), the angles and Chiron are left out.
 */
const DAILY: Partial<Record<AspPoint, number>> = { sun: 1.05, mercury: 2.2, venus: 1.3, mars: 0.8, jupiter: 0.25, saturn: 0.15, uranus: 0.07, neptune: 0.04, pluto: 0.04, nnode: 0.5 };

type Raw = { fields: string[]; people: (string | number)[][] };
let cache: Raw | null = null;
const nodes = new Map<string, number>();

export const canListFamous = (a: AspPoint, b: AspPoint) => DAILY[a] !== undefined && DAILY[b] !== undefined;

export function famousWithAspect(a: AspPoint, b: AspPoint, aspect: AspName, limit = 12): (FamousWith & { off: number })[] {
  if (!canListFamous(a, b)) return [];
  cache ??= JSON.parse(readFileSync(path.join(process.cwd(), 'public/data/celebs.json'), 'utf8')) as Raw;
  const f = cache.fields;
  const at = (k: string) => f.indexOf(k);
  const lonOf = (p: (string | number)[], k: AspPoint) => {
    if (k !== 'nnode') return Number(p[at(k)]) / 10;
    const date = String(p[at('date')]);
    if (!nodes.has(date)) nodes.set(date, trueNode(new Date(`${date}T12:00:00Z`)));
    return nodes.get(date)!;
  };
  // Positions are stored to 0.1°, so allow for that too.
  const room = aspMeta(aspect).orb - DAILY[a]! - DAILY[b]! - 0.1;
  if (room <= 0) return [];
  const out: (FamousWith & { off: number })[] = [];
  for (const p of cache.people) {
    const off = offBy(separation(lonOf(p, a), lonOf(p, b)), aspect);
    if (off > room) continue;
    out.push({ name: String(p[at('name')]), occupation: String(p[at('occupation')]), date: String(p[at('date')]), lon: lonOf(p, a), wiki: `https://en.wikipedia.org/wiki/${p[at('wiki')]}`, slug: String(p[at('wiki')]), off });
    if (out.length >= limit) break;
  }
  return out;
}
