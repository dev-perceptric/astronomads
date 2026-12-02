'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import Stipple from '@/components/Stipple';
import PersonPicker from '@/components/site/PersonPicker';
import { loadProfile, type BirthProfile } from '@/lib/profile';
import { catalogItem, type ReportKey } from '@/lib/reports/catalog';
import { DELIVERY_HOURS, isProduct } from '@/lib/reports/products';
import BuyPanel from '../_doc/BuyPanel';
import { REPORT_DOCS } from '../_doc/samples';
import s from '../_doc/reports.module.css';

/** The next thirteen months, for the Monthly Forecast. */
function months(): { value: string; label: string }[] {
  const now = new Date();
  return Array.from({ length: 13 }, (_, i) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + i, 1));
    return { value: `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`, label: d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }) };
  });
}

/** Ordering any report: whose chart, a free preview, and the buy panel. ?r=<report>. */
export default function OrderView() {
  const key = useSearchParams().get('r') ?? '';
  const item = catalogItem(key);
  const [a, setA] = useState<BirthProfile | null>(null);
  const [b, setB] = useState<BirthProfile | null>(null);
  const monthList = useMemo(months, []);
  const [month, setMonth] = useState(monthList[1].value);

  useEffect(() => {
    if (item?.key !== 'child') setA(loadProfile());
  }, [item?.key]);

  if (!item || !isProduct(item.key))
    return (
      <section className={`nm-section nm-marble ${s.wait}`}>
        <p className={s.waitTitle}>Choose a report</p>
        <Link href="/reports" className="nm-btn nm-btn-primary">
          See every report
        </Link>
      </section>
    );

  const two = item.people === 2;
  const ready = a && (!two || b);
  const [y, m] = month.split('-').map(Number);
  const from = item.key === 'month' ? new Date(Date.UTC(y, m - 1, 0, 12)) : new Date();
  const back = `/reports/order?r=${item.key}`;

  return (
    <>
      <section className={`nm-section nm-void ${s.hero}`}>
        <Stipple kind="field" tone="astral" className={s.field} />
        <div className={`nm-bracket ${s.heroFrame}`}>
          <p className="nm-label">Report</p>
          <h1 className={`${s.title} fade-up`}>{item.name}</h1>
          <p className={s.lead}>
            {item.tagline} Written for you from your exact chart and delivered within {DELIVERY_HOURS} hours.
          </p>
        </div>
      </section>
      <section className="nm-section nm-marble">
        <div className={s.product}>
          <div>
            {!ready ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 560 }}>
                <PersonPicker label={item.key === 'child' ? 'Your child' : two ? 'First person' : 'Whose chart?'} value={a} onChange={setA} />
                {two && <PersonPicker label="Second person" value={b} onChange={setB} />}
                <p className={s.toolbarText}>
                  Want to see the whole thing first? <Link href={`/reports/sample?r=${item.key}`}>Read a full sample</Link>.
                </p>
              </div>
            ) : (
              <>
                <p className={s.previewNote}>Free preview of your chart data. Your written reading comes with the full report.</p>
                {REPORT_DOCS[item.key as ReportKey]({ a: a!, b: b ?? undefined, from, full: false })}
              </>
            )}
          </div>
          <div className={s.buyCol}>
            {a && <PersonPicker label={two ? 'First person' : 'For'} value={a} onChange={setA} />}
            {two && a && <PersonPicker label="Second person" value={b} onChange={setB} />}
            {item.key === 'month' && (
              <div className="field">
                <label htmlFor="order-month">Month</label>
                <select id="order-month" className="input" value={month} onChange={(e) => setMonth(e.target.value)}>
                  {monthList.map((x) => (
                    <option key={x.value} value={x.value}>
                      {x.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {ready && <BuyPanel product={item.key} people={two ? [a!, b!] : [a!]} back={back} includes={[...item.includes, `Written for you and delivered within ${DELIVERY_HOURS} hours`]} extra={item.key === 'month' ? { month } : undefined} />}
          </div>
        </div>
      </section>
    </>
  );
}
