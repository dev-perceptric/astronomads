import { DECKS, type Deck } from '@/lib/shop/catalog';
import { query } from './db';
import { siteUrl } from './google';
import { supportInbox, trySend } from './mail';
import { newToken } from './orders';
import { getSession, type Session } from './stripe';

type Row = { token: string; items: string; email: string | null; amount: number; status: 'pending' | 'paid'; stripe_session: string | null; created_at: string };
export type ShopOrder = { token: string; items: { id: string; name: string; qty: number; amount: number }[]; amount: number; status: 'pending' | 'paid'; email: string | null; createdAt: string };

export async function createShopOrder(lines: { deck: Deck; qty: number }[], email: string | null, userId: number | null): Promise<string> {
  const token = newToken();
  const items = lines.map((l) => ({ id: l.deck.id, name: l.deck.name, qty: l.qty, amount: l.deck.amount }));
  const amount = items.reduce((s, i) => s + i.amount * i.qty, 0);
  await query('INSERT INTO shop_orders (token, items, email, user_id, amount, currency) VALUES (?, ?, ?, ?, ?, ?)', [token, JSON.stringify(items), email, userId, amount, 'usd']);
  return token;
}

export const setShopSession = (token: string, session: string) => query('UPDATE shop_orders SET stripe_session = ? WHERE token = ?', [session, token]);

const address = (s: Session) => {
  const d = s.collected_information?.shipping_details ?? s.customer_details;
  const a = d?.address;
  if (!a) return '';
  return [d?.name, a.line1, a.line2, [a.postal_code, a.city].filter(Boolean).join(' '), a.state, a.country].filter(Boolean).join('\n');
};

/** Loads an order by its secret token, confirming payment with Stripe once and sending the receipt and the packing note. */
export async function loadShopOrder(token: string): Promise<ShopOrder | null> {
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return null;
  const rows = await query<Row[]>('SELECT token, items, email, amount, status, stripe_session, created_at FROM shop_orders WHERE token = ?', [token]);
  const row = rows[0];
  if (!row) return null;
  const items = JSON.parse(row.items) as ShopOrder['items'];
  if (row.status !== 'paid' && row.stripe_session) {
    const s = await getSession(row.stripe_session);
    if (s.payment_status === 'paid' && s.client_reference_id === token) {
      const email = row.email ?? s.customer_details?.email ?? null;
      const ship = address(s);
      const res = await query<{ affectedRows: number }>("UPDATE shop_orders SET status = 'paid', paid_at = UTC_TIMESTAMP(), email = ?, shipping = ? WHERE token = ? AND status <> 'paid'", [email, ship, token]);
      row.status = 'paid';
      row.email = email;
      if (res.affectedRows > 0) {
        const list = items.map((i) => `${i.qty} × ${i.name}`).join('\n');
        if (email)
          await trySend({
            to: email,
            subject: 'Your Astronomads order',
            text: `Thank you for your order.\n\n${list}\n\nShipping to:\n${ship}\n\nWe email you again when it ships. Your order: ${siteUrl()}/shop/order?o=${token}`,
          });
        await trySend({ to: supportInbox(), subject: `Order to pack: ${items.length} line${items.length === 1 ? '' : 's'}`, text: `${list}\n\nShip to:\n${ship}\n\nEmail: ${email ?? 'none'}\nOrder: ${token}` });
      }
    }
  }
  return { token: row.token, items, amount: row.amount, status: row.status, email: row.email, createdAt: row.created_at };
}

/** True when the shop has anything to sell. */
export const shopOpen = () => DECKS.some((d) => d.inStock);
