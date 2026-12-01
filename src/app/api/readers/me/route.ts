import type { NextRequest } from 'next/server';
import { allow } from '@/lib/server/auth';
import { dbConfigured } from '@/lib/server/db';
import { currentUser, fail, json, readBody, serverError } from '@/lib/server/http';
import { bookingsForReader, isAdmin, myReader, saveReader } from '@/lib/server/marketplace';
import { feePercent, parseReader } from '@/lib/services/readers';

/** The signed-in person's reader profile (or null) and their paid bookings. */
export async function GET(req: NextRequest) {
  if (!dbConfigured()) return fail('Reader sign up opens soon.', 503);
  try {
    const user = await currentUser(req);
    if (!user) return fail('Sign in first.', 401);
    const reader = await myReader(user.id);
    return json({ reader, bookings: reader ? await bookingsForReader(user.id) : [], admin: isAdmin(user.email), feePercent: feePercent(process.env.PLATFORM_FEE_PERCENT) });
  } catch (e) {
    return serverError(e);
  }
}

/** Applies to read, or edits the profile. */
export async function POST(req: NextRequest) {
  const r = await readBody(req);
  if (!r.ok) return r.res;
  try {
    const user = await currentUser(req);
    if (!user) return fail('Sign in first.', 401);
    if (!allow(`reader:${user.id}`, 20, 3600_000)) return fail('Too many changes. Try again in an hour.', 429);
    const p = parseReader(r.body);
    if (!p.ok) return fail(p.error, 400);
    return json(await saveReader(user.id, user.email, p.value));
  } catch (e) {
    return serverError(e);
  }
}
