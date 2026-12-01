import type { NextRequest } from 'next/server';
import { dbConfigured } from '@/lib/server/db';
import { fail, json, serverError } from '@/lib/server/http';
import { loadShopOrder } from '@/lib/server/shop';

/** ?o=... one shop order by its secret token, checked with Stripe while still pending. */
export async function GET(req: NextRequest) {
  if (!dbConfigured()) return fail('The shop is not set up on this server yet.', 503);
  try {
    const order = await loadShopOrder(req.nextUrl.searchParams.get('o') ?? '');
    if (!order) return fail('This order link isn’t valid.', 404);
    return json({ order });
  } catch (e) {
    return serverError(e);
  }
}
