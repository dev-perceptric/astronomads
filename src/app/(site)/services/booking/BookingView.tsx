'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api } from '@/lib/account';
import { money } from '@/lib/shop/catalog';
import { FORMATS, type SessionFormat } from '@/lib/services/readers';
import m from '../../_market/market.module.css';

type Booking = { reader: { slug: string; name: string; minutes: number }; name: string; format: SessionFormat; question: string; times: string; amount: number; status: 'pending' | 'paid' };

/** Where Stripe sends the client back: the booking, once the payment is confirmed. */
export default function BookingView() {
  const token = useSearchParams().get('b') ?? '';
  const [b, setB] = useState<Booking | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let tries = 0;
    let stop = false;
    const load = async () => {
      const r = await api<{ booking: Booking }>(`/api/bookings?b=${encodeURIComponent(token)}`);
      if (stop) return;
      if (!r.ok) return setError(r.error);
      setB(r.data.booking);
      if (r.data.booking.status !== 'paid' && ++tries < 6) setTimeout(load, 2000);
    };
    load();
    return () => {
      stop = true;
    };
  }, [token]);

  return (
    <section className={`nm-section nm-marble ${m.page}`}>
      <p className="nm-label">Booking</p>
      {error ? (
        <div className={m.empty}>
          <p className={m.emptyTitle}>{error}</p>
          <Link href="/support" className="nm-btn nm-btn-primary">
            Contact support
          </Link>
        </div>
      ) : !b ? (
        <p className={m.ok}>Checking your payment…</p>
      ) : (
        <div style={{ maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <h1 className="nm-title" style={{ margin: 0 }}>
            {b.status === 'paid' ? `You’re booked with ${b.reader.name}` : 'Waiting for your payment'}
          </h1>
          <p className={m.lede} style={{ margin: 0 }}>
            {b.status === 'paid'
              ? `${b.reader.name} has your question and will email you within two days to set the time. Keep this page: it’s your receipt.`
              : 'If you paid, this page updates in a moment.'}
          </p>
          <ul className={m.list}>
            <li>
              {b.reader.minutes} minute {FORMATS[b.format].toLowerCase()} · {money(b.amount)}
            </li>
            {b.times && <li>Times you gave: {b.times}</li>}
            <li>Your question: {b.question}</li>
          </ul>
          <p className={m.fine}>
            Something wrong? <Link href="/support">Contact support</Link> and we’ll sort it out.
          </p>
        </div>
      )}
    </section>
  );
}
