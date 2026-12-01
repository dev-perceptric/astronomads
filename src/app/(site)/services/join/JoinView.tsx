'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, useAccount } from '@/lib/account';
import { FORMATS, KINDS, MAX_PRICE, MIN_PRICE, type Reader, type ReaderKind, type SessionFormat } from '@/lib/services/readers';
import m from '../../_market/market.module.css';
import Payouts from './Payouts';

type PayoutState = 'none' | 'started' | 'ready';
type Mine = {
  reader: (Reader & { status: 'pending' | 'approved' | 'paused' | 'rejected'; payouts: PayoutState }) | null;
  bookings: { name: string; email: string; format: SessionFormat; question: string; times: string; birth: string; createdAt: string }[];
  admin: boolean;
  feePercent: number;
};

const STATUS: Record<string, string> = {
  pending: 'Waiting for review',
  approved: 'Live',
  paused: 'Paused',
  rejected: 'Not approved',
};

const blank = { kind: 'tarot' as ReaderKind, name: '', headline: '', bio: '', specialties: '', languages: 'English', formats: ['video', 'written'] as SessionFormat[], years: '', price: '', minutes: '30' };

/** Apply to read on Astronomads, or edit your reader profile and see your bookings. */
export default function JoinView() {
  const account = useAccount();
  const [mine, setMine] = useState<Mine | null>(null);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');
  const [busy, setBusy] = useState(false);
  const [payouts, setPayouts] = useState<PayoutState>('none');

  const load = () =>
    api<Mine>('/api/readers/me').then((r) => {
      if (!r.ok) return;
      setMine(r.data);
      const x = r.data.reader;
      if (x) setPayouts(x.payouts);
      if (x)
        setForm({
          kind: x.kind,
          name: x.name,
          headline: x.headline,
          bio: x.bio,
          specialties: x.specialties.join(', '),
          languages: x.languages.join(', '),
          formats: x.formats,
          years: String(x.years),
          price: String(x.price / 100),
          minutes: String(x.minutes),
        });
    });

  useEffect(() => {
    if (account.status === 'in') load();
  }, [account.status]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const toggle = (f: SessionFormat) => setForm((x) => ({ ...x, formats: x.formats.includes(f) ? x.formats.filter((y) => y !== f) : [...x.formats, f] }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    setSaved('');
    const r = await api<{ created: boolean }>('/api/readers/me', 'POST', form);
    setBusy(false);
    if (!r.ok) return setError(r.error);
    setSaved(r.data.created ? 'Thank you. We review every application and email you when your profile is live.' : 'Saved.');
    load();
  };

  const intro = null;

  if (account.status === 'loading') return intro;
  if (account.status === 'off')
    return (
      <>
        {intro}
        <section className={`nm-section nm-marble ${m.page}`}>
          <div className={m.empty}>
            <p className={m.emptyTitle}>Reader sign up opens soon</p>
            <p className={m.emptyText}>Write to us through support and we’ll reach out when it opens.</p>
            <Link href="/support" className="nm-btn nm-btn-primary">
              Contact us
            </Link>
          </div>
        </section>
      </>
    );
  if (account.status === 'out')
    return (
      <>
        {intro}
        <section className={`nm-section nm-marble ${m.page}`}>
          <div className={m.empty}>
            <p className={m.emptyTitle}>Start with a free account</p>
            <p className={m.emptyText}>Your reader profile lives in your Astronomads account. Sign in or create one, then come back here to apply.</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Link href="/account?mode=up&next=/services/join" className="nm-btn nm-btn-primary">
                Create account
              </Link>
              <Link href="/account?next=/services/join" className="nm-btn nm-btn-outline">
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </>
    );

  const r = mine?.reader;
  const live = r?.status === 'approved' && payouts === 'ready';
  return (
    <>
      {intro}
      <section className={`nm-section nm-marble ${m.page}`}>
        <div className={m.split}>
          <form className={m.form} onSubmit={submit}>
            <p className="nm-label">{r ? 'Your reader profile' : 'Apply'}</p>
            <div className="field">
              <label>What you read</label>
              <div className={m.checks} role="radiogroup">
                {Object.values(KINDS).map((k) => (
                  <label key={k.key} className={m.check}>
                    <input type="radio" name="kind" value={k.key} checked={form.kind === k.key} onChange={() => setForm((f) => ({ ...f, kind: k.key }))} />
                    {k.title}
                  </label>
                ))}
              </div>
            </div>
            <div className="field">
              <label htmlFor="j-name">Name clients will see</label>
              <input id="j-name" className="input" value={form.name} onChange={set('name')} maxLength={60} required />
            </div>
            <div className="field">
              <label htmlFor="j-head">One line about you</label>
              <input id="j-head" className="input" value={form.headline} onChange={set('headline')} maxLength={120} required placeholder="Tarot for love and big choices, read with care" />
            </div>
            <div className="field">
              <label htmlFor="j-bio">About your practice</label>
              <textarea id="j-bio" className="input" value={form.bio} onChange={set('bio')} maxLength={2000} required style={{ minHeight: 200 }} />
              <p className={m.hint}>{form.bio.trim().length} of at least 120 letters. How you learned, how you read and what a session with you is like.</p>
            </div>
            <div className={m.two}>
              <div className="field">
                <label htmlFor="j-spec">Specialties</label>
                <input id="j-spec" className="input" value={form.specialties} onChange={set('specialties')} placeholder="Love, Career, Birth charts" required />
                <p className={m.hint}>Separate with commas.</p>
              </div>
              <div className="field">
                <label htmlFor="j-lang">Languages</label>
                <input id="j-lang" className="input" value={form.languages} onChange={set('languages')} required />
                <p className={m.hint}>Separate with commas.</p>
              </div>
            </div>
            <div className="field">
              <label>How you meet clients</label>
              <div className={m.checks}>
                {(Object.keys(FORMATS) as SessionFormat[]).map((f) => (
                  <label key={f} className={m.check}>
                    <input type="checkbox" checked={form.formats.includes(f)} onChange={() => toggle(f)} />
                    {FORMATS[f]}
                  </label>
                ))}
              </div>
            </div>
            <div className={m.two}>
              <div className="field">
                <label htmlFor="j-price">Price per reading (USD)</label>
                <input id="j-price" className="input" type="number" inputMode="decimal" min={MIN_PRICE / 100} max={MAX_PRICE / 100} step="1" value={form.price} onChange={set('price')} required />
              </div>
              <div className="field">
                <label htmlFor="j-min">Session length</label>
                <select id="j-min" className="input" value={form.minutes} onChange={set('minutes')}>
                  {[20, 30, 45, 60, 90].map((n) => (
                    <option key={n} value={n}>
                      {n} minutes
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="j-years">Years of practice</label>
              <input id="j-years" className="input" type="number" min={0} max={70} value={form.years} onChange={set('years')} required style={{ maxWidth: 160 }} />
            </div>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            {saved && (
              <p className={m.ok} role="status">
                {saved}
              </p>
            )}
            <button className="nm-btn nm-btn-primary" disabled={busy} style={{ alignSelf: 'flex-start' }}>
              {busy ? 'Saving…' : r ? 'Save changes' : 'Send application'}
            </button>
          </form>
          <aside className={m.side}>
            {r ? (
              <>
                <p className="nm-label">Status</p>
                <span className={`${m.status} ${live ? '' : m.statusPending}`}>{r.status === 'approved' && !live ? 'Approved: set up payouts to go live' : STATUS[r.status]}</span>
                {live && (
                  <Link href={`/services/reader?r=${r.slug}`} className="nm-btn nm-btn-outline">
                    See your public page
                  </Link>
                )}
                <Payouts initial={r.payouts} feePercent={mine?.feePercent ?? 20} onChange={setPayouts} />
                <p className="nm-label" style={{ marginTop: 10 }}>
                  Paid bookings
                </p>
                {mine?.bookings.length ? (
                  <ul className={m.list}>
                    {mine.bookings.map((b, i) => (
                      <li key={i}>
                        {b.name} · {FORMATS[b.format]} · <a href={`mailto:${b.email}`}>{b.email}</a>
                        <br />
                        <span className={m.fine}>{b.question}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={m.fine}>New bookings show here and arrive in your email.</p>
                )}
                {mine?.admin && (
                  <Link href="/services/admin" className={m.fine}>
                    Review applications
                  </Link>
                )}
              </>
            ) : (
              <>
                <p className="nm-label">How it works</p>
                <ul className={m.list}>
                  <li>Apply with this form. We read every application.</li>
                  <li>Once approved, your profile goes live in the {KINDS[form.kind].plural.toLowerCase()} list.</li>
                  <li>Clients pay when they book. You get their question and times by email.</li>
                  <li>You reply to set the time and meet them your way.</li>
                </ul>
                <p className={m.fine}>After you apply, you set up payouts with Stripe so we can pay you for each booking.</p>
                {mine?.admin && (
                  <Link href="/services/admin" className={m.fine}>
                    Review applications
                  </Link>
                )}
              </>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
