#!/usr/bin/env node
/**
 * Every astrology keyword pattern we plan pages for, written to docs/content-keywords.csv.
 * Columns: group, keyword, url, template. Search volumes are added by scripts/keyword-volumes.mjs.
 *   node scripts/content-keywords.mjs
 */
import { writeFileSync } from 'node:fs';

const SIGNS = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
const PLANETS = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
const POINTS = ['chiron', 'north node', 'south node', 'lilith', 'juno', 'ceres', 'pallas', 'vesta', 'part of fortune', 'vertex'];
const ANGLES = ['ascendant', 'midheaven'];
const HOUSES = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
const ASPECTS = ['conjunct', 'sextile', 'square', 'trine', 'opposite'];
const SLOW = ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'chiron'];
const RETRO = ['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'chiron'];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const rows = [];
const add = (group, keyword, url, template) => rows.push({ group, keyword, url, template });
const pairs = (list) => list.flatMap((a, i) => list.slice(i + 1).map((b) => [a, b]));

// 1. Placements: the core of the site.
for (const p of [...PLANETS, ...POINTS]) for (const s of SIGNS) add(PLANETS.includes(p) ? 'planet in sign' : 'point in sign', `${p} in ${s}`, `/astrology/${slug(p)}-in-${s}`, 'placement');
for (const p of [...PLANETS, ...POINTS]) for (const h of HOUSES) add(PLANETS.includes(p) ? 'planet in house' : 'point in house', `${p} in ${h} house`, `/astrology/${slug(p)}-in-${h}-house`, 'placement');
for (const s of SIGNS) {
  add('angles', `${s} rising`, `/astrology/${s}-rising`, 'placement');
  add('angles', `${s} midheaven`, `/astrology/${s}-midheaven`, 'placement');
  add('angles', `${s} descendant`, `/astrology/${s}-descendant`, 'placement');
  add('angles', `${s} ic`, `/astrology/${s}-ic`, 'placement');
}

// 2. Planets, houses and signs as topics.
for (const p of [...PLANETS, ...POINTS]) add('planet meaning', `${p} in astrology`, `/astrology/${slug(p)}`, 'planet');
for (const h of HOUSES) add('house meaning', `${h} house astrology`, `/astrology/${h}-house`, 'house');
for (const s of SIGNS) for (const n of [1, 2, 3]) add('decans', `${s} decan ${n}`, `/zodiac/${s}#decan-${n}`, 'sign section');
for (const s of SIGNS) for (const w of ['man', 'woman']) add('sign people', `${s} ${w}`, `/zodiac/${s}#${w}`, 'sign section');

// 3. Big three combinations.
for (const a of SIGNS) for (const b of SIGNS) add('sun moon combo', `${a} sun ${b} moon`, `/astrology/${a}-sun-${b}-moon`, 'combo');
for (const a of SIGNS) for (const b of SIGNS) add('sun rising combo', `${a} sun ${b} rising`, `/astrology/${a}-sun-${b}-rising`, 'combo');

// 4. Natal aspects.
for (const [a, b] of pairs([...PLANETS, 'chiron', 'north node', ...ANGLES])) for (const x of ASPECTS) add('natal aspect', `${a} ${x} ${b}`, `/astrology/${slug(a)}-${x}-${slug(b)}`, 'aspect');

// 5. Transits.
for (const t of SLOW) for (const n of [...PLANETS, ...ANGLES]) for (const x of ASPECTS) if (t !== n) add('transit aspect', `transit ${t} ${x} natal ${n}`, `/astrology/transit-${slug(t)}-${x}-${slug(n)}`, 'transit');
for (const t of SLOW) for (const h of HOUSES) add('transit house', `${t} transit ${h} house`, `/astrology/${slug(t)}-transit-${h}-house`, 'transit');

// 6. Synastry and composite.
for (const [a, b] of pairs([...PLANETS, 'ascendant'])) for (const x of ASPECTS) add('synastry aspect', `${a} ${x} ${b} synastry`, `/astrology/synastry-${slug(a)}-${x}-${slug(b)}`, 'synastry');
for (const p of [...PLANETS, 'north node', 'chiron', 'lilith']) for (const h of HOUSES) add('synastry overlay', `${p} in ${h} house synastry`, `/astrology/synastry-${slug(p)}-${h}-house`, 'synastry');
for (const p of PLANETS) for (const h of HOUSES) add('composite', `composite ${p} in ${h} house`, `/astrology/composite-${p}-${h}-house`, 'synastry');
for (const p of PLANETS) for (const s of SIGNS) add('composite', `composite ${p} in ${s}`, `/astrology/composite-${p}-in-${s}`, 'synastry');

// 7. Retrogrades and returns.
for (const p of RETRO) add('retrograde', `${p} retrograde`, `/astrology/${slug(p)}-retrograde`, 'cycle');
for (const p of RETRO) add('retrograde', `natal ${p} retrograde`, `/astrology/${slug(p)}-retrograde#natal`, 'cycle');
for (const p of ['mercury', 'venus', 'mars']) for (const s of SIGNS) add('retrograde in sign', `${p} retrograde in ${s}`, `/astrology/${p}-retrograde-in-${s}`, 'cycle');
for (const r of ['saturn return', 'jupiter return', 'chiron return', 'uranus opposition', 'nodal return', 'solar return', 'lunar return']) add('returns', r, `/astrology/${slug(r)}`, 'cycle');
for (const p of ['sun', 'moon', 'ascendant']) for (const h of HOUSES) add('solar return', `solar return ${p} in ${h} house`, `/astrology/solar-return-${slug(p)}-${h}-house`, 'cycle');
for (const s of SIGNS) add('solar return', `solar return ${s} rising`, `/astrology/solar-return-${s}-rising`, 'cycle');

// 8. The sky: Moon phases and eclipses by sign.
for (const s of SIGNS) for (const e of ['new moon in', 'full moon in', 'solar eclipse in', 'lunar eclipse in']) add('lunations', `${e} ${s}`, `/astrology/${slug(e)}-${s}`, 'sky');

// 9. Chart patterns and technique.
for (const s of SIGNS) add('stellium', `stellium in ${s}`, `/astrology/stellium-in-${s}`, 'placement');
for (const h of HOUSES) add('stellium', `stellium in ${h} house`, `/astrology/stellium-in-${h}-house`, 'placement');
for (const a of HOUSES) for (const b of HOUSES) add('house rulers', `${a} house ruler in ${b} house`, `/astrology/${a}-house-ruler-in-${b}-house`, 'house');
for (const s of SIGNS) for (const h of HOUSES) add('sign on cusp', `${s} in ${h} house`, `/astrology/${s}-in-${h}-house`, 'house');
for (const t of ['grand trine', 't square', 'grand cross', 'yod', 'kite', 'mystic rectangle', 'stellium', 'empty houses', 'intercepted signs', 'anaretic degree', 'critical degrees', 'mutual reception', 'chart ruler', 'unaspected planet', 'out of bounds planets', 'dignity and debility', 'void of course moon', 'planetary hours', 'quincunx', 'orbs in astrology']) add('technique', `${t} astrology`, `/learn/${slug(t)}`, 'article');

const csv = ['group,keyword,url,template', ...rows.map((r) => [r.group, r.keyword, r.url, r.template].map((v) => (/[,"]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)).join(','))].join('\n');
writeFileSync(new URL('../docs/content-keywords.csv', import.meta.url), csv + '\n');
const byGroup = rows.reduce((m, r) => ((m[r.group] = (m[r.group] ?? 0) + 1), m), {});
console.log(rows.length, 'keywords');
console.log(byGroup);
