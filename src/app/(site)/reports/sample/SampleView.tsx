'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Stipple from '@/components/Stipple';
import { CATALOG, SAMPLE_A, SAMPLE_B, SAMPLE_CHILD, SAMPLE_FROM, catalogItem, money, salePrice } from '@/lib/reports/catalog';
import { reportHref } from '@/lib/reports/products';
import { parseReport, type WrittenReport } from '@/lib/reports/writer/format';
import { REPORT_DOCS } from '../_doc/samples';
import WrittenDoc from '../_doc/WrittenDoc';
import s from '../_doc/reports.module.css';
import st from '../_doc/store.module.css';

/** A full sample of any report, for made up people, picked with ?r=<report>. */
export default function SampleView() {
  const key = useSearchParams().get('r') ?? 'portrait';
  const item = catalogItem(key) ?? CATALOG[0];
  const a = item.key === 'child' ? SAMPLE_CHILD : SAMPLE_A;
  const who = item.people === 2 ? `${SAMPLE_A.name} and ${SAMPLE_B.name}` : a.name;

  const [written, setWritten] = useState<{ key: string; report: WrittenReport } | null>(null);

  useEffect(() => {
    document.title = `Sample: ${item.name} · Astronomads`;
    let live = true;
    fetch(`/report-samples/${item.key}.txt`)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((t) => live && setWritten({ key: item.key, report: parseReport(t) }))
      .catch(() => live && setWritten(null));
    return () => {
      live = false;
    };
  }, [item.key, item.name]);

  return (
    <>
      <section className={`nm-section nm-void ${s.hero}`}>
        <Stipple kind="field" tone="astral" className={s.field} />
        <div className={`nm-bracket ${s.heroFrame}`}>
          <p className="nm-label">Sample report</p>
          <h1 className={`${s.title} fade-up`}>{item.name}</h1>
          <p className={s.lead}>{item.tagline}</p>
        </div>
      </section>
      <section className="nm-section nm-marble">
        <nav className={st.pick} aria-label="Sample reports">
          {CATALOG.map((c) => (
            <Link key={c.key} href={`/reports/sample?r=${c.key}`} className={st.chip} aria-current={c.key === item.key ? 'page' : undefined} scroll={false}>
              {c.name}
            </Link>
          ))}
        </nav>
        <div className={st.sampleBar}>
          <p>
            <strong>This is a full sample</strong> for {who}, made up people, written from 2 December 2026: the written reading first, then the chart data it comes from. Yours is written from your own birth details and delivered within 48 hours.
          </p>
          {item.live ? (
            <Link href={reportHref(item.key)} className="nm-btn nm-btn-primary">
              Get yours for {money(salePrice(item))}
            </Link>
          ) : (
            <span className="nm-btn" aria-disabled="true">
              Coming soon · {money(item.amount)}
            </span>
          )}
        </div>
        {written?.key === item.key && (
          <>
            <WrittenDoc report={written.report} label={`${item.name} · sample`} meta={who} />
            <div className={st.sampleBar} style={{ marginTop: 56 }}>
              <p>
                <strong>The chart data</strong> the reading was written from. Every report comes with it.
              </p>
            </div>
          </>
        )}
        {REPORT_DOCS[item.key]({ a, b: item.people === 2 ? SAMPLE_B : undefined, from: SAMPLE_FROM, full: true })}
      </section>
    </>
  );
}
