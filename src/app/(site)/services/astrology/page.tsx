import type { Metadata } from 'next';
import Link from 'next/link';
import Hero from '../../_market/Hero';
import Readers from '../../_market/Readers';
import { AskChips, HowItWorks } from '../../_market/ServicesSections';
import m from '../../_market/market.module.css';
import s from '../../tools/hub.module.css';

const title = 'Astrologers Online: Book an Astrology Reading';
const description = 'Book an astrology reading online with an astrologer on Astronomads: your birth chart, your year ahead or two charts together, read live or in writing.';

export const metadata: Metadata = {
  title: { absolute: `${title} · Astronomads` },
  description,
  alternates: { canonical: '/services/astrology' },
  openGraph: { title, description, url: '/services/astrology' },
};

export default function Page() {
  return (
    <>
      <Hero label="Services" title="Astrologers" lead="Your birth chart, your year ahead or two charts together, read by a person.">
        <AskChips base="/services/astrology" />
      </Hero>
      <section id="readers" className={`nm-section nm-marble ${s.group} ${m.page}`} style={{ scrollMarginTop: 80 }}>
        <nav className={m.tabs} aria-label="Kinds of reader">
          <Link href="/services/tarot" className={m.tab}>
            Tarot readers
          </Link>
          <Link href="/services/astrology" className={m.tab} aria-current="page">
            Astrologers
          </Link>
        </nav>
        <Readers kind="astrology" />
      </section>
      <section className={`nm-section nm-marble ${s.group}`}>
        <h2 className="nm-title">How booking works</h2>
        <HowItWorks />
      </section>
    </>
  );
}
