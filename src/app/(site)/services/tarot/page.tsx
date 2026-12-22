import type { Metadata } from 'next';
import Hero from '../../_market/Hero';
import Readers from '../../_market/Readers';
import JumpSelect from '../../_market/JumpSelect';
import { TopicSelect, HowItWorks } from '../../_market/ServicesSections';
import m from '../../_market/market.module.css';
import s from '../../tools/hub.module.css';

const title = 'Tarot Readers Online: Book a Tarot Reading';
const description = 'Book a tarot reading online with a tarot reader on Astronomads: love, career and life questions, read live by video, phone or chat, or written up for you.';

export const metadata: Metadata = {
  title: { absolute: `${title} · Astronomads` },
  description,
  alternates: { canonical: '/services/tarot' },
  openGraph: { title, description, url: '/services/tarot' },
};

export default function Page() {
  return (
    <>
      <Hero label="Services" title="Tarot readers" lead="A spread laid for your question, read live or written up for you.">
        <TopicSelect base="/services/tarot" skipChart />
      </Hero>
      <section id="readers" className={`nm-section nm-marble ${s.group} ${m.page}`} style={{ scrollMarginTop: 80 }}>
        <div style={{ marginBottom: 32, position: 'relative', zIndex: 5 }}>
          <JumpSelect
            label="Kind of reader"
            value="/services/tarot"
            options={[
              { value: '/services/tarot', label: 'Tarot readers' },
              { value: '/services/astrology', label: 'Astrologers' },
            ]}
          />
        </div>
        <Readers kind="tarot" />
      </section>
      <section className={`nm-section nm-marble ${s.group}`}>
        <h2 className="nm-title">How booking works</h2>
        <HowItWorks />
      </section>
    </>
  );
}
