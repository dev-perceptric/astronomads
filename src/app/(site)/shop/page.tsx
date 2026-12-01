import type { Metadata } from 'next';
import Link from 'next/link';
import { PRODUCTS, price } from '@/lib/reports/products';
import { KINDS } from '@/lib/services/readers';
import DeckGrid from '../_market/DeckGrid';
import Hero from '../_market/Hero';
import m from '../_market/market.module.css';
import s from '../tools/hub.module.css';

const title = 'Shop: Tarot Decks and Astrology Readings';
const description = 'Tarot decks shipped to your door and in-depth astrology readings made from your exact birth chart, from Astronomads.';

export const metadata: Metadata = {
  title: { absolute: `${title} · Astronomads` },
  description,
  alternates: { canonical: '/shop' },
  openGraph: { title, description, url: '/shop' },
};

export default function ShopPage() {
  return (
    <>
      <Hero label="Shop" title="Decks and readings" lead="Tarot decks for your table and astrology readings made from your exact birth chart." />
      <section id="decks" className={`nm-section nm-marble ${s.group}`}>
        <p className="nm-label">01 · Tarot decks</p>
        <h2 className="nm-title">Tarot decks</h2>
        <p className={m.lede}>Full 78 card decks, shipped by post.</p>
        <DeckGrid />
      </section>
      <section id="readings" className={`nm-section nm-marble ${s.group}`}>
        <p className="nm-label">02 · Astrology readings</p>
        <h2 className="nm-title">Astrology readings</h2>
        <p className={m.lede}>Long reads made from your birth chart, ready the moment you pay. Preview yours free first.</p>
        <div className={s.cards}>
          {Object.values(PRODUCTS).map((p) => (
            <Link key={p.key} href={`/reports/${p.key}`} className={s.card}>
              <span className="nm-label" style={{ margin: 0 }}>
                {p.people === 1 ? 'One person' : 'Two people'}
              </span>
              <span className={s.cardTitle}>{p.name}</span>
              <span className={s.cardText}>{p.tagline}</span>
              <span className={m.price} style={{ marginTop: 'auto' }}>
                {price(p)}
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className={`nm-section nm-void ${s.how}`}>
        <p className="nm-label">03 · Talk to a person</p>
        <h2 className="nm-title">Want a live reading?</h2>
        <div className={s.howGrid}>
          {Object.values(KINDS).map((k) => (
            <div key={k.key}>
              <h3 className={s.howTitle}>{k.plural}</h3>
              <p className={s.howText}>{k.line}</p>
              <p className={s.howText} style={{ marginTop: 12 }}>
                <Link href={k.href} style={{ color: 'var(--marble)' }}>
                  Browse {k.plural.toLowerCase()}
                </Link>
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
