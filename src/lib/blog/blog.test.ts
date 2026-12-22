import path from 'node:path';
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ASPECT_COPY } from '@/lib/aspects/copy';
import type { PairCopy } from '@/lib/compat/types';
import { ARTICLES } from '@/lib/learn';
import { PLACEMENT_COPY } from '@/lib/placements/copy';
import { SIGN_COPY } from '@/lib/zodiac/copy';
import { POSTS, TOPICS, blogHref, countOf, drafts, findPosts, popular, readQuery } from '.';

const words = (v: unknown): number => (typeof v === 'string' ? v.split(/\s+/).length : v && typeof v === 'object' ? Object.values(v).reduce((n: number, x) => n + words(x), 0) : 0);
const minutes = (v: unknown) => Math.max(1, Math.round(words(v) / 230));

describe('the blog list', () => {
  it('has the excerpt and reading time of every article (run with -u after changing one)', async () => {
    const out: Record<string, [string, number]> = {};
    for (const { href, cover } of drafts()) {
      const slug = href.split('/').pop()!;
      if (cover.kind === 'guide') {
        const a = ARTICLES.find((x) => x.slug === slug)!;
        out[href] = [a.lead, a.minutes];
      } else if (cover.kind === 'sign') {
        const c = SIGN_COPY[cover.sign];
        if (c) out[href] = [c.essence, minutes(c)];
      } else if (cover.kind === 'pair') {
        const { PAIR } = (await import(`../compat/pairs/${cover.a}-${cover.b}.ts`)) as { PAIR: PairCopy };
        out[href] = [PAIR.essence, minutes(PAIR)];
      } else if (cover.kind === 'aspect') {
        // Pages on aspects that can never form are short answers, so they stay out of the list.
        const c = ASPECT_COPY[slug];
        if (c && c.kind !== 'never') out[href] = [c.essence, minutes(c)];
      } else if (PLACEMENT_COPY[slug]) out[href] = [PLACEMENT_COPY[slug]!.essence, minutes(PLACEMENT_COPY[slug])];
    }
    const lines = Object.entries(out).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`);
    await expect(`{\n${lines.join(',\n')}\n}\n`).toMatchFileSnapshot('./posts.json');
  }, 60000);

  it('links only to pages that exist, once each', () => {
    expect(POSTS.length).toBeGreaterThan(1300);
    expect(new Set(POSTS.map((p) => p.href)).size).toBe(POSTS.length);
    for (const p of POSTS) expect(existsSync(path.resolve(__dirname, `../../app/(site)${p.href}/page.tsx`)), p.href).toBe(true);
    expect(popular()).toHaveLength(6);
    expect(TOPICS.reduce((n, t) => n + countOf(t.key), 0)).toBe(POSTS.length);
  });

  it('filters, searches and turns pages', () => {
    const all = findPosts(readQuery({}));
    expect(all.total).toBe(POSTS.length);
    const seen = new Set<string>();
    for (let page = 1; page <= all.pages; page++) for (const p of findPosts({ page }).posts) seen.add(p.href);
    expect(seen.size).toBe(POSTS.length);
    expect(findPosts(readQuery({ topic: 'signs' })).total).toBe(12);
    expect(findPosts(readQuery({ topic: 'compatibility', sign: 'leo' })).total).toBe(12);
    expect(findPosts(readQuery({ q: 'venus in scorpio' })).posts[0].href).toBe('/astrology/venus-in-scorpio');
    expect(findPosts(readQuery({ q: 'scorpio ascendant' })).posts[0].href).toBe('/astrology/scorpio-rising');
    expect(findPosts(readQuery({ q: 'zzz' })).total).toBe(0);
    expect(readQuery({ topic: 'nope', sign: 'cat', page: '-4' })).toEqual({ topic: undefined, sign: undefined, q: undefined, page: 1 });
    expect(findPosts({ page: 9999 }).page).toBe(all.pages);
    expect(blogHref({ topic: 'signs', page: 2 })).toBe('/learn?topic=signs&page=2');
    expect(blogHref({ page: 1 })).toBe('/learn');
  });
});
