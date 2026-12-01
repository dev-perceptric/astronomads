/**
 * The physical goods in the shop: tarot decks. Prices in US cents. Shared by the pages, the cart and the server.
 * Add a deck by adding an entry here with its photo in `public/shop/`. The server only charges prices from this list.
 */
export type Deck = {
  /** Lowercase letters, digits and dashes. Used in the cart and the address. */
  id: string;
  name: string;
  /** One line for cards and the header menu. */
  tagline: string;
  /** A few short paragraphs for the product page. */
  about: string[];
  /** What comes in the box, one item per line. */
  inside: string[];
  amount: number;
  currency: 'usd';
  /** Photo path under `public/`, such as `/shop/moon-deck.jpg`. */
  image: string | null;
  inStock: boolean;
};

export const DECKS: Deck[] = [];

export const deckById = (id: unknown): Deck | undefined => (typeof id === 'string' ? DECKS.find((d) => d.id === id) : undefined);
export const money = (cents: number) => `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;

/** Largest number of one deck in one order. */
export const MAX_QTY = 10;

export type CartLine = { id: string; qty: number };

/**
 * Cleans a cart against the catalog: drops unknown or sold out decks, merges repeats and caps each count.
 * The server runs this on every checkout, so a changed price in the browser never reaches Stripe.
 */
export function cleanCart(raw: unknown, catalog: Deck[] = DECKS): { deck: Deck; qty: number }[] {
  if (!Array.isArray(raw)) return [];
  const out = new Map<string, { deck: Deck; qty: number }>();
  for (const x of raw.slice(0, 50)) {
    const id = (x as CartLine | null)?.id;
    const qty = Math.floor(Number((x as CartLine | null)?.qty));
    const deck = catalog.find((d) => d.id === id);
    if (!deck || !deck.inStock || !Number.isFinite(qty) || qty < 1) continue;
    const had = out.get(deck.id)?.qty ?? 0;
    out.set(deck.id, { deck, qty: Math.min(MAX_QTY, had + qty) });
  }
  return [...out.values()];
}

export const cartTotal = (lines: { deck: Deck; qty: number }[]) => lines.reduce((sum, l) => sum + l.deck.amount * l.qty, 0);
