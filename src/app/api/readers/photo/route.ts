import type { NextRequest } from 'next/server';
import { allow } from '@/lib/server/auth';
import { dbConfigured } from '@/lib/server/db';
import { currentUser, fail, json, readBody, serverError } from '@/lib/server/http';
import { myPhoto, readerPhoto, setMyPhoto } from '@/lib/server/marketplace';
import { MAX_PHOTO, parsePhoto } from '@/lib/services/readers';

/** ?r=<slug>: a live reader's portrait. ?mine=1: the signed-in reader's own, for the preview. */
export async function GET(req: NextRequest) {
  if (!dbConfigured()) return new Response(null, { status: 404 });
  try {
    const p = req.nextUrl.searchParams;
    let data: string | null = null;
    let cache = 'public, max-age=3600';
    if (p.get('mine')) {
      const user = await currentUser(req);
      if (!user) return new Response(null, { status: 401 });
      data = await myPhoto(user.id);
      cache = 'no-store';
    } else data = await readerPhoto(p.get('r') ?? '');
    const m = data?.match(/^data:(image\/(?:webp|jpeg|png));base64,(.+)$/);
    if (!m) return new Response(null, { status: 404 });
    return new Response(Buffer.from(m[2], 'base64'), { headers: { 'Content-Type': m[1], 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff' } });
  } catch (e) {
    return serverError(e);
  }
}

/** Sets or removes the signed-in reader's portrait: { photo: data address | null }. */
export async function POST(req: NextRequest) {
  const r = await readBody(req, { max: MAX_PHOTO + 200 });
  if (!r.ok) return r.res;
  try {
    const user = await currentUser(req);
    if (!user) return fail('Sign in first.', 401);
    if (!allow(`photo:${user.id}`, 20, 3600_000)) return fail('Too many changes. Try again in an hour.', 429);
    const p = parsePhoto(r.body.photo);
    if (!p.ok) return fail(p.error, 400);
    if (!(await setMyPhoto(user.id, p.value))) return fail('Save your profile first, then add a photo.', 400);
    return json({ ok: true });
  } catch (e) {
    return serverError(e);
  }
}
