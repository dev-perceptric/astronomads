import { CATALOG, salePrice, type ReportKey } from './catalog';

/**
 * The reports on sale, from the catalog. Checkout charges `amount` (the sale price when a sale is on).
 * The Personal Horoscope is a weekly subscription and is sold separately once subscriptions open.
 */
export type ProductKey = Exclude<ReportKey, 'horoscope'>;

export type Product = { key: ProductKey; name: string; tagline: string; amount: number; currency: 'usd'; people: 1 | 2 };

export const PRODUCTS = Object.fromEntries(
  CATALOG.filter((c) => c.key !== 'horoscope' && c.live).map((c) => [c.key, { key: c.key, name: c.name, tagline: c.tagline, amount: salePrice(c), currency: 'usd', people: c.people }]),
) as Record<ProductKey, Product>;

export const price = (p: Product) => `$${(p.amount / 100).toFixed(0)}`;
export const isProduct = (k: unknown): k is ProductKey => typeof k === 'string' && k in PRODUCTS;

/** Hours from payment to the written report in the inbox. */
export const DELIVERY_HOURS = 48;

/** Where to order a report: the two original reports keep their own pages. */
export const reportHref = (k: string) => (k === 'portrait' || k === 'synastry' ? `/reports/${k}` : `/reports/order?r=${k}`);
