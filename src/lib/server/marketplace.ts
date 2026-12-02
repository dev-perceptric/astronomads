import { randomBytes } from 'node:crypto';
import { FORMATS, KINDS, slugFor, type BookingInput, type Reader, type ReaderInput, type ReaderKind, type SessionFormat } from '@/lib/services/readers';
import { query } from './db';
import { siteUrl } from './google';
import { supportInbox, trySend } from './mail';
import { newToken } from './orders';
import { getSession } from './stripe';

export type ReaderStatus = 'pending' | 'approved' | 'paused' | 'rejected';

type ReaderRow = {
  id: number;
  user_id: number;
  slug: string;
  kind: ReaderKind;
  name: string;
  headline: string;
  bio: string;
  specialties: string;
  languages: string;
  formats: string;
  years: number;
  price: number;
  minutes: number;
  status: ReaderStatus;
  created_at: string;
  stripe_account: string | null;
  payouts_ready: number;
  sign: number | null;
  has_photo: number;
};

/** Readers who joined before this date carry the Founding reader badge. */
const FOUNDING_UNTIL = '2027-07-01';

const COLS = 'id, user_id, slug, kind, name, headline, bio, specialties, languages, formats, years, price, minutes, status, created_at, stripe_account, payouts_ready, sign, photo IS NOT NULL AS has_photo';

const toReader = (r: ReaderRow): Reader => ({
  slug: r.slug,
  kind: r.kind,
  name: r.name,
  headline: r.headline,
  bio: r.bio,
  specialties: JSON.parse(r.specialties) as string[],
  languages: JSON.parse(r.languages) as string[],
  formats: r.formats.split(',').filter((f): f is SessionFormat => f in FORMATS),
  years: r.years,
  price: r.price,
  minutes: r.minutes,
  sign: r.sign ?? null,
  photo: Boolean(r.has_photo),
  founding: r.created_at < FOUNDING_UNTIL,
});

/** A live reader's portrait, as a data address. */
export async function readerPhoto(slug: string): Promise<string | null> {
  if (!/^[a-z0-9-]{3,64}$/.test(slug)) return null;
  const rows = await query<{ photo: string | null }[]>("SELECT photo FROM readers WHERE slug = ? AND status = 'approved'", [slug]);
  return rows[0]?.photo ?? null;
}

/** The signed-in reader's own portrait (any status), for their profile preview. */
export async function myPhoto(userId: number): Promise<string | null> {
  const rows = await query<{ photo: string | null }[]>('SELECT photo FROM readers WHERE user_id = ?', [userId]);
  return rows[0]?.photo ?? null;
}

/** Saves or removes the reader's portrait. False when they have no profile yet. */
export async function setMyPhoto(userId: number, photo: string | null): Promise<boolean> {
  const res = await query<{ affectedRows: number }>('UPDATE readers SET photo = ? WHERE user_id = ?', [photo, userId]);
  return res.affectedRows > 0;
}

/** Admins are listed by email in ADMIN_EMAILS (comma separated). */
export const isAdmin = (email: string | undefined | null) =>
  Boolean(email) &&
  (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
    .includes(email!.toLowerCase());

/** Approved readers who can be paid, newest last so early readers stay at the top. */
export async function listReaders(kind?: ReaderKind): Promise<Reader[]> {
  const rows = kind
    ? await query<ReaderRow[]>(`SELECT ${COLS} FROM readers WHERE status = 'approved' AND payouts_ready = 1 AND kind = ? ORDER BY id LIMIT 500`, [kind])
    : await query<ReaderRow[]>(`SELECT ${COLS} FROM readers WHERE status = 'approved' AND payouts_ready = 1 ORDER BY id LIMIT 500`);
  return rows.map(toReader);
}

/** An approved reader who can be paid; anyone else reads as missing. */
export async function readerBySlug(slug: string): Promise<(Reader & { id: number; userId: number; stripeAccount: string }) | null> {
  if (!/^[a-z0-9-]{3,64}$/.test(slug)) return null;
  const rows = await query<ReaderRow[]>(`SELECT ${COLS} FROM readers WHERE slug = ? AND status = 'approved' AND payouts_ready = 1 AND stripe_account IS NOT NULL`, [slug]);
  return rows[0] ? { ...toReader(rows[0]), id: rows[0].id, userId: rows[0].user_id, stripeAccount: rows[0].stripe_account! } : null;
}

/** The signed-in person's own reader profile, in any status. */
export async function myReader(userId: number): Promise<(Reader & { status: ReaderStatus; payouts: 'none' | 'started' | 'ready' }) | null> {
  const rows = await query<ReaderRow[]>(`SELECT ${COLS} FROM readers WHERE user_id = ?`, [userId]);
  const r = rows[0];
  return r ? { ...toReader(r), status: r.status, payouts: r.payouts_ready ? 'ready' : r.stripe_account ? 'started' : 'none' } : null;
}

/** The reader's Stripe connected account, if they started payouts. */
export async function payoutAccount(userId: number): Promise<{ account: string | null; name: string; ready: boolean } | null> {
  const rows = await query<{ stripe_account: string | null; name: string; payouts_ready: number }[]>('SELECT stripe_account, name, payouts_ready FROM readers WHERE user_id = ?', [userId]);
  return rows[0] ? { account: rows[0].stripe_account, name: rows[0].name, ready: Boolean(rows[0].payouts_ready) } : null;
}

export const savePayoutAccount = (userId: number, account: string) => query('UPDATE readers SET stripe_account = ? WHERE user_id = ? AND stripe_account IS NULL', [account, userId]);
export const setPayoutsReady = (userId: number, ready: boolean) => query('UPDATE readers SET payouts_ready = ? WHERE user_id = ?', [ready ? 1 : 0, userId]);

/**
 * Saves an application, or updates the person's profile. A new application waits for approval;
 * an approved reader's edits go live at once, and an admin can pause them at any time.
 */
export async function saveReader(userId: number, email: string, r: ReaderInput): Promise<{ created: boolean; slug: string }> {
  const values = [r.kind, r.name, r.headline, r.bio, JSON.stringify(r.specialties), JSON.stringify(r.languages), r.formats.join(','), r.years, r.price, r.minutes, r.sign];
  const had = await query<{ slug: string }[]>('SELECT slug FROM readers WHERE user_id = ?', [userId]);
  if (had[0]) {
    await query('UPDATE readers SET kind = ?, name = ?, headline = ?, bio = ?, specialties = ?, languages = ?, formats = ?, years = ?, price = ?, minutes = ?, sign = ? WHERE user_id = ?', [...values, userId]);
    return { created: false, slug: had[0].slug };
  }
  const slug = slugFor(r.name, randomBytes(3).toString('hex'));
  await query('INSERT INTO readers (kind, name, headline, bio, specialties, languages, formats, years, price, minutes, sign, user_id, slug) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [...values, userId, slug]);
  await trySend({
    to: supportInbox(),
    subject: `New ${KINDS[r.kind].title.toLowerCase()} application: ${r.name}`,
    text: `${r.name} (${email}) applied to read on Astronomads.\n\n${r.headline}\n\n${r.bio}\n\nReview it at ${siteUrl()}/services/admin`,
    replyTo: email,
  });
  return { created: true, slug };
}

export type AdminReader = Reader & { id: number; email: string; status: ReaderStatus; createdAt: string; payoutsReady: boolean };

export async function allReaders(): Promise<AdminReader[]> {
  const rows = await query<(ReaderRow & { email: string })[]>(
    `SELECT r.id, r.user_id, r.slug, r.kind, r.name, r.headline, r.bio, r.specialties, r.languages, r.formats, r.years, r.price, r.minutes, r.status, r.created_at, r.stripe_account, r.payouts_ready, r.sign, r.photo IS NOT NULL AS has_photo, u.email
     FROM readers r JOIN users u ON u.id = r.user_id ORDER BY FIELD(r.status, 'pending', 'approved', 'paused', 'rejected'), r.id DESC LIMIT 1000`,
  );
  return rows.map((r) => ({ ...toReader(r), id: r.id, email: r.email, status: r.status, createdAt: r.created_at, payoutsReady: Boolean(r.payouts_ready) }));
}

/** Sets a reader's status and tells them by email when they are approved. */
export async function setReaderStatus(id: number, status: ReaderStatus): Promise<boolean> {
  const rows = await query<(ReaderRow & { email: string })[]>(`SELECT r.status, r.slug, r.name, r.payouts_ready, u.email FROM readers r JOIN users u ON u.id = r.user_id WHERE r.id = ?`, [id]);
  const row = rows[0];
  if (!row) return false;
  await query('UPDATE readers SET status = ? WHERE id = ?', [status, id]);
  if (status === 'approved' && row.status !== 'approved') {
    await trySend({
      to: row.email,
      subject: row.payouts_ready ? 'You are live on Astronomads' : 'You are approved on Astronomads',
      text: row.payouts_ready
        ? `Welcome, ${row.name}. Your reader profile is live:\n${siteUrl()}/services/reader?r=${row.slug}\n\nWhen a client books and pays, we email you their question and the times that suit them. Reply to them from your own email to set the time. Your share of each booking goes to your Stripe account.`
        : `Welcome, ${row.name}. You are approved to read on Astronomads.\n\nOne step left: set up payouts so we can pay you for each booking. It takes a few minutes with Stripe:\n${siteUrl()}/services/join\n\nYour profile goes live as soon as payouts are ready.`,
    });
  }
  return true;
}

/* Bookings */

export type Booking = {
  token: string;
  reader: { slug: string; name: string; kind: ReaderKind; minutes: number };
  name: string;
  format: SessionFormat;
  question: string;
  times: string;
  amount: number;
  status: 'pending' | 'paid';
  createdAt: string;
};

type BookingRow = {
  token: string;
  reader_id: number;
  name: string;
  email: string;
  format: SessionFormat;
  question: string;
  times: string;
  birth: string;
  amount: number;
  stripe_session: string | null;
  status: 'pending' | 'paid';
  created_at: string;
  r_slug: string;
  r_name: string;
  r_kind: ReaderKind;
  r_minutes: number;
  r_email: string;
};

export async function createBooking(reader: { id: number; price: number }, b: BookingInput, userId: number | null, fee: number): Promise<string> {
  const token = newToken();
  await query('INSERT INTO bookings (token, reader_id, user_id, name, email, format, question, times, birth, amount, currency, fee) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [
    token,
    reader.id,
    userId,
    b.name,
    b.email,
    b.format,
    b.question,
    b.times,
    b.birth,
    reader.price,
    'usd',
    fee,
  ]);
  return token;
}

export const setBookingSession = (token: string, session: string) => query('UPDATE bookings SET stripe_session = ? WHERE token = ?', [session, token]);

/**
 * Loads a booking by its secret token. A pending booking is checked with Stripe once more; the moment it
 * turns paid, the client and the reader each get one email.
 */
export async function loadBooking(token: string): Promise<Booking | null> {
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return null;
  const rows = await query<BookingRow[]>(
    `SELECT b.token, b.reader_id, b.name, b.email, b.format, b.question, b.times, b.birth, b.amount, b.stripe_session, b.status, b.created_at,
            r.slug AS r_slug, r.name AS r_name, r.kind AS r_kind, r.minutes AS r_minutes, u.email AS r_email
     FROM bookings b JOIN readers r ON r.id = b.reader_id JOIN users u ON u.id = r.user_id WHERE b.token = ?`,
    [token],
  );
  const row = rows[0];
  if (!row) return null;
  if (row.status !== 'paid' && row.stripe_session) {
    const s = await getSession(row.stripe_session);
    if (s.payment_status === 'paid' && s.client_reference_id === token) {
      const res = await query<{ affectedRows: number }>("UPDATE bookings SET status = 'paid', paid_at = UTC_TIMESTAMP() WHERE token = ? AND status <> 'paid'", [token]);
      row.status = 'paid';
      if (res.affectedRows > 0) await sendBookingEmails(row);
    }
  }
  return {
    token: row.token,
    reader: { slug: row.r_slug, name: row.r_name, kind: row.r_kind, minutes: row.r_minutes },
    name: row.name,
    format: row.format,
    question: row.question,
    times: row.times,
    amount: row.amount,
    status: row.status,
    createdAt: row.created_at,
  };
}

async function sendBookingEmails(b: BookingRow) {
  const how = FORMATS[b.format] ?? b.format;
  const link = `${siteUrl()}/services/booking?b=${b.token}`;
  await trySend({
    to: b.email,
    subject: `Your reading with ${b.r_name} is booked`,
    text: `Thank you, ${b.name}. Your ${b.r_minutes} minute ${how.toLowerCase()} with ${b.r_name} is paid and booked.\n\n${b.r_name} will email you within two days to set the time${b.format === 'written' ? ' and send your reading' : ''}.\n\nYour booking: ${link}\nQuestions? Reply to this email or write to us at ${siteUrl()}/support`,
    replyTo: b.r_email,
  });
  await trySend({
    to: b.r_email,
    subject: `New booking: ${how} with ${b.name}`,
    text: `${b.name} booked a ${b.r_minutes} minute ${how.toLowerCase()} with you and paid.\n\nTheir question:\n${b.question}\n\nTimes that suit them: ${b.times || 'any (written reading)'}\nBirth details: ${b.birth || 'none given'}\nTheir email: ${b.email}\n\nReply to this email to reach them and set the time.`,
    replyTo: b.email,
  });
}

/** Bookings for a reader's own page: paid ones, newest first. */
export async function bookingsForReader(userId: number): Promise<{ name: string; email: string; format: SessionFormat; question: string; times: string; birth: string; createdAt: string }[]> {
  const rows = await query<BookingRow[]>(
    `SELECT b.name, b.email, b.format, b.question, b.times, b.birth, b.created_at FROM bookings b JOIN readers r ON r.id = b.reader_id
     WHERE r.user_id = ? AND b.status = 'paid' ORDER BY b.id DESC LIMIT 200`,
    [userId],
  );
  return rows.map((r) => ({ name: r.name, email: r.email, format: r.format, question: r.question, times: r.times, birth: r.birth, createdAt: r.created_at }));
}
