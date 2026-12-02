import { ASPS, aspectSlug, aspectTitle, pairs } from '@/lib/aspects/meta';
import { SIGNS } from '@/lib/astro/constants';
import { PAIRS_WRITTEN } from '@/lib/compat/pairs';
import { ARTICLES } from '@/lib/learn';
import { HOUSES, POINTS, slugFor, titleFor } from '@/lib/placements/meta';
import { PRODUCTS } from '@/lib/reports/products';
import { KINDS } from '@/lib/services/readers';
import { DECKS } from '@/lib/shop/catalog';
import { TOOLS } from '@/lib/tools/registry';
import { SIGN_FACTS } from '@/lib/zodiac/signs';
import type { SignKey } from '@/components/Glyph';

/** One page in the site search: its title, address and what kind of page it is. */
export type SearchEntry = { t: string; u: string; k: SearchKind };
export type SearchKind = 'Page' | 'Tool' | 'Sign' | 'Placement' | 'Aspect' | 'Synastry' | 'Match' | 'Article' | 'Shop';

const PAGES: [string, string][] = [
  ['Free birth chart', '/chart'],
  ['Today: your daily horoscope', '/today'],
  ['Compatibility', '/compatibility'],
  ['Zodiac signs', '/zodiac'],
  ['Planets in signs and houses', '/astrology'],
  ['Aspects', '/astrology/aspects'],
  ['All free tools', '/tools'],
  ['Blog', '/learn'],
  ['Shop', '/shop'],
  ['Services: tarot readers and astrologers', '/services'],
  ['Become a reader', '/services/join'],
  ['Support', '/support'],
  ['Cart', '/cart'],
  ['Account', '/account'],
];

const signName = (k: string) => SIGNS.find((s) => s.key === k)?.name ?? k;

/** Every page people can search for, built from the same lists that make the pages. */
export function searchEntries(): SearchEntry[] {
  const out: SearchEntry[] = PAGES.map(([t, u]) => ({ t, u, k: 'Page' }));
  for (const k of Object.values(KINDS)) out.push({ t: k.plural, u: k.href, k: 'Page' });
  for (const p of Object.values(PRODUCTS)) out.push({ t: p.name, u: `/reports/${p.key}`, k: 'Shop' });
  for (const d of DECKS) out.push({ t: d.name, u: `/shop/deck?d=${d.id}`, k: 'Shop' });
  for (const t of TOOLS) if (!out.some((e) => e.u === t.href)) out.push({ t: t.name, u: t.href, k: 'Tool' });
  for (const s of SIGN_FACTS) out.push({ t: s.name, u: `/zodiac/${s.key}`, k: 'Sign' });
  for (const a of ARTICLES) out.push({ t: a.h1, u: `/learn/${a.slug}`, k: 'Article' });
  for (const p of POINTS) {
    for (const s of SIGNS) out.push({ t: titleFor(p.key, { sign: s.key as SignKey }), u: `/astrology/${slugFor(p.key, { sign: s.key as SignKey })}`, k: 'Placement' });
    if (p.houses) for (const h of HOUSES) out.push({ t: titleFor(p.key, { house: h.n }), u: `/astrology/${slugFor(p.key, { house: h.n })}`, k: 'Placement' });
  }
  for (const kind of ['natal', 'synastry'] as const)
    for (const [a, b] of pairs(kind))
      for (const m of ASPS) out.push({ t: aspectTitle(kind, a, m.key, b), u: `/astrology/${aspectSlug(kind, a, m.key, b)}`, k: kind === 'natal' ? 'Aspect' : 'Synastry' });
  for (const pair of PAIRS_WRITTEN) {
    const [a, b] = pair.split('-');
    out.push({ t: `${signName(a)} and ${signName(b)} Compatibility`, u: `/compatibility/${a}-and-${b}`, k: 'Match' });
  }
  return out;
}
