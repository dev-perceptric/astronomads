import type { NextRequest } from 'next/server';
import { dbConfigured } from '@/lib/server/db';
import { fail, json, serverError } from '@/lib/server/http';
import { listReaders, readerBySlug } from '@/lib/server/marketplace';

/**
 * ?kind=tarot|astrology   approved readers of one kind (no kind: all of them).
 * ?r=<slug>               one approved reader.
 * Without a database the list is empty, so the pages still show.
 */
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  if (!dbConfigured()) return p.get('r') ? fail('This reader isn’t taking bookings.', 404) : json({ readers: [], enabled: false });
  try {
    const slug = p.get('r');
    if (slug) {
      const reader = await readerBySlug(slug);
      if (!reader) return fail('This reader isn’t taking bookings.', 404);
      const { id: _id, userId: _u, ...pub } = reader;
      return json({ reader: pub });
    }
    const kind = p.get('kind');
    return json({ readers: await listReaders(kind === 'tarot' || kind === 'astrology' ? kind : undefined), enabled: true });
  } catch (e) {
    return serverError(e);
  }
}
