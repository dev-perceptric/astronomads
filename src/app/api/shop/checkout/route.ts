import type { NextRequest } from 'next/server';
import { allow, normalizeEmail, validEmail } from '@/lib/server/auth';
import { dbConfigured } from '@/lib/server/db';
import { siteUrl } from '@/lib/server/google';
import { clientIp, currentUser, fail, json, readBody, serverError } from '@/lib/server/http';
import { createShopOrder, setShopSession, shopOpen } from '@/lib/server/shop';
import { createCartCheckout, stripeConfigured } from '@/lib/server/stripe';
import { cleanCart } from '@/lib/shop/catalog';

/** Whether the cart can check out (Stripe and the database are set up, and something is in stock). */
export function GET() {
  return json({ enabled: stripeConfigured() && dbConfigured() && shopOpen() });
}

/** Checks the cart against the catalog, saves the order and opens Stripe Checkout with a shipping address. */
export async function POST(req: NextRequest) {
  const r = await readBody(req);
  if (!r.ok) return r.res;
  if (!stripeConfigured()) return fail('The shop opens soon.', 503);
  if (!allow(`shop:${clientIp(req)}`, 20, 3600_000)) return fail('Too many tries. Try again in an hour.', 429);
  const lines = cleanCart(r.body.items);
  if (!lines.length) return fail('Your cart is empty.', 400);
  try {
    const user = await currentUser(req);
    const given = normalizeEmail(r.body.email);
    const email = user?.email ?? (given && validEmail(given) ? given : null);
    const token = await createShopOrder(lines, email, user?.id ?? null);
    const base = siteUrl();
    const session = await createCartCheckout({
      token,
      lines: lines.map((l) => ({ name: l.deck.name, description: l.deck.tagline, amount: l.deck.amount, qty: l.qty })),
      currency: 'usd',
      email,
      ship: true,
      successUrl: `${base}/shop/order?o=${token}`,
      cancelUrl: `${base}/cart`,
    });
    await setShopSession(token, session.id);
    return json({ url: session.url });
  } catch (e) {
    return serverError(e);
  }
}
