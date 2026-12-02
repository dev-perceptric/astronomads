import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import STATS from '@/data/aspect-stats.json';
import { trueNode } from '@/lib/astro/chart';
import type { SideCopy } from '@/lib/placements/types';
import { aspPoint, aspectSlug, hasOutOfSign, houseGroups, pairs, signGroups } from './meta';
import { aspectCopySlug, type AspectCopy, type SynastrySide } from './types';

const breaksRules = (t: string) => /[—–]|\bquietly\b|\bstrain(s|ed|ing)?\b|\bat (its|their) best\b|\bnot\b|n't\b/i.test(t);
const words = (t: string) => t.split(/\s+/).filter(Boolean).length;

function allText(c: AspectCopy): string[] {
  const base = [c.essence, c.intro, ...c.faq.flatMap((q) => [q.q, q.a])];
  if (c.kind === 'never') return [...base, ...c.why, ...c.instead];
  const natal = (x: SideCopy) => [...x.overview, x.lines.love, x.lines.career, x.lines.money, ...x.love, ...x.career, ...x.money, ...x.feelings, ...x.actions];
  const syn = (x: SynastrySide) => [...x.overview, x.lines.attraction, x.lines.friendship, x.lines.conflict, ...x.attraction, ...x.friendship, ...x.conflict, ...x.longRun, ...x.forA, ...x.forB];
  const sides = c.kind === 'natal' ? [...natal(c.best), ...natal(c.strained)] : [...syn(c.best), ...syn(c.strained)];
  return [...base, c.quote, ...c.keywords.best, ...c.keywords.strained, ...c.description, ...sides, ...c.growth, ...(c.bySign ?? []), ...(c.byHouse ?? []), ...(c.outOfSign ? [c.outOfSign] : [])];
}

/** Every copy file in the folder. ASPECTS=venus-trine-mars,synastry-venus npx vitest run src/lib/aspects checks only those. */
const copyDir = path.join(process.cwd(), 'src/lib/aspects/copy');
const only = (process.env.ASPECTS || '').split(',').filter(Boolean);
const FILES: Record<string, AspectCopy> = {};
for (const f of readdirSync(copyDir).filter((x) => /^[a-z0-9-]+\.ts$/.test(x) && x !== 'index.ts' && (!only.length || only.some((o) => x.startsWith(o))))) {
  const mod = (await import(/* @vite-ignore */ `./copy/${f.replace(/\.ts$/, '')}`)) as Record<string, AspectCopy>;
  FILES[f.replace(/\.ts$/, '')] = Object.values(mod)[0];
}
const never = new Set(STATS.never);

describe('aspect pages', () => {
  it('lists every written page in the index', () => {
    if (only.length) return;
    return import('./copy').then(({ ASPECT_COPY }) => {
      for (const slug of Object.keys(FILES)) expect(ASPECT_COPY[slug], slug).toBeDefined();
    });
  });

  for (const [slug, c] of Object.entries(FILES)) {
    describe(slug, () => {
      it('matches its file name and has a page folder', () => {
        expect(aspectCopySlug(c)).toBe(slug);
        expect(slug).toBe(aspectSlug(c.kind === 'synastry' ? 'synastry' : 'natal', c.a, c.aspect, c.b));
        if (c.kind === 'synastry') expect(aspPoint(c.a).synastry && aspPoint(c.b).synastry).toBe(true);
        expect(c.kind === 'never', 'never pages are exactly the aspects that cannot form').toBe(never.has(slug));
        if (!only.length) expect(existsSync(path.join(process.cwd(), 'src/app/(site)/astrology', slug, 'page.tsx'))).toBe(true);
      });
      it('follows the copy rules', () => {
        for (const t of allText(c)) expect(breaksRules(t), t).toBe(false);
      });
      it('is long and complete', () => {
        const n = words(allText(c).join(' '));
        if (c.kind === 'never') {
          expect(n).toBeGreaterThan(1100);
          expect(c.why.length).toBeGreaterThanOrEqual(3);
          expect(c.instead.length).toBeGreaterThanOrEqual(4);
          expect(c.faq.length).toBeGreaterThanOrEqual(6);
          return;
        }
        expect(n).toBeGreaterThan(3500);
        expect(c.keywords.best.length).toBeGreaterThanOrEqual(6);
        expect(c.keywords.strained.length).toBeGreaterThanOrEqual(6);
        expect(c.faq.length).toBeGreaterThanOrEqual(8);
        expect(c.description.length).toBeGreaterThanOrEqual(4);
        expect(c.growth.length).toBeGreaterThanOrEqual(4);
        const keys = c.kind === 'natal' ? (['overview', 'love', 'career', 'money', 'feelings', 'actions'] as const) : (['overview', 'attraction', 'friendship', 'conflict', 'longRun', 'forA', 'forB'] as const);
        for (const side of [c.best, c.strained])
          for (const k of keys) {
            const paras = (side as unknown as Record<string, string[]>)[k];
            expect(paras.length, k).toBeGreaterThanOrEqual(3);
            for (const t of paras) expect(words(t), `${k}: ${t}`).toBeGreaterThanOrEqual(45);
          }
      });
      it('speaks of developed and undeveloped sides', () => {
        if (c.kind === 'never') return;
        const text = allText(c).join(' ');
        expect(/\bundeveloped\b/i.test(text), 'undeveloped').toBe(true);
        expect(/\bdeveloped\b/i.test(text.replace(/undeveloped/gi, '')), 'developed').toBe(true);
      });
      it('reads the aspect by sign, element, modality or axis', () => {
        if (c.kind === 'never') return;
        const sg = signGroups(c.aspect);
        const hg = houseGroups(c.kind, c.a, c.b, c.aspect);
        expect(c.bySign?.length ?? 0, 'bySign').toBe(sg?.groups.length ?? 0);
        expect(c.byHouse?.length ?? 0, 'byHouse').toBe(hg?.groups.length ?? 0);
        expect(Boolean(c.outOfSign), 'outOfSign').toBe(hasOutOfSign(c.aspect));
        for (const t of [...(c.bySign ?? []), ...(c.byHouse ?? [])]) expect(words(t), t).toBeGreaterThanOrEqual(40);
      });
    });
  }
});

describe('aspect math', () => {
  it('covers every pair', () => {
    expect(pairs('natal').length).toBe(91);
    expect(pairs('synastry').length).toBe(55);
    expect(Object.keys(STATS.share).length).toBe(55);
  });
  it('gets the share of births right where it can be worked out by hand', () => {
    // Sun and Moon go round each other evenly, so a conjunction within 8° covers 16 of 360 degrees.
    expect(Math.abs(STATS.share['sun|moon'].conjunction - 16 / 360)).toBeLessThan(0.003);
    expect(Math.abs(STATS.share['sun|moon'].opposition - 14 / 360)).toBeLessThan(0.003);
    for (const c of Object.values(STATS.share)) for (const x of Object.values(c)) expect(x >= 0 && x < 0.5).toBe(true);
  });
  it('knows which aspects never form in one chart', () => {
    for (const s of ['sun-square-mercury', 'sun-opposite-venus', 'mercury-trine-venus', 'ascendant-conjunct-midheaven']) expect(never.has(s), s).toBe(true);
    for (const s of ['sun-conjunct-mercury', 'mercury-sextile-venus', 'ascendant-square-midheaven', 'neptune-conjunct-pluto']) expect(never.has(s), s).toBe(false);
    expect(STATS.share['sun|mercury'].square).toBe(0);
    expect(STATS.share['sun|venus'].trine).toBe(0);
  });
  it('uses the same node math as the chart engine', async () => {
    const script = path.join(process.cwd(), 'scripts/aspect-stats.mjs');
    const { trueNodeAt } = (await import(/* @vite-ignore */ script)) as { trueNodeAt: (d: Date) => number };
    for (const day of ['1900-06-01', '1961-08-04', '1987-03-15', '2000-01-01', '2026-12-01']) {
      const d = new Date(`${day}T12:00:00Z`);
      expect(Math.abs(trueNodeAt(d) - trueNode(d))).toBeLessThan(1e-9);
    }
  });
  it('dates the Neptune and Pluto aspects no one alive has', () => {
    const h = STATS.history['neptune|pluto'];
    expect(h.conjunction.some(([a, b]) => a <= 1892 && b >= 1892)).toBe(true);
    expect(STATS.share['neptune|pluto'].sextile).toBeGreaterThan(0.5 / 100);
  });
});
