import type { NextRequest } from 'next/server';
import { allow, normalizeEmail, validEmail } from '@/lib/server/auth';
import { clientIp, fail, json, readBody } from '@/lib/server/http';
import { mailConfigured, supportInbox, trySend } from '@/lib/server/mail';

const TOPICS = ['Order or shipping', 'Report', 'Booking with a reader', 'Becoming a reader', 'Account', 'Something else'];

/** Sends a support message to the support inbox, with the sender as the reply address. */
export async function POST(req: NextRequest) {
  const r = await readBody(req, { needsDb: false });
  if (!r.ok) return r.res;
  if (!mailConfigured() || !supportInbox()) return fail('Our contact form is offline. Email us instead.', 503);
  if (!allow(`support:${clientIp(req)}`, 5, 3600_000)) return fail('Too many messages. Try again in an hour.', 429);
  const email = normalizeEmail(r.body.email);
  if (!validEmail(email)) return fail('Add an email we can reply to.', 400);
  const name = typeof r.body.name === 'string' ? r.body.name.trim().slice(0, 80) : '';
  const topic = TOPICS.includes(r.body.topic as string) ? (r.body.topic as string) : 'Something else';
  const message = typeof r.body.message === 'string' ? r.body.message.trim().slice(0, 4000) : '';
  if (message.length < 10) return fail('Tell us a little more.', 400);
  const sent = await trySend({ to: supportInbox(), subject: `Support: ${topic}${name ? ` from ${name}` : ''}`, text: `${message}\n\nFrom: ${name || 'no name'} <${email}>`, replyTo: email });
  return sent ? json({ ok: true }) : fail('Your message didn’t send. Try again in a moment.', 502);
}
