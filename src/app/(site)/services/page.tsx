import type { Metadata } from 'next';
import Link from 'next/link';
import { KINDS } from '@/lib/services/readers';
import Hero from '../_market/Hero';
import Readers from '../_market/Readers';
import m from '../_market/market.module.css';
import s from '../tools/hub.module.css';

const title = 'Talk to a Tarot Reader or Astrologer';
const description = 'Book a live or written reading with a tarot reader or astrologer on Astronomads. Pick your reader, ask your question, pay securely and meet.';

export const metadata: Metadata = {
  title: { absolute: `${title} · Astronomads` },
  description,
  alternates: { canonical: '/services' },
  openGraph: { title, description, url: '/services' },
};

const STEPS = [
  ['Pick a reader', 'Browse tarot readers and astrologers. Each profile shows their practice, price and how they meet.'],
  ['Ask your question', 'Tell them what is on your mind, add your birth details for a chart reading, and share times that suit you.'],
  ['Pay securely', 'You pay through Stripe when you book. Your reader gets your question by email right away.'],
  ['Meet', 'Your reader emails you within two days to set the time, then meets you by video, phone, chat or in writing.'],
];

export default function ServicesPage() {
  return (
    <>
      <Hero label="Services" title="Talk to a reader" lead="Book a tarot reader or an astrologer for a reading made for you, by video, phone, chat or in writing." />
      <section className={`nm-section nm-marble ${s.group}`}>
        <p className="nm-label">01 · Choose</p>
        <h2 className="nm-title">What kind of reading?</h2>
        <div className={s.cards}>
          {Object.values(KINDS).map((k) => (
            <Link key={k.key} href={k.href} className={s.card}>
              <span className={s.cardTitle}>{k.plural}</span>
              <span className={s.cardText}>{k.line}</span>
              <span className="nm-label" style={{ margin: '8px 0 0' }}>
                Browse {k.plural.toLowerCase()}
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className={`nm-section nm-marble ${s.group}`}>
        <p className="nm-label">02 · Readers</p>
        <h2 className="nm-title">Meet the readers</h2>
        <Readers limit={6} />
      </section>
      <section id="how" className={`nm-section nm-void ${s.how}`}>
        <p className="nm-label">03 · How it works</p>
        <h2 className="nm-title">From question to reading</h2>
        <div className={s.howGrid}>
          {STEPS.map(([t, x], i) => (
            <div key={t}>
              <h3 className={s.howTitle}>
                {i + 1}. {t}
              </h3>
              <p className={s.howText}>{x}</p>
            </div>
          ))}
        </div>
      </section>
      <section className={`nm-section nm-marble ${s.group}`}>
        <p className="nm-label">04 · For readers</p>
        <h2 className="nm-title">Read on Astronomads</h2>
        <p className={m.lede}>Set your own price, session length and the ways you meet clients. Clients pay when they book, and Stripe sends your share to your bank.</p>
        <Link href="/services/join" className="nm-btn nm-btn-primary">
          Become a reader
        </Link>
      </section>
    </>
  );
}
