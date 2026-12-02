import type { Metadata } from 'next';
import { feePercent } from '@/lib/services/readers';
import Hero from '../_market/Hero';
import Readers from '../_market/Readers';
import { AskChips, HowItWorks, JoinPanel, Trust } from '../_market/ServicesSections';
import s from '../tools/hub.module.css';

const title = 'Talk to a Tarot Reader or Astrologer';
const description = 'Book a live or written reading with a checked tarot reader or astrologer on Astronomads. Find a reader for love, work or a big decision, pay securely and meet.';

export const metadata: Metadata = {
  title: { absolute: `${title} · Astronomads` },
  description,
  alternates: { canonical: '/services' },
  openGraph: { title, description, url: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <Hero label="Services" title="Talk to a reader" lead="Tarot readers and astrologers, each one checked by us, reading for you by video, phone, chat or in writing.">
        <AskChips base="/services" />
      </Hero>
      <section id="readers" className={`nm-section nm-marble ${s.group}`} style={{ scrollMarginTop: 80 }}>
        <p className="nm-label">01 · Readers</p>
        <h2 className="nm-title">Find your reader</h2>
        <Readers />
      </section>
      <section className={`nm-section nm-marble ${s.group}`}>
        <p className="nm-label">02 · How it works</p>
        <h2 className="nm-title">From question to reading</h2>
        <HowItWorks />
        <div style={{ height: 18 }} />
        <Trust />
      </section>
      <section className={`nm-section nm-marble ${s.group}`}>
        <JoinPanel feePercent={feePercent(process.env.PLATFORM_FEE_PERCENT)} />
      </section>
    </>
  );
}
