'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Glyph } from '@/components/Glyph';
import { addToCart } from '@/lib/shop/cart';
import { DECKS, money, type Deck } from '@/lib/shop/catalog';
import s from './market.module.css';

export function DeckPhoto({ deck, big }: { deck: Deck; big?: boolean }) {
  return deck.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={deck.image} alt={`${deck.name} tarot deck`} loading={big ? 'eager' : 'lazy'} />
  ) : (
    <Glyph name="moon" size={big ? 96 : 56} color="var(--astral)" weight={1.4} />
  );
}

export function AddButton({ deck, className = '' }: { deck: Deck; className?: string }) {
  const [added, setAdded] = useState(false);
  if (!deck.inStock) return <span className={s.soldOut}>Sold out</span>;
  return (
    <button
      type="button"
      className={`nm-btn nm-btn-primary ${className}`}
      onClick={() => {
        addToCart(deck.id);
        setAdded(true);
        setTimeout(() => setAdded(false), 1600);
      }}
    >
      {added ? 'Added' : 'Add to cart'}
    </button>
  );
}

/** Every deck in the catalog, or a short note while the first decks are on their way. */
export default function DeckGrid() {
  if (!DECKS.length)
    return (
      <div className={s.empty}>
        <p className={s.emptyTitle}>Our first decks are on the way</p>
        <p className={s.emptyText}>Printed tarot decks, shipped to your door. While you wait, book a live reading with one of our tarot readers.</p>
        <Link href="/services/tarot" className="nm-btn nm-btn-primary">
          Meet the tarot readers
        </Link>
      </div>
    );
  return (
    <div className={s.grid}>
      {DECKS.map((d) => (
        <div key={d.id} className={s.product}>
          <Link href={`/shop/deck?d=${d.id}`} className={s.photo} aria-label={d.name}>
            <DeckPhoto deck={d} />
          </Link>
          <Link href={`/shop/deck?d=${d.id}`} className={s.productName}>
            {d.name}
          </Link>
          <p className={s.productLine}>{d.tagline}</p>
          <div className={s.productFoot}>
            <span className={s.price}>{money(d.amount)}</span>
            <AddButton deck={d} />
          </div>
        </div>
      ))}
    </div>
  );
}
