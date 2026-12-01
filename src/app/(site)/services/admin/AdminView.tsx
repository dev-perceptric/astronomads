'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/account';
import { money } from '@/lib/shop/catalog';
import { FORMATS, KINDS, type Reader } from '@/lib/services/readers';
import m from '../../_market/market.module.css';

type Row = Reader & { id: number; email: string; status: 'pending' | 'approved' | 'paused' | 'rejected'; createdAt: string; payoutsReady: boolean };
const ACTIONS = [
  ['approved', 'Approve'],
  ['paused', 'Pause'],
  ['rejected', 'Reject'],
] as const;

/** Review reader applications. Only for emails listed in ADMIN_EMAILS. */
export default function AdminView() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState('');
  const load = () => api<{ readers: Row[] }>('/api/readers/admin').then((r) => (r.ok ? setRows(r.data.readers) : setError(r.error)));
  useEffect(() => {
    load();
  }, []);

  const act = async (id: number, status: string) => {
    const r = await api('/api/readers/admin', 'POST', { id, status });
    if (!r.ok) return setError(r.error);
    load();
  };

  return (
    <section className={`nm-section nm-marble ${m.page}`}>
      <p className="nm-label">Admin</p>
      <h1 className="nm-title">Readers</h1>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {rows && !rows.length && <p className={m.ok}>No applications yet.</p>}
      <div className={m.admin}>
        {rows?.map((r) => (
          <div key={r.id} className={m.adminRow}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className={`${m.status} ${r.status === 'approved' && r.payoutsReady ? '' : m.statusPending}`}>
                {r.status}
                {r.payoutsReady ? ' · payouts ready' : ' · no payouts yet'}
              </span>
              <p className={m.readerName}>
                {r.name} <span className={m.readerKind}>· {KINDS[r.kind].title} · {r.email}</span>
              </p>
              <p className={m.readerLine}>{r.headline}</p>
              <p className={m.fine} style={{ whiteSpace: 'pre-line' }}>
                {r.bio}
              </p>
              <p className={m.fine}>
                {money(r.price)} for {r.minutes} min · {r.formats.map((f) => FORMATS[f]).join(', ')} · {r.years} years · {r.specialties.join(', ')} · {r.languages.join(', ')}
              </p>
              {r.status === 'approved' && r.payoutsReady && (
                <Link href={`/services/reader?r=${r.slug}`} className={m.fine}>
                  Public page
                </Link>
              )}
            </div>
            <div className={m.adminActions}>
              {ACTIONS.filter(([s]) => s !== r.status).map(([s, label]) => (
                <button key={s} className={`nm-btn ${s === 'approved' ? 'nm-btn-primary' : 'nm-btn-outline'}`} onClick={() => act(r.id, s)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
