/**
 * The reader marketplace: tarot readers and astrologers who sign up, are approved, and take paid bookings.
 * Shared by the pages and the server. Prices in US cents.
 */
export type ReaderKind = 'tarot' | 'astrology';
export type SessionFormat = 'video' | 'phone' | 'chat' | 'written';

export const KINDS: Record<ReaderKind, { key: ReaderKind; title: string; plural: string; href: string; line: string }> = {
  tarot: { key: 'tarot', title: 'Tarot reader', plural: 'Tarot readers', href: '/services/tarot', line: 'A spread laid for your question, read live or written up for you.' },
  astrology: { key: 'astrology', title: 'Astrologer', plural: 'Astrologers', href: '/services/astrology', line: 'Your birth chart, your year ahead or two charts together, read by a person.' },
};

export const FORMATS: Record<SessionFormat, string> = {
  video: 'Video call',
  phone: 'Phone call',
  chat: 'Live chat',
  written: 'Written reading',
};

export const MIN_PRICE = 1000;
export const MAX_PRICE = 50000;
export const MAX_SPECIALTIES = 8;

/** A reader as the public sees them. */
export type Reader = {
  slug: string;
  kind: ReaderKind;
  name: string;
  headline: string;
  bio: string;
  specialties: string[];
  languages: string[];
  formats: SessionFormat[];
  years: number;
  price: number;
  minutes: number;
  /** The reader's own Sun sign (0 Aries to 11 Pisces), shown on their card when they add it. */
  sign: number | null;
  /** Has a portrait, served at /api/readers/photo?r=<slug>. */
  photo: boolean;
  /** One of the readers who joined in the first months. */
  founding: boolean;
};

export type ReaderInput = Omit<Reader, 'slug' | 'photo' | 'founding'>;

/** What people come with: each topic finds readers whose specialties, headline or bio use its words. */
export const TOPICS: { key: string; label: string; words: string[] }[] = [
  { key: 'love', label: 'Love', words: ['love', 'relationship', 'romance', 'partner', 'dating', 'marriage', 'soulmate', 'heart', 'compatib', 'synastry', 'breakup', 'couple'] },
  { key: 'career', label: 'Work and money', words: ['career', 'work', 'job', 'money', 'business', 'calling', 'purpose', 'finance', 'vocation'] },
  { key: 'decision', label: 'A big decision', words: ['decision', 'choice', 'crossroad', 'clarity', 'guidance', 'direction', 'yes or no', 'question'] },
  { key: 'chart', label: 'My birth chart', words: ['birth chart', 'natal', 'chart', 'rising', 'placements', 'houses'] },
  { key: 'year', label: 'The year ahead', words: ['year', 'forecast', 'transit', 'solar return', 'timing', 'progression', 'future'] },
  { key: 'healing', label: 'Healing and growth', words: ['healing', 'growth', 'spiritual', 'shadow', 'grief', 'self', 'karmic', 'past life', 'chakra'] },
];
export const matchesTopic = (r: Reader, topic: string) => {
  const t = TOPICS.find((x) => x.key === topic);
  if (!t) return true;
  const hay = [...r.specialties, r.headline, r.bio].join(' ').toLowerCase();
  return t.words.some((w) => hay.includes(w));
};

/** Largest portrait we keep, as a data address (the browser shrinks it to 600 pixels first). */
export const MAX_PHOTO = 300_000;
export function parsePhoto(v: unknown): { ok: true; value: string | null } | { ok: false; error: string } {
  if (v === null || v === '') return { ok: true, value: null };
  if (typeof v !== 'string' || !/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(v)) return { ok: false, error: 'Choose a photo in JPG, PNG or WebP.' };
  if (v.length > MAX_PHOTO) return { ok: false, error: 'That photo is too large. Try a smaller one.' };
  return { ok: true, value: v };
}

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().replace(/\s+/g, ' ').slice(0, max) : '');
const list = (v: unknown, maxItems: number, maxLen: number) =>
  (Array.isArray(v) ? v : typeof v === 'string' ? v.split(',') : [])
    .map((x) => text(x, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);

/** Checks a reader application. Every field the public sees passes through here. */
export function parseReader(b: Record<string, unknown>): { ok: true; value: ReaderInput } | { ok: false; error: string } {
  const kind = b.kind;
  if (kind !== 'tarot' && kind !== 'astrology') return { ok: false, error: 'Choose tarot or astrology.' };
  const name = text(b.name, 60);
  if (name.length < 2) return { ok: false, error: 'Add the name clients will see.' };
  const headline = text(b.headline, 120);
  if (headline.length < 10) return { ok: false, error: 'Add a one line headline (at least 10 letters).' };
  const bio = typeof b.bio === 'string' ? b.bio.trim().replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').slice(0, 2000) : '';
  if (bio.length < 120) return { ok: false, error: 'Tell clients about your practice in at least 120 letters.' };
  const specialties = list(b.specialties, MAX_SPECIALTIES, 40);
  if (!specialties.length) return { ok: false, error: 'Add at least one specialty.' };
  const languages = list(b.languages, 6, 30);
  if (!languages.length) return { ok: false, error: 'Add the languages you read in.' };
  const formats = (Array.isArray(b.formats) ? b.formats : []).filter((f): f is SessionFormat => typeof f === 'string' && f in FORMATS);
  if (!formats.length) return { ok: false, error: 'Choose at least one way to meet clients.' };
  const years = Math.floor(Number(b.years));
  if (!Number.isFinite(years) || years < 0 || years > 70) return { ok: false, error: 'Add your years of practice.' };
  const dollars = Number(b.price);
  if (!Number.isFinite(dollars)) return { ok: false, error: 'Set your price.' };
  const price = Math.round(dollars * 100);
  if (price < MIN_PRICE || price > MAX_PRICE) return { ok: false, error: `Set a price from $${MIN_PRICE / 100} to $${MAX_PRICE / 100}.` };
  const minutes = Number(b.minutes);
  if (![20, 30, 45, 60, 90].includes(minutes)) return { ok: false, error: 'Choose a session length.' };
  const signNum = b.sign === null || b.sign === '' || b.sign === undefined ? null : Number(b.sign);
  const sign = signNum !== null && Number.isInteger(signNum) && signNum >= 0 && signNum < 12 ? signNum : null;
  return { ok: true, value: { kind, name, headline, bio, specialties, languages, formats: [...new Set(formats)], years, price, minutes, sign } };
}

/** A safe address name for a reader: their name in lowercase with dashes, plus a short suffix. */
export function slugFor(name: string, suffix: string): string {
  const base = name
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
  return `${base || 'reader'}-${suffix}`;
}

export type BookingInput = { slug: string; name: string; email: string; format: SessionFormat; question: string; times: string; birth: string };

/** Checks a booking request from a client. */
export function parseBooking(b: Record<string, unknown>, emailOk: (e: string) => boolean): { ok: true; value: BookingInput } | { ok: false; error: string } {
  const slug = text(b.slug, 64);
  if (!/^[a-z0-9-]{3,64}$/.test(slug)) return { ok: false, error: 'Choose a reader.' };
  const name = text(b.name, 80);
  if (name.length < 2) return { ok: false, error: 'Add your name.' };
  const email = text(b.email, 254).toLowerCase();
  if (!emailOk(email)) return { ok: false, error: 'Add an email your reader can reach.' };
  const format = b.format;
  if (typeof format !== 'string' || !(format in FORMATS)) return { ok: false, error: 'Choose how you want to meet.' };
  const question = typeof b.question === 'string' ? b.question.trim().slice(0, 1500) : '';
  if (question.length < 10) return { ok: false, error: 'Tell your reader what you want to ask.' };
  const times = text(b.times, 300);
  if (format !== 'written' && times.length < 4) return { ok: false, error: 'Add a few times that work for you, with your time zone.' };
  const birth = text(b.birth, 200);
  return { ok: true, value: { slug, name, email, format: format as SessionFormat, question, times, birth } };
}

/* Payouts */

/** Our share of each booking, as a whole percent from PLATFORM_FEE_PERCENT (0 to 90). */
export function feePercent(raw: string | undefined): number {
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 && n <= 90 ? Math.round(n) : 20;
}

/** The fee we keep on a booking, in cents, rounded down so the reader never gets less than their share. */
export const platformFee = (price: number, percent: number) => Math.floor((price * percent) / 100);

/** Countries where readers can get paid out. Stripe moves money across borders between the US, Canada, the UK, the EEA and Switzerland. */
export const PAYOUT_COUNTRIES: Record<string, string> = {
  US: 'United States', CA: 'Canada', GB: 'United Kingdom', IE: 'Ireland', FR: 'France', DE: 'Germany', ES: 'Spain', IT: 'Italy', NL: 'Netherlands',
  BE: 'Belgium', PT: 'Portugal', AT: 'Austria', CH: 'Switzerland', SE: 'Sweden', DK: 'Denmark', NO: 'Norway', FI: 'Finland', PL: 'Poland',
  GR: 'Greece', CZ: 'Czech Republic', RO: 'Romania', HU: 'Hungary', LU: 'Luxembourg',
};
export const isPayoutCountry = (c: unknown): c is string => typeof c === 'string' && c.toUpperCase() in PAYOUT_COUNTRIES;
