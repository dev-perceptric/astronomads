import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { dignity } from './facts';
import { famousWith } from './famous';
import { famousLilith } from './famous';
import { placementSlug, type PlacementCopy, type SideCopy } from './types';

const breaksRules = (t: string) => /[—–]|\bquietly\b|\bstrain(s|ed|ing)?\b|\bat (its|their) best\b|\bnot\b|n't\b/i.test(t);
const words = (t: string) => t.split(/\s+/).filter(Boolean).length;

function allText(c: PlacementCopy): string[] {
  const side = (x: SideCopy) => [...x.overview, x.lines.love, x.lines.career, x.lines.money, ...x.love, ...x.career, ...x.money, ...x.feelings, ...x.actions];
  return [c.essence, c.intro, c.quote, ...c.keywords.best, ...c.keywords.strained, ...c.description, ...side(c.best), ...side(c.strained), ...c.growth, ...c.faq.flatMap((q) => [q.q, q.a])];
}

/**
 * Every copy file in the folder, so a new page is checked even before the index is rebuilt.
 * PLACEMENTS=sun-in,leo-rising npx vitest run src/lib/placements checks only files starting with those names.
 */
const copyDir = path.join(process.cwd(), 'src/lib/placements/copy');
const only = (process.env.PLACEMENTS || '').split(',').filter(Boolean);
const FILES: Record<string, Record<string, PlacementCopy>> = {};
for (const f of readdirSync(copyDir).filter((x) => /^[a-z0-9-]+\.ts$/.test(x) && x !== 'index.ts' && (!only.length || only.some((o) => x.startsWith(o)))))
  FILES[f.replace(/\.ts$/, '')] = (await import(/* @vite-ignore */ `./copy/${f.replace(/\.ts$/, '')}`)) as Record<string, PlacementCopy>;

describe('placement pages', () => {
  const entries = Object.entries(FILES).map(([file, mod]) => [file, Object.values(mod)[0]] as const);
  it('has at least one written page', () => expect(entries.length).toBeGreaterThan(0));
  it('lists every written page in the index', () => {
    if (only.length) return;
    return import('./copy').then(({ PLACEMENT_COPY }) => {
      for (const [slug] of entries) expect(PLACEMENT_COPY[slug], slug).toBeDefined();
    });
  });

  for (const [slug, c] of entries) {
    describe(slug, () => {
      it('matches its file name and has a page folder', () => {
        expect(Boolean(c.sign) !== Boolean(c.house), 'exactly one of sign or house').toBe(true);
        if (c.house) expect(c.house >= 1 && c.house <= 12 && !['asc', 'mc'].includes(c.point)).toBe(true);
        expect(placementSlug(c)).toBe(slug);
        if (!only.length) expect(existsSync(path.join(process.cwd(), 'src/app/(site)/astrology', slug, 'page.tsx'))).toBe(true);
      });
      it('follows the copy rules', () => {
        for (const t of allText(c)) expect(breaksRules(t), t).toBe(false);
      });
      it('names no real people (the famous list is computed)', () => {
        for (const t of allText(c)) expect(/\b(Obama|Beyonc|Einstein|Taylor Swift|Kardashian|Madonna)\b/.test(t), t).toBe(false);
      });
      it('is long and complete', () => {
        expect(words(allText(c).join(' '))).toBeGreaterThan(3500);
        expect(c.keywords.best.length).toBeGreaterThanOrEqual(6);
        expect(c.keywords.strained.length).toBeGreaterThanOrEqual(6);
        expect(c.faq.length).toBeGreaterThanOrEqual(8);
        expect(c.description.length).toBeGreaterThanOrEqual(4);
        expect(c.growth.length).toBeGreaterThanOrEqual(4);
        for (const side of [c.best, c.strained])
          for (const k of ['overview', 'love', 'career', 'money', 'feelings', 'actions'] as const) {
            expect(side[k].length, k).toBeGreaterThanOrEqual(3);
            for (const t of side[k]) expect(words(t), `${k}: ${t}`).toBeGreaterThanOrEqual(45);
          }
      });
      it('speaks of developed and undeveloped sides', () => {
        const text = allText(c).join(' ');
        expect(/\bundeveloped\b/i.test(text), 'undeveloped').toBe(true);
        expect(/\bdeveloped\b/i.test(text.replace(/undeveloped/gi, '')), 'developed').toBe(true);
      });
    });
  }
});

describe('dignity', () => {
  it('knows the classic table', () => {
    expect(dignity('moon', 7)).toBe('fall');
    expect(dignity('moon', 1)).toBe('exaltation');
    expect(dignity('venus', 0)).toBe('detriment');
    expect(dignity('mars', 7)).toBe('rulership');
    expect(dignity('saturn', 0)).toBe('fall');
    expect(dignity('sun', 6)).toBe('fall');
    expect(dignity('mercury', 11)).toBe('detriment');
    expect(dignity('jupiter', 1)).toBe('peregrine');
  });
});

describe('famous people', () => {
  it('files people under Lilith only when it held the sign all day', () => {
    const list = famousLilith(7, 30);
    expect(list.length).toBeGreaterThan(5);
    for (const p of list) {
      expect(Math.floor(p.lon / 30)).toBe(7);
      expect(p.lon - 210).toBeGreaterThan(0.25);
      expect(240 - p.lon).toBeGreaterThan(0.25);
    }
  });
  it('files people only under a sign their planet held all day', () => {
    const list = famousWith('moon', 7, 50);
    expect(list.length).toBeGreaterThan(5);
    for (const p of list) expect(Math.floor(p.lon / 30)).toBe(7);
    for (const p of famousWith('mercury', 2, 50)) {
      const inSign = p.lon - 60;
      expect(inSign).toBeGreaterThanOrEqual(2.2);
      expect(30 - inSign).toBeGreaterThanOrEqual(2.2);
    }
  });
});
