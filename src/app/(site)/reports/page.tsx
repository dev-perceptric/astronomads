import { roman } from '@/lib/roman';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import Stipple from '@/components/Stipple';
import { Glyph3D } from '@/components/Glyph3D';
import type { GlyphName } from '@/components/Glyph';
import { ELEMENT_COLORS } from '@/lib/astro/constants';
import { CATALOG, GROUPS, money, salePrice, type CatalogItem } from '@/lib/reports/catalog';
import { reportHref } from '@/lib/reports/products';
import SkyNow, { type FamousPick } from './_doc/SkyNow';
import s from './_doc/reports.module.css';
import st from './_doc/store.module.css';

export const metadata: Metadata = {
  title: 'Astrology reports',
  description: 'Personal astrology reports made from your exact birth chart: portraits, forecasts, compatibility and a love calendar, written by Astronomads.',
  alternates: { canonical: '/reports' },
};

const GROUP_TEXT: Record<string, string> = {
  Portraits: 'Who you are, read from the whole chart.',
  'Detailed forecasts': 'What the sky does to your chart, with exact dates, from one month to two years.',
  'Standard forecasts': 'The big chapters only, short and clear.',
  Compatibility: 'Two charts side by side and the chart the two of you make.',
  Calendars: 'Dates to plan around.',
  Horoscope: 'Your own horoscope, from your own chart, every week.',
};

/** A small pick of well known people for the sidebar: the most famous with a Moon sign that is sure all day. */
function famousPicks(): FamousPick[] {
  const raw = JSON.parse(readFileSync(path.join(process.cwd(), 'public/data/celebs.json'), 'utf8')) as { fields: string[]; people: (string | number)[][] };
  const f = (k: string) => raw.fields.indexOf(k);
  return raw.people
    .filter((p) => p[f('moonSure')] === 1)
    .sort((a, b) => Number(b[f('fame')]) - Number(a[f('fame')]))
    .slice(0, 80)
    .map((p) => ({ name: String(p[f('name')]), occupation: String(p[f('occupation')]), date: String(p[f('date')]), sun: Number(p[f('sun')]) / 10, moon: Number(p[f('moon')]) / 10 }));
}

function Card({ c }: { c: CatalogItem }) {
  const href = c.live ? reportHref(c.key) : `/reports/sample?r=${c.key}`;
  return (
    <div className={st.card}>
      <Link href={href} className={st.art} style={{ ['--tint' as string]: ELEMENT_COLORS[c.element] }} aria-label={c.name}>
        <span className={st.photo} style={{ backgroundImage: `url(/plates/${c.element}.webp)` }} />
        <span className={st.tint} />
        <span className={st.symbol}>
          <Glyph3D name={c.symbol as GlyphName} size={72} color={`var(--p-${c.symbol})`} ground="light" />
        </span>
        {c.sale && <span className={st.ribbon}>{c.sale}% off</span>}
        <span className={st.artName}>{c.name}</span>
      </Link>
      <div className={st.body}>
        <p className={st.tagline}>{c.tagline}</p>
        <p className={st.priceRow}>
          {c.sale ? (
            <>
              <span className={st.price}>{money(salePrice(c))}</span>
              <s className={st.was}>{money(c.amount)}</s>
            </>
          ) : (
            <span className={st.price}>{money(c.amount)}</span>
          )}
          {c.key === 'horoscope' && <span className={st.per}>a month</span>}
          <span className={c.live ? st.live : st.soon}>{c.live ? 'Available' : 'Coming soon'}</span>
        </p>
        <div className={st.actions}>
          <Link href={`/reports/sample?r=${c.key}`} className="nm-btn">
            See a sample
          </Link>
          {c.live && (
            <Link href={reportHref(c.key)} className="nm-btn nm-btn-primary">
              Get yours
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const famous = famousPicks();
  return (
    <>
      <section className={`nm-section nm-void ${s.hero}`}>
        <Stipple kind="field" tone="astral" className={s.field} />
        <div className={`nm-bracket ${s.heroFrame}`}>
          <p className="nm-label">Reports</p>
          <h1 className={`${s.title} fade-up`}>Your chart, in full</h1>
          <p className={s.lead}>Long reads made from your exact birth chart, to keep as a page or a PDF. Every report has a full sample to read first.</p>
        </div>
      </section>
      <section className="nm-section nm-marble">
        <div className={st.layout}>
          <div className={st.main}>
            <div className={st.intro}>
              <p>Each report is worked out from the moment and place you were born, with Placidus houses and the true lunar node. The words are our own, written for real life: love, work, money, family and the choices in front of you.</p>
              <p>Every chart carries strengths and harder edges. The reports describe both and show what helps, because a chart describes tendencies and you decide what to do with them.</p>
              <p>Every report is written for you, from your own chart, by our writer and editor working in the house voice, then checked against your chart data. Your chart data opens the moment you pay, and your written reading reaches your inbox within 48 hours. It stays in your account, and you can save it as a PDF.</p>
            </div>
            {GROUPS.map((g, i) => {
              const items = CATALOG.filter((c) => c.group === g);
              return (
                <section key={g} className={st.group} id={g.toLowerCase().replace(/\s+/g, '-')}>
                  <p className="nm-label">
                    {roman(i + 1)} · {g}
                  </p>
                  <p className={st.groupText}>{GROUP_TEXT[g]}</p>
                  <div className={st.cards}>
                    {items.map((c) => (
                      <Card key={c.key} c={c} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
          <aside className={st.side}>
            <SkyNow famous={famous} />
          </aside>
        </div>
      </section>
    </>
  );
}
