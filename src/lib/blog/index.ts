import type { SignKey } from '@/components/Glyph';
import { ASPS, aspMeta, aspPoint, aspectSlug, aspectTitle, pairs, type AspName, type AspPoint } from '@/lib/aspects/meta';
import { PAIRS_WRITTEN } from '@/lib/compat/pairs';
import { ARTICLES } from '@/lib/learn';
import { HOUSES, POINTS, pointMeta, slugFor, titleFor, type PlacePoint } from '@/lib/placements/meta';
import { SIGN_FACTS } from '@/lib/zodiac/signs';
import WRITTEN from './posts.json';

/**
 * The blog's list: every article on the site, wherever its page lives. Excerpts and reading times come from
 * posts.json, which blog.test.ts makes from the articles themselves (npx vitest run src/lib/blog -u after a change).
 */
export type Cover =
  | { kind: 'guide'; art: 'houses' | 'hemispheres' }
  | { kind: 'sign'; sign: SignKey }
  | { kind: 'pair'; a: SignKey; b: SignKey }
  | { kind: 'in-sign'; point: PlacePoint; sign: SignKey }
  | { kind: 'in-house'; point: PlacePoint; house: number }
  | { kind: 'aspect'; a: AspPoint; b: AspPoint; aspect: AspName; two: boolean };

export type TopicKey = 'guides' | 'signs' | 'compatibility' | 'placements' | 'houses' | 'rising' | 'aspects' | 'synastry';
export type Post = { href: string; title: string; topic: TopicKey; excerpt: string; minutes: number; signs: SignKey[]; cover: Cover };

export const TOPICS: { key: TopicKey; name: string; line: string; hub?: { href: string; text: string } }[] = [
  { key: 'guides', name: 'Chart guides', line: 'Long reads on how a chart is built, with drawings and tools for your own.' },
  { key: 'signs', name: 'Zodiac signs', line: 'Each of the twelve signs, from its stars to its love life.', hub: { href: '/zodiac', text: 'Find your sign by birthday' } },
  { key: 'compatibility', name: 'Sign compatibility', line: 'Every pair of Sun signs, in love, friendship, work and family.', hub: { href: '/compatibility', text: 'Compare two birth charts' } },
  { key: 'placements', name: 'Planets in signs', line: 'What each planet means in each sign, at its best and on a hard day.', hub: { href: '/astrology', text: 'See every placement in one table' } },
  { key: 'houses', name: 'Planets in houses', line: 'Where in your life each planet does its work.', hub: { href: '/astrology', text: 'See every placement in one table' } },
  { key: 'rising', name: 'Rising signs and Midheavens', line: 'How people first meet you, and what you become known for.', hub: { href: '/tools/rising-sign', text: 'Find your rising sign' } },
  { key: 'aspects', name: 'Aspects in your chart', line: 'How two planets in one chart talk to each other.', hub: { href: '/astrology/aspects', text: 'See every aspect in one table' } },
  { key: 'synastry', name: 'Aspects between two people', line: 'What happens when your planet meets theirs.', hub: { href: '/astrology/aspects', text: 'See every aspect in one table' } },
];
export const topicOf = (k: string | undefined) => TOPICS.find((t) => t.key === k);

const signName = (k: string) => SIGN_FACTS.find((s) => s.key === k)!.name;
const GUIDE_ART: Record<string, 'houses' | 'hemispheres'> = { 'house-systems': 'houses' };

type Draft = Omit<Post, 'excerpt' | 'minutes'>;
/** Every article's address, title and cover, before its excerpt is added. */
export function drafts(): Draft[] {
  const out: Draft[] = ARTICLES.map((a) => ({ href: `/learn/${a.slug}`, title: a.h1, topic: 'guides', signs: [], cover: { kind: 'guide', art: GUIDE_ART[a.slug] ?? 'hemispheres' } }));
  for (const s of SIGN_FACTS) out.push({ href: `/zodiac/${s.key}`, title: `${s.name}: dates, traits and love`, topic: 'signs', signs: [s.key], cover: { kind: 'sign', sign: s.key } });
  for (const p of PAIRS_WRITTEN) {
    const [a, b] = p.split('-') as [SignKey, SignKey];
    out.push({ href: `/compatibility/${a}-and-${b}`, title: a === b ? `Two ${signName(a)} Suns together` : `${signName(a)} and ${signName(b)} together`, topic: 'compatibility', signs: a === b ? [a] : [a, b], cover: { kind: 'pair', a, b } });
  }
  for (const p of POINTS) {
    for (const s of SIGN_FACTS) out.push({ href: `/astrology/${slugFor(p.key, { sign: s.key })}`, title: titleFor(p.key, { sign: s.key }), topic: p.key === 'asc' || p.key === 'mc' ? 'rising' : 'placements', signs: [s.key], cover: { kind: 'in-sign', point: p.key, sign: s.key } });
    if (p.houses) for (const h of HOUSES) out.push({ href: `/astrology/${slugFor(p.key, { house: h.n })}`, title: titleFor(p.key, { house: h.n }), topic: 'houses', signs: [], cover: { kind: 'in-house', point: p.key, house: h.n } });
  }
  for (const kind of ['natal', 'synastry'] as const)
    for (const [a, b] of pairs(kind))
      for (const m of ASPS) out.push({ href: `/astrology/${aspectSlug(kind, a, m.key, b)}`, title: aspectTitle(kind, a, m.key, b), topic: kind === 'natal' ? 'aspects' : 'synastry', signs: [], cover: { kind: 'aspect', a, b, aspect: m.key, two: kind === 'synastry' } });
  return out;
}

/** Only what is written is listed, in each topic's own order. */
const written = WRITTEN as unknown as Record<string, [string, number]>;
export const POSTS: Post[] = drafts().flatMap((d) => (written[d.href] ? [{ ...d, excerpt: written[d.href][0], minutes: written[d.href][1] }] : []));

export const countOf = (k: TopicKey) => POSTS.filter((p) => p.topic === k).length;

/** A steady shuffle, so the front page mixes planets and signs and stays the same between visits. */
const hash = (t: string) => [...t].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
/** Early pages lead with what most readers know: the major aspects and the planets you can see. */
const CLOSE = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'asc'];
const rare = ({ cover: c }: Post) => {
  if (c.kind === 'aspect') return Number(c.aspect.endsWith('quintile')) * 2 + Number(!CLOSE.includes(c.a) || !CLOSE.includes(c.b));
  return c.kind === 'in-sign' || c.kind === 'in-house' ? Number(!CLOSE.includes(c.point) && c.point !== 'mc') : 0;
};
const MIXED: Post[] = (() => {
  const guides = POSTS.filter((p) => p.topic === 'guides');
  const rows = (['placements', 'signs', 'compatibility', 'houses', 'aspects', 'rising', 'synastry'] as TopicKey[]).map((k) => POSTS.filter((p) => p.topic === k).sort((a, b) => rare(a) - rare(b) || hash(a.href) - hash(b.href)));
  const mixed: Post[] = [];
  for (let i = 0; rows.some((r) => i < r.length); i++) for (const r of rows) if (r[i]) mixed.push(r[i]);
  return [...guides, ...mixed];
})();

/** Other words people type for the same thing. */
const ALSO: [RegExp, string][] = [
  [/rising/, 'ascendant asc'],
  [/ascendant/, 'rising asc'],
  [/midheaven/, 'mc career'],
  [/conjunct/, 'conjunction'],
  [/opposite/, 'opposition'],
  [/synastry/, 'relationship couple partner compatibility'],
  [/together/, 'compatibility match love'],
  [/lilith/, 'black moon'],
];
const plain = (t: string) => t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, ' ').trim();
const haystack = new Map(POSTS.map((p) => { const t = plain(p.title); return [p.href, ` ${[t, ...ALSO.filter(([r]) => r.test(t)).map(([, w]) => w), plain(topicOf(p.topic)!.name)].join(' ')} `]; }));

export type Query = { topic?: TopicKey; sign?: SignKey; q?: string; page: number };
export const PER_PAGE = 12;

/** Reads the page's address. Anything it doesn't know is dropped, so a mistyped link still shows the blog. */
export function readQuery(sp: Record<string, string | string[] | undefined>): Query {
  const one = (k: string) => (Array.isArray(sp[k]) ? sp[k][0] : sp[k]);
  const q = one('q')?.trim().slice(0, 80);
  return { topic: topicOf(one('topic'))?.key, sign: SIGN_FACTS.find((s) => s.key === one('sign'))?.key, q: q || undefined, page: Math.max(1, Math.floor(Number(one('page'))) || 1) };
}

export function blogHref({ topic, sign, q, page }: Partial<Query>): string {
  const p = new URLSearchParams();
  if (topic) p.set('topic', topic);
  if (sign) p.set('sign', sign);
  if (q) p.set('q', q);
  if (page && page > 1) p.set('page', String(page));
  return p.size ? `/learn?${p}` : '/learn';
}

export function findPosts({ topic, sign, q, page }: Query) {
  let list = topic ? POSTS.filter((p) => p.topic === topic) : MIXED;
  if (sign) list = list.filter((p) => p.signs.includes(sign));
  if (q) {
    const words = plain(q).split(' ').filter((w) => w && !['in', 'the', 'and', 'of', 'a'].includes(w));
    list = words.length ? list.filter((p) => words.every((w) => haystack.get(p.href)!.includes(` ${w}`))) : [];
  }
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const at = Math.min(page, pages);
  return { total: list.length, pages, page: at, posts: list.slice((at - 1) * PER_PAGE, at * PER_PAGE) };
}

/** The reads people look for most, in the side column. */
const POPULAR = ['/astrology/venus-in-scorpio', '/astrology/scorpio-rising', '/compatibility/leo-and-scorpio', '/astrology/moon-in-cancer', '/astrology/saturn-in-12th-house', '/astrology/venus-conjunct-mars'];
export const popular = () => POPULAR.flatMap((h) => POSTS.filter((p) => p.href === h));

/** What the cover shows, in words, for the parts of the drawing that carry a color. */
export const pointOf = (k: PlacePoint) => pointMeta(k);
export { aspMeta, aspPoint };
