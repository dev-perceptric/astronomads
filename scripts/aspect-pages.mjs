// Gives every written aspect (a file in src/lib/aspects/copy/ named by its page address, such as
// venus-trine-mars.ts or synastry-venus-trine-mars.ts) its own plain page folder:
// src/app/(site)/astrology/<slug>/page.tsx, and rewrites the copy index.
// Plain folders because Hostinger can't serve scripts from [bracket] folders.
// Run after adding copy: node scripts/aspect-pages.mjs
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const copyDir = path.join(root, 'src/lib/aspects/copy');
const POINTS = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'chiron', 'north-node', 'ascendant', 'midheaven'];
const ASPECTS = ['conjunct', 'sextile', 'square', 'trine', 'opposite', 'quintile', 'biquintile'];
const re = new RegExp(`^(synastry-)?(${POINTS.join('|')})-(${ASPECTS.join('|')})-(${POINTS.join('|')})$`);

const key = (slug) => {
  const m = slug.match(re);
  if (!m) throw new Error(`bad copy file name ${slug}`);
  return [m[1] ? 1 : 0, POINTS.indexOf(m[2]), POINTS.indexOf(m[4]), ASPECTS.indexOf(m[3])];
};
const files = readdirSync(copyDir)
  .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
  .map((f) => f.replace(/\.ts$/, ''))
  .sort((a, b) => {
    const x = key(a);
    const y = key(b);
    return x[0] - y[0] || x[1] - y[1] || x[2] - y[2] || x[3] - y[3];
  });

for (const slug of files) {
  const file = path.join(root, 'src/app/(site)/astrology', slug, 'page.tsx');
  if (existsSync(file)) continue;
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(
    file,
    `import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('${slug}');

export default function Page() {
  return <AspectPage slug="${slug}" />;
}
`,
  );
  console.log('made', path.relative(root, file));
}

const constName = (f) => f.replace(/-/g, '_').toUpperCase();
writeFileSync(
  path.join(copyDir, 'index.ts'),
  `${files.map((f) => `import { ${constName(f)} } from './${f}';`).join('\n')}
import type { AspectCopy } from '../types';

/** Aspects whose page is written, by slug ("venus-trine-mars", "synastry-venus-trine-mars"). Made by scripts/aspect-pages.mjs. */
export const ASPECT_COPY: Record<string, AspectCopy> = {
${files.map((f) => `  '${f}': ${constName(f)},`).join('\n')}
};
`,
);
console.log('index lists', files.length, 'aspects');
