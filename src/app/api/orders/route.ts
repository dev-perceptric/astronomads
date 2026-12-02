import type { NextRequest } from 'next/server';
import { dbConfigured } from '@/lib/server/db';
import { currentUser, fail, json, serverError } from '@/lib/server/http';
import { loadOrder, ordersFor } from '@/lib/server/orders';
import { jobFor, startJob } from '@/lib/server/reportJobs';

/**
 * ?token=...  one order, checked with Stripe if still pending (the token is the secret link), with its
 *             written reading once it is ready.
 * ?mine=1     the signed-in person's paid reports.
 */
export async function GET(req: NextRequest) {
  if (!dbConfigured()) return fail('Reports are not set up on this server yet.', 503);
  const p = req.nextUrl.searchParams;
  try {
    if (p.get('mine')) {
      const user = await currentUser(req);
      if (!user) return fail('Sign in first.', 401);
      return json({ orders: await ordersFor(user.id, user.email) });
    }
    const loaded = await loadOrder(p.get('token') ?? '');
    if (!loaded) return fail('This report link isn’t valid.', 404);
    const { order, justPaid } = loaded;
    // The first time a payment is seen, the writing starts and the buyer gets one email.
    if (justPaid) await startJob(order);
    let job = order.status === 'paid' ? await jobFor(order.token) : null;
    // A paid order from the last week with no job yet (the first attempt failed): open it now.
    if (order.status === 'paid' && !job && order.paidAt && Date.now() - new Date(`${order.paidAt.replace(' ', 'T')}Z`).getTime() < 7 * 86400_000) {
      await startJob(order);
      job = await jobFor(order.token);
    }
    return json({ order, job });
  } catch (e) {
    return serverError(e);
  }
}
