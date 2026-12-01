'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api, useAccount } from '@/lib/account';
import { loadProfile } from '@/lib/profile';
import { money } from '@/lib/shop/catalog';
import { FORMATS, KINDS, type Reader, type SessionFormat } from '@/lib/services/readers';
import { initials } from '../../_market/Readers';
import m from '../../_market/market.module.css';

/** A reader's profile, with the booking form that opens Stripe Checkout. */
export default function ReaderView() {
  const slug = useSearchParams().get('r') ?? '';
  const account = useAccount();
  const [reader, setReader] = useState<Reader | null>(null);
  const [missing, setMissing] = useState('');
  const [open, setOpen] = useState<boolean | null>(null);
  const [form, setForm] = useState({ name: '', email: '', format: '' as SessionFormat | '', question: '', times: '', birth: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api<{ reader: Reader }>(`/api/readers?r=${encodeURIComponent(slug)}`).then((r) => {
      if (!r.ok) return setMissing(r.error);
      setReader(r.data.reader);
      setForm((f) => ({ ...f, format: r.data.reader.formats[0] ?? '' }));
      if (r.data.reader.kind === 'astrology') {
        const p = loadProfile();
        if (p) setForm((f) => ({ ...f, name: f.name || p.name, birth: f.birth || `${p.date}${p.time ? ` at ${p.time}` : ''}, ${p.city.name}` }));
      }
    });
    api<{ enabled: boolean }>('/api/bookings').then((r) => setOpen(r.ok && r.data.enabled));
  }, [slug]);

  useEffect(() => {
    if (reader) document.title = `${reader.name}, ${KINDS[reader.kind].title.toLowerCase()} · Astronomads`;
  }, [reader]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const book = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const r = await api<{ url: string }>('/api/bookings', 'POST', { ...form, slug });
    if (!r.ok || !r.data.url) {
      setBusy(false);
      return setError(r.ok ? 'Checkout could not start. Try again.' : r.error);
    }
    window.location.href = r.data.url;
  };

  if (missing)
    return (
      <section className={`nm-section nm-marble ${m.page}`}>
        <div className={m.empty}>
          <p className={m.emptyTitle}>{missing}</p>
          <Link href="/services" className="nm-btn nm-btn-primary">
            See all readers
          </Link>
        </div>
      </section>
    );
  if (!reader)
    return (
      <section className={`nm-section nm-marble ${m.page}`}>
        <p className={m.hint}>Loading…</p>
      </section>
    );

  return (
    <section className={`nm-section nm-marble ${m.page}`}>
      <p className="nm-label">
        <Link href={KINDS[reader.kind].href} style={{ color: 'inherit' }}>
          {KINDS[reader.kind].plural}
        </Link>
      </p>
      <div className={m.split}>
        <div>
          <div className={m.readerTop} style={{ marginBottom: 24 }}>
            <span className={`${m.avatar} ${m.avatarBig}`} aria-hidden="true">
              {initials(reader.name)}
            </span>
            <div>
              <h1 className="nm-title" style={{ margin: 0 }}>
                {reader.name}
              </h1>
              <span className={m.readerKind}>
                {KINDS[reader.kind].title} · {reader.years} {reader.years === 1 ? 'year' : 'years'} of practice · {reader.languages.join(', ')}
              </span>
            </div>
          </div>
          <p className={m.lede} style={{ margin: '0 0 24px' }}>
            {reader.headline}
          </p>
          <ul className={m.chips} style={{ marginBottom: 28 }}>
            {reader.specialties.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <div className={m.prose}>
            {reader.bio.split(/\n\n+/).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <aside className={m.side}>
          <p className="nm-label">Book {reader.name.split(' ')[0]}</p>
          <p className={m.big}>{money(reader.price)}</p>
          <p className={m.fine}>{reader.minutes} minute reading</p>
          {open === false ? (
            <p className={m.ok}>Bookings open very soon.</p>
          ) : (
            <form className={m.form} onSubmit={book}>
              <div className="field">
                <label htmlFor="b-format">How you meet</label>
                <select id="b-format" className="input" value={form.format} onChange={set('format')}>
                  {reader.formats.map((f) => (
                    <option key={f} value={f}>
                      {FORMATS[f]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="b-name">Your name</label>
                <input id="b-name" className="input" autoComplete="name" value={form.name} onChange={set('name')} required />
              </div>
              {account.status !== 'in' && (
                <div className="field">
                  <label htmlFor="b-email">Your email</label>
                  <input id="b-email" className="input" type="email" autoComplete="email" value={form.email} onChange={set('email')} required />
                </div>
              )}
              <div className="field">
                <label htmlFor="b-q">Your question</label>
                <textarea id="b-q" className="input" value={form.question} onChange={set('question')} maxLength={1500} required placeholder="What would you like to ask?" />
              </div>
              {form.format !== 'written' && (
                <div className="field">
                  <label htmlFor="b-times">Times that suit you</label>
                  <input id="b-times" className="input" value={form.times} onChange={set('times')} maxLength={300} placeholder="Weekday evenings, New York time" />
                </div>
              )}
              <div className="field">
                <label htmlFor="b-birth">Birth date, time and place {reader.kind === 'tarot' ? '(optional)' : ''}</label>
                <input id="b-birth" className="input" value={form.birth} onChange={set('birth')} maxLength={200} placeholder="4 Aug 1990, 7:24 pm, Honolulu" />
              </div>
              {error && (
                <p className="error" role="alert">
                  {error}
                </p>
              )}
              <button className={`nm-btn nm-btn-primary ${m.wide}`} disabled={busy || open === null}>
                {busy ? 'Opening checkout…' : `Book for ${money(reader.price)}`}
              </button>
              <p className={m.fine}>Secure payment by Stripe. {reader.name.split(' ')[0]} emails you within two days to set the time.</p>
            </form>
          )}
        </aside>
      </div>
    </section>
  );
}
