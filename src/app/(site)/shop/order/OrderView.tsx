'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api } from '@/lib/account';
import { clearCart } from '@/lib/shop/cart';
import { money } from '@/lib/shop/catalog';
import m from '../../_market/market.module.css';

type Order = { items: { id: string; name: string; qty: number; amount: number }[]; amount: number; status: 'pending' | 'paid'; email: string | null };

/** Where Stripe sends the buyer back: the order, once the payment is confirmed. */
export default function OrderView() {
  const token = useSearchParams().get('o') ?? '';
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let tries = 0;
    let stop = false;
    const load = async () => {
      const r = await api<{ order: Order }>(`/api/shop/order?o=${encodeURIComponent(token)}`);
      if (stop) return;
      if (!r.ok) return setError(r.error);
      setOrder(r.data.order);
      if (r.data.order.status === 'paid') clearCart();
      else if (++tries < 6) setTimeout(load, 2000);
    };
    load();
    return () => {
      stop = true;
    };
  }, [token]);

  return (
    <section className={`nm-section nm-marble ${m.page}`}>
      <p className="nm-label">Order</p>
      {error ? (
        <div className={m.empty}>
          <p className={m.emptyTitle}>{error}</p>
          <Link href="/support" className="nm-btn nm-btn-primary">
            Contact support
          </Link>
        </div>
      ) : !order ? (
        <p className={m.ok}>Checking your payment…</p>
      ) : (
        <>
          <h1 className="nm-title">{order.status === 'paid' ? 'Thank you, your order is in' : 'Waiting for your payment'}</h1>
          <ul className={m.lines} style={{ maxWidth: 640 }}>
            {order.items.map((i) => (
              <li key={i.id} className={m.line} style={{ gridTemplateColumns: 'minmax(0, 1fr) auto' }}>
                <p className={m.lineName}>
                  {i.qty} × {i.name}
                </p>
                <span className={m.price}>{money(i.amount * i.qty)}</span>
              </li>
            ))}
          </ul>
          <p className={m.emptyText} style={{ marginTop: 24 }}>
            {order.status === 'paid'
              ? `We sent a receipt${order.email ? ` to ${order.email}` : ''} and will email you again when your order ships.`
              : 'If you paid, this page updates in a moment. If you left checkout early, your cart is still saved.'}
          </p>
        </>
      )}
    </section>
  );
}
