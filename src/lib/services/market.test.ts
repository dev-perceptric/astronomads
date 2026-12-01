import { describe, expect, it } from 'vitest';
import { cartTotal, cleanCart, MAX_QTY, type Deck } from '@/lib/shop/catalog';
import { parseBooking, parseReader, slugFor } from './readers';

const deck = (id: string, amount: number, inStock = true): Deck => ({ id, name: id, tagline: '', about: [], inside: [], amount, currency: 'usd', image: null, inStock });
const catalog = [deck('moon', 4500), deck('sun', 3000), deck('gone', 2000, false)];

describe('cart', () => {
  it('keeps only real, in stock decks at catalog prices', () => {
    const lines = cleanCart(
      [
        { id: 'moon', qty: 2, amount: 1 },
        { id: 'fake', qty: 1 },
        { id: 'gone', qty: 1 },
        { id: 'sun', qty: 0 },
        { id: 'sun', qty: -3 },
      ],
      catalog,
    );
    expect(lines.map((l) => [l.deck.id, l.qty])).toEqual([['moon', 2]]);
    expect(cartTotal(lines)).toBe(9000);
  });
  it('merges repeats and caps the count', () => {
    const lines = cleanCart(
      [
        { id: 'sun', qty: 7 },
        { id: 'sun', qty: 9 },
      ],
      catalog,
    );
    expect(lines).toHaveLength(1);
    expect(lines[0].qty).toBe(MAX_QTY);
  });
  it('rejects junk', () => {
    expect(cleanCart('moon', catalog)).toEqual([]);
    expect(cleanCart([null, 3, { id: 'moon', qty: 'x' }], catalog)).toEqual([]);
  });
});

const good = {
  kind: 'tarot',
  name: '  Ada   Moon ',
  headline: 'Tarot for love and big choices',
  bio: 'I have read tarot for twelve years, first for friends and then for clients around the world. I read with the Rider Waite Smith deck and talk through each card with you.',
  specialties: 'Love, Career, , Big choices',
  languages: ['English', 'Spanish'],
  formats: ['video', 'written', 'fax'],
  years: '12',
  price: '45',
  minutes: '30',
};

describe('reader applications', () => {
  it('cleans a good application', () => {
    const r = parseReader(good);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value.name).toBe('Ada Moon');
    expect(r.value.specialties).toEqual(['Love', 'Career', 'Big choices']);
    expect(r.value.formats).toEqual(['video', 'written']);
    expect(r.value.price).toBe(4500);
    expect(r.value.minutes).toBe(30);
  });
  it('turns away bad fields', () => {
    expect(parseReader({ ...good, kind: 'palm' }).ok).toBe(false);
    expect(parseReader({ ...good, bio: 'short' }).ok).toBe(false);
    expect(parseReader({ ...good, price: '5' }).ok).toBe(false);
    expect(parseReader({ ...good, price: '900' }).ok).toBe(false);
    expect(parseReader({ ...good, minutes: '25' }).ok).toBe(false);
    expect(parseReader({ ...good, formats: [] }).ok).toBe(false);
  });
  it('makes safe slugs', () => {
    expect(slugFor('Zoë  O’Brien!', 'a1b2c3')).toBe('zoe-o-brien-a1b2c3');
    expect(slugFor('★★★', 'ff00aa')).toBe('reader-ff00aa');
  });
});

describe('bookings', () => {
  const ok = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const b = { slug: 'ada-moon-a1b2c3', name: 'Sam', email: 'SAM@Example.com', format: 'video', question: 'Will the move go well?', times: 'Evenings, London', birth: '' };
  it('accepts a good request', () => {
    const r = parseBooking(b, ok);
    expect(r.ok && r.value.email).toBe('sam@example.com');
  });
  it('asks for times unless the reading is written', () => {
    expect(parseBooking({ ...b, times: '' }, ok).ok).toBe(false);
    expect(parseBooking({ ...b, times: '', format: 'written' }, ok).ok).toBe(true);
  });
  it('turns away bad requests', () => {
    expect(parseBooking({ ...b, slug: '../x' }, ok).ok).toBe(false);
    expect(parseBooking({ ...b, email: 'nope' }, ok).ok).toBe(false);
    expect(parseBooking({ ...b, format: 'tea leaves' }, ok).ok).toBe(false);
    expect(parseBooking({ ...b, question: 'hi' }, ok).ok).toBe(false);
  });
});
