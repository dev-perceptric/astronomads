'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api } from '@/lib/account';
import type { BirthProfile } from '@/lib/profile';
import { DELIVERY_HOURS, PRODUCTS, type ProductKey } from '@/lib/reports/products';
import type { WrittenReport } from '@/lib/reports/writer/format';
import { REPORT_DOCS } from '../_doc/samples';
import WrittenDoc from '../_doc/WrittenDoc';
import s from '../_doc/reports.module.css';

type Order = { token: string; product: ProductKey; people: BirthProfile[]; status: 'pending' | 'paid'; email: string | null; params: { month?: string }; paidAt: string | null; createdAt: string };
type Job = { status: 'writing' | 'ready'; dueAt: string; report: WrittenReport | null };

const utc = (s: string) => new Date(`${s.replace(' ', 'T')}Z`);
const when = (d: Date) => d.toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

/** The day the chart data is drawn from, as the writer saw it. */
function fromOf(o: Order): Date {
  if (o.params?.month) {
    const [y, m] = o.params.month.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, 0, 12));
  }
  return utc(o.paidAt ?? o.createdAt);
}

/** A paid report, opened by its secret link: the written reading when it is ready, and the chart data from the start. */
export default function ReportView() {
  const token = useSearchParams().get('order') ?? '';
  const [order, setOrder] = useState<Order | null>(null);
  const [job, setJob] = useState<Job | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const load = async () => {
      const r = await api<{ order: Order; job: Job | null }>(`/api/orders?token=${encodeURIComponent(token)}`);
      if (!r.ok) return setError(r.error);
      setOrder(r.data.order);
      setJob(r.data.job);
      if (r.data.order.status !== 'paid' && tries++ < 15) timer = setTimeout(load, 2000);
    };
    if (token) load();
    else setError('This report link is missing its code.');
    return () => clearTimeout(timer);
  }, [token]);

  if (error)
    return (
      <section className={`nm-section nm-marble ${s.wait}`}>
        <p className={s.waitTitle}>{error}</p>
        <Link href="/reports" className="nm-btn nm-btn-primary">
          See reports
        </Link>
      </section>
    );
  if (!order) return <section className={`nm-section nm-marble ${s.blank}`} />;
  if (order.status !== 'paid')
    return (
      <section className={`nm-section nm-marble ${s.wait}`}>
        <p className={s.waitTitle}>Confirming your payment</p>
        <p className={s.toolbarText}>This takes a few seconds. If it stays here, refresh the page; your link keeps working.</p>
      </section>
    );

  const name = PRODUCTS[order.product]?.name ?? 'Report';
  const doc = REPORT_DOCS[order.product]({ a: order.people[0], b: order.people[1], from: fromOf(order), full: true });

  return (
    <section className="nm-section nm-marble">
      <div className={s.toolbar}>
        <span className={s.toolbarText}>
          {name}
          {order.email ? ` · link sent to ${order.email}` : ''}
        </span>
        <button className="nm-btn nm-btn-outline" onClick={() => window.print()}>
          Save as PDF
        </button>
      </div>
      {job?.status === 'ready' && job.report ? (
        <>
          <WrittenDoc report={job.report} label={name} meta={order.people.map((p) => p.name).join(' and ')} />
          <div className={s.toolbar} style={{ marginTop: 56 }}>
            <span className="nm-label">Your chart data</span>
          </div>
          {doc}
        </>
      ) : job ? (
        <>
          <div className={s.unlock} style={{ margin: '0 auto 40px', maxWidth: 640 }}>
            <p className={s.unlockTitle}>Your reading is being written</p>
            <p className={s.toolbarText}>
              We are writing your {name} from your own chart now. It appears on this page and in your inbox by {when(utc(job.dueAt))}, within {DELIVERY_HOURS} hours of your order. Your chart data is ready below.
            </p>
          </div>
          {doc}
        </>
      ) : (
        doc
      )}
    </section>
  );
}
