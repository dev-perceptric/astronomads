// Gives every written placement (a file in src/lib/placements/copy/, such as moon-scorpio.ts) its own
// plain page folder: src/app/(site)/astrology/moon-in-scorpio/page.tsx, and rewrites the copy index.
// Plain folders because Hostinger can't serve scripts from [bracket] folders.
// Run after adding copy: node scripts/placement-pages.mjs
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const copyDir = path.join(root, 'src/lib/placements/copy');
const BODIES = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
const SIGNS = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
const files = readdirSync(copyDir)
  .map((f) => f.replace(/\.ts$/, ''))
  .filter((f) => f !== 'index' && /^[a-z]+-[a-z]+$/.test(f))
  .sort((a, b) => {
    const [ab, as] = a.split('-');
    const [bb, bs] = b.split('-');
    return BODIES.indexOf(ab) - BODIES.indexOf(bb) || SIGNS.indexOf(as) - SIGNS.indexOf(bs);
  });

for (const f of files) {
  const [body, sign] = f.split('-');
  if (!BODIES.includes(body) || !SIGNS.includes(sign)) throw new Error(`bad copy file name ${f}`);
  const dir = path.join(root, 'src/app/(site)/astrology', `${body}-in-${sign}`);
  const file = path.join(dir, 'page.tsx');
  if (existsSync(file)) continue;
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    file,
    `import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time; the checker and dates update in the browser.
export const dynamic = 'force-static';
export const metadata = placementMetadata('${body}-in-${sign}');

export default function Page() {
  return <PlacementPage slug="${body}-in-${sign}" />;
}
`,
  );
  console.log('made', path.relative(root, file));
}

const constName = (f) => f.replace('-', '_').toUpperCase();
writeFileSync(
  path.join(copyDir, 'index.ts'),
  `${files.map((f) => `import { ${constName(f)} } from './${f}';`).join('\n')}
import type { PlacementCopy } from '../types';

/** Placements whose page is written, by slug ("moon-in-scorpio"). Made by scripts/placement-pages.mjs. */
export const PLACEMENT_COPY: Record<string, PlacementCopy> = {
${files.map((f) => `  '${f.replace('-', '-in-')}': ${constName(f)},`).join('\n')}
};
`,
);
console.log('index lists', files.length, 'placements');
