import { roman } from '@/lib/roman';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { ELEMENT_COLORS, SIGNS } from '@/lib/astro/constants';
import { PLACEMENT_COPY } from '@/lib/placements/copy';
import { HOUSES, POINTS, slugFor, titleFor, type PointMeta } from '@/lib/placements/meta';
import Hero from '../_market/Hero';
import s from '../tools/hub.module.css';
import p from './_placement/placement.module.css';

const title = 'Astrology Placements: Planets in Signs and Houses';
const description = 'What every planet and point means in every sign and house, from Sun in Aries to Lilith in the 12th house, with rising and Midheaven signs: love, career, money, strengths and challenges.';

export const metadata: Metadata = { title: { absolute: `${title} · Astronomads` }, description, alternates: { canonical: '/astrology' }, openGraph: { title, description, url: '/astrology' } };

function List({ items }: { items: { slug: string; label: string; glyph: ReactNode }[] }) {
  return (
    <ul className={p.navList}>
      {items.map((x) => (
        <li key={x.slug}>
          {PLACEMENT_COPY[x.slug] ? (
            <Link href={`/astrology/${x.slug}`}>
              {x.glyph} {x.label}
            </Link>
          ) : (
            <span>
              {x.glyph} {x.label}
              <span className={p.soon}>Soon</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

const heading = (m: PointMeta) => (m.key === 'asc' ? 'Rising signs' : m.key === 'mc' ? 'Midheaven signs' : m.name);

export default function AstrologyHub() {
  return (
    <>
      <Hero label="Astrology" title="Planets in signs and houses" lead="What each planet and point means in each sign of the zodiac and each house of the chart, read in depth for love, work, money and growth." />
      <section className={`nm-section nm-void ${s.group}`}>
        <p className="nm-label">Aspects</p>
        <h2 className="nm-title">Aspects, natal and synastry</h2>
        <p style={{ maxWidth: '60ch', margin: '0 0 18px' }}>How two planets talk to each other, in your own chart and between two people: conjunct, sextile, square, trine, opposite, quintile and bi-quintile.</p>
        <Link href="/astrology/aspects" className="nm-btn nm-btn-primary">
          See every aspect
        </Link>
      </section>
      {POINTS.map((m, i) => (
        <section key={m.key} id={m.slug} className={`nm-section ${i % 2 ? 'nm-void' : 'nm-marble'} ${s.group}`}>
          <p className="nm-label">
            {roman(i + 1)} · {m.name}
          </p>
          <h2 className="nm-title" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Glyph3D name={m.key} size={40} color={m.color} ground={i % 2 ? 'dark' : 'light'} /> {heading(m)}
          </h2>
          <h3 className={p.navTitle}>{m.key === 'asc' || m.key === 'mc' ? 'In the signs' : `${m.name} in the signs`}</h3>
          <List items={SIGNS.map((sg) => ({ slug: slugFor(m.key, { sign: sg.key as SignKey }), label: titleFor(m.key, { sign: sg.key as SignKey }), glyph: <Glyph name={sg.key as SignKey} size={18} color={ELEMENT_COLORS[sg.element]} weight={1.8} /> }))} />
          {m.houses && (
            <>
              <h3 className={p.navTitle} style={{ marginTop: 28 }}>
                {m.name} in the houses
              </h3>
              <List items={HOUSES.map((h) => ({ slug: slugFor(m.key, { house: h.n }), label: titleFor(m.key, { house: h.n }), glyph: <span className={p.navNumeral}>{h.roman}</span> }))} />
            </>
          )}
        </section>
      ))}
    </>
  );
}
