'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, useAccount } from '@/lib/account';
import { setQty, useCart } from '@/lib/shop/cart';
import { MAX_QTY, cartTotal, cleanCart, money } from '@/lib/shop/catalog';
import { DeckPhoto } from '../_market/DeckGrid';
import m from '../_market/market.module.css';

/** The cart: each deck with its count, the total, and checkout on Stripe with a shipping address. */
export default function CartView() {
  const cart = useCart();
  const account = useAccount();
  const [onSale, setOnSale] = useState<boolean | null>(null);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const lines = cleanCart(cart.lines);
  const total = cartTotal(lines);

  useEffect(() => {
    api<{ enabled: boolean }>('/api/shop/checkout').then((r) => setOnSale(r.ok && r.data.enabled));
  }, []);

  const checkout = async () => {
    setBusy(true);
    setError('');
    const r = await api<{ url: string }>('/api/shop/checkout', 'POST', { items: cart.lines, email: account.status === 'in' ? undefined : email });
    if (!r.ok || !r.data.url) {
      setBusy(false);
      return setError(r.ok ? 'Checkout could not start. Try again.' : r.error);
    }
    window.location.href = r.data.url;
  };

  return (
    <section className={`nm-section nm-marble ${m.page}`}>
      <p className="nm-label">Cart</p>
      <h1 className="nm-title">Your cart</h1>
      {!cart.ready ? null : !lines.length ? (
        <div className={m.empty}>
          <p className={m.emptyTitle}>Your cart is empty</p>
          <p className={m.emptyText}>Tarot decks you add from the shop show up here. Astrology readings check out on their own page, after you add the birth details.</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Link href="/shop" className="nm-btn nm-btn-primary">
              Go to the shop
            </Link>
            <Link href="/services" className="nm-btn nm-btn-outline">
              Book a reader
            </Link>
          </div>
        </div>
      ) : (
        <div className={m.split}>
          <ul className={m.lines}>
            {lines.map(({ deck, qty }) => (
              <li key={deck.id} className={m.line}>
                <div className={m.thumb} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <DeckPhoto deck={deck} />
                </div>
                <div>
                  <p className={m.lineName}>
                    <Link href={`/shop/deck?d=${deck.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {deck.name}
                    </Link>
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                    <span className={m.qty}>
                      <button type="button" aria-label={`One less ${deck.name}`} onClick={() => setQty(deck.id, qty - 1)}>
                        −
                      </button>
                      <span aria-live="polite">{qty}</span>
                      <button type="button" aria-label={`One more ${deck.name}`} onClick={() => setQty(deck.id, qty + 1)} disabled={qty >= MAX_QTY}>
                        +
                      </button>
                    </span>
                    <button type="button" className={m.remove} onClick={() => setQty(deck.id, 0)}>
                      Remove
                    </button>
                  </div>
                </div>
                <span className={m.price}>{money(deck.amount * qty)}</span>
              </li>
            ))}
          </ul>
          <aside className={m.side}>
            <div className={m.row}>
              <span>Subtotal</span>
              <strong>{money(total)}</strong>
            </div>
            <p className={m.fine}>Shipping and any tax are added on the next page.</p>
            {onSale === false ? (
              <p className={m.ok}>Checkout opens very soon.</p>
            ) : (
              <>
                {account.status !== 'in' && (
                  <div className="field">
                    <label htmlFor="cart-email">Email for your receipt</label>
                    <input id="cart-email" className="input" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                  </div>
                )}
                {error && (
                  <p className="error" role="alert">
                    {error}
                  </p>
                )}
                <button className={`nm-btn nm-btn-primary ${m.wide}`} onClick={checkout} disabled={busy || onSale === null}>
                  {busy ? 'Opening checkout…' : 'Check out'}
                </button>
                <p className={m.fine}>Secure payment by Stripe. We never see your card.</p>
              </>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}
