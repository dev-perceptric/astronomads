// Lists the famous people shown on written natal aspect pages (same rule as famousWithAspect in
// src/lib/aspects/famous.ts: noon positions from public/data/celebs.json, the North Node from the Moon's orbit,
// only people whose aspect held all day, most famous first, 12 a page). Prints JSON { wiki: name } for
// scripts/celeb-faces.py, which fetches their portraits.
//   node scripts/aspect-famous.mjs
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASPECTS, separation, trueNodeAt } from './aspect-stats.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DAILY = { sun: 1.05, mercury: 2.2, venus: 1.3, mars: 0.8, jupiter: 0.25, saturn: 0.15, uranus: 0.07, neptune: 0.04, pluto: 0.04, nnode: 0.5 };
const SLUG = { sun: 'sun', mercury: 'mercury', venus: 'venus', mars: 'mars', jupiter: 'jupiter', saturn: 'saturn', uranus: 'uranus', neptune: 'neptune', pluto: 'pluto', 'north-node': 'nnode' };
const ASP = { conjunct: 'conjunction', sextile: 'sextile', square: 'square', trine: 'trine', opposite: 'opposition', quintile: 'quintile', biquintile: 'biquintile' };
const never = new Set(JSON.parse(readFileSync(path.join(root, 'src/data/aspect-stats.json'), 'utf8')).never);
const data = JSON.parse(readFileSync(path.join(root, 'public/data/celebs.json'), 'utf8'));
const at = (k) => data.fields.indexOf(k);
const nodes = new Map();
const lonOf = (p, k) => {
  if (k !== 'nnode') return p[at(k)] / 10;
  const d = p[at('date')];
  if (!nodes.has(d)) nodes.set(d, trueNodeAt(new Date(`${d}T12:00:00Z`)));
  return nodes.get(d);
};
const re = /^(sun|mercury|venus|mars|jupiter|saturn|uranus|neptune|pluto|north-node)-(conjunct|sextile|square|trine|opposite|quintile|biquintile)-(sun|mercury|venus|mars|jupiter|saturn|uranus|neptune|pluto|north-node)$/;
const need = {};
for (const f of readdirSync(path.join(root, 'src/lib/aspects/copy'))) {
  const slug = f.replace(/\.ts$/, '');
  const m = slug.match(re);
  if (!m || never.has(slug)) continue;
  const a = SLUG[m[1]];
  const b = SLUG[m[3]];
  const [angle, orb] = ASPECTS[ASP[m[2]]];
  const room = orb - DAILY[a] - DAILY[b] - 0.1;
  if (room <= 0) continue;
  let n = 0;
  for (const p of data.people) {
    if (Math.abs(separation(lonOf(p, a), lonOf(p, b)) - angle) > room) continue;
    need[p[at('wiki')]] = p[at('name')];
    if (++n >= 12) break;
  }
}
process.stdout.write(JSON.stringify(need));
