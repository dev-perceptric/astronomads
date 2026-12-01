import type { NextRequest } from 'next/server';
import { allow, validEmail } from '@/lib/server/auth';
import { dbConfigured } from '@/lib/server/db';
import { siteUrl } from '@/lib/server/google';
import { clientIp, currentUser, fail, json, readBody, serverError } from '@/lib/server/http';
import { createBooking, loadBooking, readerBySlug, setBookingSession } from '@/lib/server/marketplace';
import { createCheckout, stripeConfigured } from '@/lib/server/stripe';
import { FORMATS, KINDS, feePercent, parseBooking, platformFee } from '@/lib/services/readers';

/** ?b=... one booking by its secret token, checked with Stripe while still pending. No token: whether booking is open. */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('b');
  if (!token) return json({ enabled: stripeConfigured() && dbConfigured() });
  if (!dbConfigured()) return fail('Bookings are not set up on this server yet.', 503);
  try {
    const booking = await loadBooking(token);
    if (!booking) return fail('This booking link isn’t valid.', 404);
    return json({ booking });
  } catch (e) {
    return serverError(e);
  }
}

/** Books a reading: saves the request and opens Stripe Checkout at the reader's price. */
export async function POST(req: NextRequest) {
  const r = await readBody(req);
  if (!r.ok) return r.res;
  if (!stripeConfigured()) return fail('Bookings open soon.', 503);
  if (!allow(`booking:${clientIp(req)}`, 20, 3600_000)) return fail('Too many tries. Try again in an hour.', 429);
  const user = await currentUser(req).catch(() => null);
  const p = parseBooking({ ...r.body, email: user?.email ?? r.body.email }, validEmail);
  if (!p.ok) return fail(p.error, 400);
  try {
    const reader = await readerBySlug(p.value.slug);
    if (!reader) return fail('This reader isn’t taking bookings.', 404);
    if (!reader.formats.includes(p.value.format)) return fail(`${reader.name} doesn’t offer that kind of session.`, 400);
    if (user && user.id === reader.userId) return fail('You can’t book yourself.', 400);
    const fee = platformFee(reader.price, feePercent(process.env.PLATFORM_FEE_PERCENT));
    const token = await createBooking(reader, p.value, user?.id ?? null, fee);
    const base = siteUrl();
    const session = await createCheckout({
      token,
      name: `${reader.minutes} minute ${FORMATS[p.value.format].toLowerCase()} with ${reader.name}`,
      description: `${KINDS[reader.kind].title} reading on Astronomads`,
      amount: reader.price,
      currency: 'usd',
      email: p.value.email,
      successUrl: `${base}/services/booking?b=${token}`,
      cancelUrl: `${base}/services/reader?r=${reader.slug}`,
      payTo: { account: reader.stripeAccount, fee },
    });
    await setBookingSession(token, session.id);
    return json({ url: session.url });
  } catch (e) {
    return serverError(e);
  }
}
