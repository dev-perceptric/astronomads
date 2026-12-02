import { randomBytes } from 'node:crypto';
import { cityById, type City } from '@/lib/cities';
import { PRODUCTS, type ProductKey } from '@/lib/reports/products';
import { query } from './db';
import { getSession } from './stripe';

export type OrderPerson = { name: string; date: string; time: string | null; cityId: number };
/** Options chosen at checkout, such as the month of a Monthly Forecast (YYYY-MM). */
export type OrderParams = { month?: string };
export type Order = {
  token: string;
  product: ProductKey;
  people: (Omit<OrderPerson, 'cityId'> & { city: City })[];
  email: string | null;
  status: 'pending' | 'paid';
  params: OrderParams;
  createdAt: string;
  paidAt: string | null;
};
type Row = { token: string; product: ProductKey; people: string; email: string | null; status: 'pending' | 'paid'; stripe_session: string | null; params: string | null; created_at: string; paid_at: string | null };

const COLS = 'token, product, people, email, status, stripe_session, params, created_at, paid_at';
export const newToken = () => randomBytes(24).toString('base64url');

export async function createOrder(o: { product: ProductKey; people: OrderPerson[]; email: string | null; userId: number | null; params?: OrderParams }): Promise<string> {
  const token = newToken();
  const p = PRODUCTS[o.product];
  await query('INSERT INTO orders (token, product, people, email, user_id, amount, currency, params) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [token, o.product, JSON.stringify(o.people), o.email, o.userId, p.amount, p.currency, o.params && Object.keys(o.params).length ? JSON.stringify(o.params) : null]);
  return token;
}

export const setSession = (token: string, session: string) => query('UPDATE orders SET stripe_session = ? WHERE token = ?', [session, token]);

const toOrder = (r: Row): Order => ({
  token: r.token,
  product: r.product,
  people: (JSON.parse(r.people) as OrderPerson[]).map(({ cityId, ...rest }) => ({ ...rest, city: cityById(cityId)! })),
  email: r.email,
  status: r.status,
  params: r.params ? (JSON.parse(r.params) as OrderParams) : {},
  createdAt: r.created_at,
  paidAt: r.paid_at,
});

/**
 * Loads an order by its secret token. A pending order is checked with Stripe once more, so the buyer sees
 * the order as soon as they return. Says whether it just became paid, so the caller can send the email once.
 */
export async function loadOrder(token: string): Promise<{ order: Order; justPaid: boolean } | null> {
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return null;
  const rows = await query<Row[]>(`SELECT ${COLS} FROM orders WHERE token = ?`, [token]);
  const row = rows[0];
  if (!row) return null;
  let justPaid = false;
  if (row.status !== 'paid' && row.stripe_session) {
    const s = await getSession(row.stripe_session);
    if (s.payment_status === 'paid' && s.client_reference_id === token) {
      const email = row.email ?? s.customer_details?.email ?? null;
      const res = await query<{ affectedRows: number }>("UPDATE orders SET status = 'paid', paid_at = UTC_TIMESTAMP(), email = ? WHERE token = ? AND status <> 'paid'", [email, token]);
      justPaid = res.affectedRows > 0;
      row.status = 'paid';
      row.email = email;
      if (justPaid) row.paid_at = new Date().toISOString().slice(0, 19).replace('T', ' ');
    }
  }
  return { order: toOrder(row), justPaid };
}

/** Orders waiting on Stripe from the last two days, for the report worker to check. */
export async function pendingTokens(): Promise<string[]> {
  const rows = await query<{ token: string }[]>("SELECT token FROM orders WHERE status = 'pending' AND stripe_session IS NOT NULL AND created_at > UTC_TIMESTAMP() - INTERVAL 2 DAY ORDER BY id LIMIT 100");
  return rows.map((r) => r.token);
}

/** Paid reports for a signed-in person: theirs by account, and any bought with their email. */
export async function ordersFor(userId: number, email: string): Promise<Order[]> {
  const rows = await query<Row[]>(`SELECT ${COLS} FROM orders WHERE status = 'paid' AND (user_id = ? OR email = ?) ORDER BY id DESC LIMIT 200`, [userId, email]);
  return rows.map(toOrder);
}

/** The day a report is written from: the day before a chosen forecast month, else the day of payment. */
export function reportFrom(o: Pick<Order, 'params' | 'paidAt' | 'createdAt'>): Date {
  if (o.params.month && /^\d{4}-\d{2}$/.test(o.params.month)) {
    const [y, m] = o.params.month.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, 0, 12));
  }
  return new Date(`${(o.paidAt ?? o.createdAt).replace(' ', 'T')}Z`);
}
