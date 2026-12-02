'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, useAccount } from '@/lib/account';
import { SIGNS } from '@/lib/astro/constants';
import { FORMATS, KINDS, MAX_PRICE, MIN_PRICE, type Reader, type ReaderKind, type SessionFormat } from '@/lib/services/readers';
import { initials, ReaderCard } from '../../_market/ReaderParts';
import rd from '../../_market/readers.module.css';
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

const blank = { kind: 'tarot' as ReaderKind, name: '', headline: '', bio: '', specialties: '', languages: 'English', formats: ['video', 'written'] as SessionFormat[], years: '', price: '', minutes: '30', sign: '' };

/** Shrinks a chosen photo to a 4:5 portrait, 600 pixels wide, as WebP. */
function toPortrait(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const w = 600;
      const h = 750;
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const scale = Math.max(w / img.width, h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      c.getContext('2d')!.drawImage(img, (w - dw) / 2, (h - dh) / 2.6, dw, dh);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL('image/webp', 0.82));
    };
    img.onerror = () => reject(new Error('unreadable'));
    img.src = URL.createObjectURL(file);
  });
}

/** Apply to read on Astronomads, or edit your reader profile and see your bookings. */
export default function JoinView() {
  const account = useAccount();
  const [mine, setMine] = useState<Mine | null>(null);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');
  const [busy, setBusy] = useState(false);
  const [payouts, setPayouts] = useState<PayoutState>('none');
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoNote, setPhotoNote] = useState('');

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
          sign: x.sign === null ? '' : String(x.sign),
        });
      if (x?.photo) setPhoto(`/api/readers/photo?mine=1&t=${Date.now()}`);
    });

  useEffect(() => {
    if (account.status === 'in') load();
  }, [account.status]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const toggle = (f: SessionFormat) => setForm((x) => ({ ...x, formats: x.formats.includes(f) ? x.formats.filter((y) => y !== f) : [...x.formats, f] }));

  const savePhoto = async (data: string | null) => {
    const res = await api('/api/readers/photo', 'POST', { photo: data });
    setPhotoNote(res.ok ? (data ? 'Photo saved.' : 'Photo removed.') : res.error);
  };

  const pickPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = await toPortrait(file);
      setPhoto(data);
      setPhotoNote(mine?.reader ? 'Saving…' : 'Your photo saves with your application.');
      if (mine?.reader) await savePhoto(data);
    } catch {
      setPhotoNote('That file could not be read. Try a JPG or PNG.');
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    setSaved('');
    const r = await api<{ created: boolean }>('/api/readers/me', 'POST', form);
    setBusy(false);
    if (!r.ok) return setError(r.error);
    if (r.data.created && photo?.startsWith('data:')) await savePhoto(photo);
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
  const list = (s: string) => s.split(',').map((x) => x.trim()).filter(Boolean);
  const preview: Reader = {
    slug: r?.slug ?? 'preview',
    kind: form.kind,
    name: form.name || 'Your name',
    headline: form.headline || 'Your one line about you shows here.',
    bio: form.bio,
    specialties: list(form.specialties).length ? list(form.specialties) : ['Your specialties'],
    languages: list(form.languages),
    formats: form.formats.length ? form.formats : ['video'],
    years: Number(form.years) || 0,
    price: Math.round((Number(form.price) || 0) * 100),
    minutes: Number(form.minutes) || 30,
    sign: form.sign === '' ? null : Number(form.sign),
    photo: false,
    founding: true,
  };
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
              <label htmlFor="j-photo">Portrait</label>
              <div className={rd.photoPick}>
                <span className={rd.photoThumb}>
                  {photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photo} alt="" />
                  ) : (
                    initials(form.name || 'You')
                  )}
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start' }}>
                  <label className="nm-btn nm-btn-outline" style={{ cursor: 'pointer' }}>
                    {photo ? 'Change photo' : 'Add a photo'}
                    <input id="j-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={pickPhoto} style={{ position: 'absolute', width: 1, height: 1, opacity: 0 }} />
                  </label>
                  {photo && mine?.reader && (
                    <button type="button" className={m.remove} onClick={() => { setPhoto(null); savePhoto(null); }}>
                      Remove photo
                    </button>
                  )}
                </div>
              </div>
              <p className={m.hint}>{photoNote || 'A clear, warm photo of your face. Clients book people they can see.'}</p>
            </div>
            <div className="field">
              <label htmlFor="j-sign">Your Sun sign (optional)</label>
              <select id="j-sign" className="input" value={form.sign} onChange={set('sign')} style={{ maxWidth: 260 }}>
                <option value="">Leave it off</option>
                {SIGNS.map((s, i) => (
                  <option key={s.key} value={i}>
                    {s.name}
                  </option>
                ))}
              </select>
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
                {Number(form.price) > 0 && (
                  <p className={rd.keepLine}>
                    You keep <strong>${(Math.floor(Number(form.price) * (100 - (mine?.feePercent ?? 20))) / 100).toFixed(2)}</strong> of each booking
                  </p>
                )}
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
            <div className={rd.previewWrap}>
              <p className="nm-label">How clients see you</p>
              <ReaderCard href={false} reader={preview} photoSrc={photo ?? undefined} />
            </div>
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
