import type { Metadata } from 'next';
import Link from 'next/link';
import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { BODIES, ELEMENT_COLORS, SIGNS } from '@/lib/astro/constants';
import { pointColor } from '@/lib/astro/points';
import { PLACEMENT_COPY } from '@/lib/placements/copy';
import Hero from '../_market/Hero';
import s from '../tools/hub.module.css';
import p from './_placement/placement.module.css';

const title = 'Planets in Signs: Astrology Placement Meanings';
const description = 'What every planet means in every zodiac sign, from Sun in Aries to Pluto in Pisces: love, career, money, strengths and challenges, with famous people and dates.';

export const metadata: Metadata = { title: { absolute: `${title} · Astronomads` }, description, alternates: { canonical: '/astrology' }, openGraph: { title, description, url: '/astrology' } };

export default function AstrologyHub() {
  return (
    <>
      <Hero label="Astrology" title="Planets in signs" lead="What each planet means in each sign of the zodiac, read in depth for love, work, money and growth." />
      {BODIES.map((b, i) => (
        <section key={b.key} id={b.key} className={`nm-section ${i % 2 ? 'nm-void' : 'nm-marble'} ${s.group}`}>
          <p className="nm-label">
            {String(i + 1).padStart(2, '0')} · {b.name}
          </p>
          <h2 className="nm-title" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Glyph3D name={b.key} size={40} color={pointColor(b.key)} ground={i % 2 ? 'dark' : 'light'} /> {b.name} in the signs
          </h2>
          <ul className={p.navList}>
            {SIGNS.map((sg) => {
              const slug = `${b.key}-in-${sg.key}`;
              const inner = (
                <>
                  <Glyph name={sg.key as SignKey} size={18} color={ELEMENT_COLORS[sg.element]} weight={1.8} /> {b.name} in {sg.name}
                </>
              );
              return (
                <li key={slug}>
                  {PLACEMENT_COPY[slug] ? (
                    <Link href={`/astrology/${slug}`}>{inner}</Link>
                  ) : (
                    <span>
                      {inner}
                      <span className={p.soon}>Soon</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
