import type { NextRequest } from 'next/server';
import { dbConfigured } from '@/lib/server/db';
import { currentUser, fail, json, readBody, serverError } from '@/lib/server/http';
import { allReaders, isAdmin, setReaderStatus, type ReaderStatus } from '@/lib/server/marketplace';

const STATUSES: ReaderStatus[] = ['pending', 'approved', 'paused', 'rejected'];

/** Every reader with their status, for admins listed in ADMIN_EMAILS. */
export async function GET(req: NextRequest) {
  if (!dbConfigured()) return fail('The database is not set up yet.', 503);
  try {
    const user = await currentUser(req);
    if (!user || !isAdmin(user.email)) return fail('Admins only.', 403);
    return json({ readers: await allReaders() });
  } catch (e) {
    return serverError(e);
  }
}

/** Approves, pauses or rejects a reader. */
export async function POST(req: NextRequest) {
  const r = await readBody(req);
  if (!r.ok) return r.res;
  try {
    const user = await currentUser(req);
    if (!user || !isAdmin(user.email)) return fail('Admins only.', 403);
    const id = Number(r.body.id);
    const status = r.body.status as ReaderStatus;
    if (!Number.isInteger(id) || !STATUSES.includes(status)) return fail('Choose a reader and a status.', 400);
    if (!(await setReaderStatus(id, status))) return fail('No such reader.', 404);
    return json({ ok: true });
  } catch (e) {
    return serverError(e);
  }
}
