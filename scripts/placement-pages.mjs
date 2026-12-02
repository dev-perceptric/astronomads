// Gives every written placement (a file in src/lib/placements/copy/ named by its page address, such as
// moon-in-scorpio.ts, leo-rising.ts or venus-in-7th-house.ts) its own plain page folder:
// src/app/(site)/astrology/<slug>/page.tsx, and rewrites the copy index.
// Plain folders because Hostinger can't serve scripts from [bracket] folders.
// Run after adding copy: node scripts/placement-pages.mjs
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const copyDir = path.join(root, 'src/lib/placements/copy');
const POINTS = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'rising', 'midheaven', 'part-of-fortune', 'lilith'];
const SIGNS = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
const HOUSES = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];

/** [point, sign index, house index] for a slug, for sorting; throws on a name that fits no pattern. */
function parse(slug) {
  let m = slug.match(/^([a-z]+)-(rising|midheaven)$/);
  if (m && SIGNS.includes(m[1])) return [POINTS.indexOf(m[2]), SIGNS.indexOf(m[1]), -1];
  m = slug.match(/^([a-z-]+)-in-(\d+(?:st|nd|rd|th))-house$/);
  if (m && POINTS.includes(m[1]) && HOUSES.includes(m[2])) return [POINTS.indexOf(m[1]), 99, HOUSES.indexOf(m[2])];
  m = slug.match(/^([a-z-]+)-in-([a-z]+)$/);
  if (m && POINTS.includes(m[1]) && SIGNS.includes(m[2])) return [POINTS.indexOf(m[1]), SIGNS.indexOf(m[2]), -1];
  throw new Error(`bad copy file name ${slug}`);
}

const files = readdirSync(copyDir)
  .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
  .map((f) => f.replace(/\.ts$/, ''))
  .sort((a, b) => {
    const [ap, as, ah] = parse(a);
    const [bp, bs, bh] = parse(b);
    return as === 99 && bs !== 99 ? 1 : bs === 99 && as !== 99 ? -1 : ap - bp || as - bs || ah - bh;
  });

for (const slug of files) {
  const dir = path.join(root, 'src/app/(site)/astrology', slug);
  const file = path.join(dir, 'page.tsx');
  if (existsSync(file)) continue;
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    file,
    `import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('${slug}');

export default function Page() {
  return <PlacementPage slug="${slug}" />;
}
`,
  );
  console.log('made', path.relative(root, file));
}

const constName = (f) => f.replace(/-/g, '_').toUpperCase();
writeFileSync(
  path.join(copyDir, 'index.ts'),
  `${files.map((f) => `import { ${constName(f)} } from './${f}';`).join('\n')}
import type { PlacementCopy } from '../types';

/** Placements whose page is written, by slug ("moon-in-scorpio", "leo-rising", "venus-in-7th-house"). Made by scripts/placement-pages.mjs. */
export const PLACEMENT_COPY: Record<string, PlacementCopy> = {
${files.map((f) => `  '${f}': ${constName(f)},`).join('\n')}
};
`,
);
console.log('index lists', files.length, 'placements');
