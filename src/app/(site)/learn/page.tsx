import type { Metadata } from 'next';
import Link from 'next/link';
import { Glyph, type SignKey } from '@/components/Glyph';
import Stipple from '@/components/Stipple';
import { ELEMENT_COLORS } from '@/lib/astro/constants';
import { ARTICLES } from '@/lib/learn';
import { SIGN_FACTS } from '@/lib/zodiac/signs';
import s from '../tools/hub.module.css';
import b from './blog.module.css';

const title = 'Learn Astrology: Signs, Houses and Chart Structure';
const description = 'In-depth astrology guides from Astronomads: house systems, hemispheres and quadrants, the twelve signs and sign compatibility, with live tools for your own chart.';

export const metadata: Metadata = {
  title: { absolute: `${title} · Astronomads` },
  description,
  alternates: { canonical: '/learn' },
  openGraph: { title, description, url: '/learn', images: [{ url: '/og/zodiac-aquarius.png', width: 1200, height: 630 }] },
};

export default function LearnPage() {
  return (
    <>
      <section className={`nm-section nm-void ${s.hero}`}>
        <Stipple kind="field" tone="astral" className={s.field} />
        <div className={`nm-bracket ${s.heroFrame}`}>
          <p className="nm-label">Blog</p>
          <h1 className={`${s.title} fade-up`}>How a chart works</h1>
          <p className={s.lead}>Long reads on the structure of astrology, each with drawings and a live tool for your own chart.</p>
        </div>
      </section>
      <section className={`nm-section nm-marble ${b.group}`}>
        <p className="nm-label">Guides</p>
        <h2 className="nm-title">Chart structure</h2>
        <div className={b.guides}>
          {ARTICLES.map((a) => (
            <Link key={a.slug} href={`/learn/${a.slug}`} className={b.guide}>
              <span className={b.time}>{a.minutes} minute read</span>
              <span className={b.guideTitle}>{a.h1}</span>
              <span className={b.guideText}>{a.lead}</span>
              <span className={b.more}>Read the guide</span>
            </Link>
          ))}
        </div>
      </section>
      <section className={`nm-section nm-marble ${b.group}`}>
        <p className="nm-label">Placements</p>
        <h2 className="nm-title">Planets in signs</h2>
        <p className={b.intro}>What every planet means in every sign, developed and undeveloped.</p>
        <Link href="/astrology" className="nm-btn nm-btn-primary">
          Read the placements
        </Link>
      </section>
      <section className={`nm-section nm-marble ${b.group}`}>
        <p className="nm-label">The zodiac</p>
        <h2 className="nm-title">The twelve signs</h2>
        <div className={b.signs}>
          {SIGN_FACTS.map((x) => (
            <Link key={x.key} href={`/zodiac/${x.key}`} className={b.sign}>
              <Glyph name={x.key as SignKey} size={48} color={ELEMENT_COLORS[x.element]} weight={1.4} />
              <span className={b.signName}>{x.name}</span>
              <span className={b.dates}>
                {x.usual[0]} to {x.usual[1]}
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className={`nm-section nm-void ${b.group}`}>
        <p className="nm-label">Compatibility</p>
        <h2 className="nm-title">Every sign with every sign</h2>
        <p className={b.intro}>All 78 Sun sign pairings, read in depth for love, intimacy, friendship, work and family.</p>
        <Link href="/compatibility#signs" className="nm-btn nm-btn-primary">
          See all pairings
        </Link>
      </section>
    </>
  );
}
