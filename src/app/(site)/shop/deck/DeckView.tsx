'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { deckById, money } from '@/lib/shop/catalog';
import { AddButton, DeckPhoto } from '../../_market/DeckGrid';
import m from '../../_market/market.module.css';

/** One deck: photo, what it is, what's in the box, and Add to cart. */
export default function DeckView() {
  const deck = deckById(useSearchParams().get('d'));
  if (!deck)
    return (
      <section className={`nm-section nm-marble ${m.page}`}>
        <div className={m.empty}>
          <p className={m.emptyTitle}>We can’t find that deck</p>
          <Link href="/shop#decks" className="nm-btn nm-btn-primary">
            See all decks
          </Link>
        </div>
      </section>
    );
  return (
    <section className={`nm-section nm-marble ${m.page}`}>
      <p className="nm-label">
        <Link href="/shop" style={{ color: 'inherit' }}>
          Shop
        </Link>{' '}
        · Tarot decks
      </p>
      <div className={m.split}>
        <div>
          <div className={m.photo} style={{ maxWidth: 560 }}>
            <DeckPhoto deck={deck} big />
          </div>
          <h1 className="nm-title" style={{ margin: '32px 0 16px' }}>
            {deck.name}
          </h1>
          <div className={m.prose}>
            {deck.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <aside className={m.side}>
          <p className="nm-label">{deck.name}</p>
          <p className={m.big}>{money(deck.amount)}</p>
          {deck.inside.length > 0 && (
            <ul className={m.list}>
              {deck.inside.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          )}
          <AddButton deck={deck} className={m.wide} />
          <p className={m.fine}>Secure payment by Stripe. Shipping address at checkout.</p>
        </aside>
      </div>
    </section>
  );
}
