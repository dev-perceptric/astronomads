'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { api, useAccount } from '@/lib/account';
import { SIGNS } from '@/lib/astro/constants';
import { loadProfile } from '@/lib/profile';
import { money } from '@/lib/shop/catalog';
import { FORMATS, KINDS, type Reader, type SessionFormat } from '@/lib/services/readers';
import { FORMAT_LINE, Icon, Portrait } from '../../_market/ReaderParts';
import m from '../../_market/market.module.css';
import r from '../../_market/readers.module.css';

const STARTERS: Record<Reader['kind'], string[]> = {
  tarot: ['Where is this relationship going?', 'Should I take the new job?', 'What do I need to see right now?', 'How do I move on?'],
  astrology: ['What does my chart say about my calling?', 'What will this year bring me?', 'Why do I keep meeting the same kind of partner?', 'When is a good time to move?'],
};

/** A reader's profile, with the three step booking that opens Stripe Checkout. */
export default function ReaderView() {
  const slug = useSearchParams().get('r') ?? '';
  const account = useAccount();
  const [reader, setReader] = useState<Reader | null>(null);
  const [missing, setMissing] = useState('');
  const [open, setOpen] = useState<boolean | null>(null);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', format: '' as SessionFormat | '', question: '', times: '', birth: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api<{ reader: Reader }>(`/api/readers?r=${encodeURIComponent(slug)}`).then((x) => {
      if (!x.ok) return setMissing(x.error);
      setReader(x.data.reader);
      setForm((f) => ({ ...f, format: x.data.reader.formats[0] ?? '' }));
      const p = loadProfile();
      if (p) setForm((f) => ({ ...f, name: f.name || p.name, birth: f.birth || `${p.date}${p.time ? ` at ${p.time}` : ''}, ${p.city.name}` }));
    });
    api<{ enabled: boolean }>('/api/bookings').then((x) => setOpen(x.ok && x.data.enabled));
  }, [slug]);

  useEffect(() => {
    if (reader) document.title = `${reader.name}, ${KINDS[reader.kind].title.toLowerCase()} · Astronomads`;
  }, [reader]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const next = () => {
    setError('');
    if (step === 1) {
      if (form.question.trim().length < 10) return setError('Tell your reader a little more about your question.');
      if (form.format !== 'written' && form.times.trim().length < 4) return setError('Add a few times that suit you, with your time zone.');
    }
    setStep((s) => Math.min(2, s + 1));
    panel.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };

  const book = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const res = await api<{ url: string }>('/api/bookings', 'POST', { ...form, slug });
    if (!res.ok || !res.data.url) {
      setBusy(false);
      return setError(res.ok ? 'Checkout could not start. Try again.' : res.error);
    }
    window.location.href = res.data.url;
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
  if (!reader) return <section className={`nm-section nm-marble ${m.page}`} aria-busy="true" />;

  const first = reader.name.split(' ')[0];
  const written = form.format === 'written';

  return (
    <section className={`nm-section nm-marble ${m.page}`}>
      <p className={r.crumbs}>
        <Link href="/services">Services</Link> / <Link href={KINDS[reader.kind].href}>{KINDS[reader.kind].plural}</Link>
      </p>
      <div className={r.profile}>
        <div>
          <div className={r.head}>
            <div className={r.headPortrait}>
              <Portrait reader={reader} size="big" />
            </div>
            <div>
              <p className="nm-label" style={{ margin: 0 }}>
                {KINDS[reader.kind].title}
              </p>
              <h1 className={r.headName}>{reader.name}</h1>
              <p className={r.headLine}>{reader.headline}</p>
            </div>
          </div>

          <div className={r.facts}>
            <div className={r.fact}>
              <p className={r.factLabel}>Practice</p>
              <p className={r.factValue}>
                {reader.years} {reader.years === 1 ? 'year' : 'years'}
              </p>
            </div>
            <div className={r.fact}>
              <p className={r.factLabel}>Languages</p>
              <p className={r.factValue}>{reader.languages.join(', ')}</p>
            </div>
            <div className={r.fact}>
              <p className={r.factLabel}>Meets by</p>
              <p className={r.factValue}>
                {reader.formats.map((f) => (
                  <Icon key={f} name={f} title={FORMATS[f]} />
                ))}
              </p>
            </div>
            <div className={r.fact}>
              <p className={r.factLabel}>{reader.sign !== null ? 'Sun sign' : 'Session'}</p>
              <p className={r.factValue}>{reader.sign !== null ? SIGNS[reader.sign].name : `${reader.minutes} minutes`}</p>
            </div>
          </div>

          <h2 className={r.sectionTitle}>About {first}</h2>
          <div className={r.prose}>
            {reader.bio.split(/\n\n+/).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <h2 className={r.sectionTitle}>Reads for</h2>
          <ul className={r.chips}>
            {reader.specialties.map((x) => (
              <li key={x} style={{ fontSize: 14, padding: '7px 14px' }}>
                {x}
              </li>
            ))}
          </ul>

          <h2 className={r.sectionTitle}>Ways to meet</h2>
          <div className={r.ways}>
            {reader.formats.map((f) => (
              <div key={f} className={r.way}>
                <Icon name={f} />
                <p className={r.wayTitle}>{FORMATS[f]}</p>
                <p className={r.wayText}>{FORMAT_LINE[f](reader.minutes)}.</p>
              </div>
            ))}
          </div>

          <h2 className={r.sectionTitle}>What happens next</h2>
          <div className={r.ways}>
            <div className={r.way}>
              <Icon name="card" />
              <p className={r.wayTitle}>You book and pay</p>
              <p className={r.wayText}>Stripe takes the payment. {first} gets your question by email right away.</p>
            </div>
            <div className={r.way}>
              <Icon name="mail" />
              <p className={r.wayTitle}>{first} writes to you</p>
              <p className={r.wayText}>Within two days, to set a time from the ones you gave, or to send your written reading.</p>
            </div>
            <div className={r.way}>
              <Icon name="star" />
              <p className={r.wayTitle}>Your reading</p>
              <p className={r.wayText}>Ask anything during the session. Reply to the email to stay in touch.</p>
            </div>
          </div>
        </div>

        <div id="book" ref={panel} className={r.book}>
          <div className={r.bookHead}>
            <div>
              <p className="nm-label">Book {first}</p>
              <p className={r.bookPrice}>
                {money(reader.price)}
                <small>{written ? 'written reading' : `${reader.minutes} min`}</small>
              </p>
            </div>
          </div>
          {open === false ? (
            <div className={r.bookBody}>
              <p className={r.bookTitle}>Bookings open very soon</p>
              <p className={r.secure}>We are setting up payments. Come back in a few days, or see our written reports in the meantime.</p>
              <Link href="/reports" className="nm-btn nm-btn-outline">
                See written reports
              </Link>
            </div>
          ) : (
            <>
              <div className={r.progress} aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span key={i} data-on={i <= step} />
                ))}
              </div>
              <form className={r.bookBody} onSubmit={book}>
                <p className={r.bookStep}>Step {step + 1} of 3</p>
                {step === 0 && (
                  <>
                    <p className={r.bookTitle}>How would you like to meet?</p>
                    <div className={r.options} role="group" aria-label="How you meet">
                      {reader.formats.map((f) => (
                        <button key={f} type="button" className={r.option} aria-pressed={form.format === f} onClick={() => setForm((x) => ({ ...x, format: f }))}>
                          <span className={r.optionIcon}>
                            <Icon name={f} />
                          </span>
                          <span>
                            <span className={r.optionName}>{FORMATS[f]}</span>
                            <span className={r.optionLine}>{FORMAT_LINE[f](reader.minutes)}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
                {step === 1 && (
                  <>
                    <p className={r.bookTitle}>What would you like to ask?</p>
                    <div className="field">
                      <label htmlFor="b-q">Your question</label>
                      <textarea id="b-q" className="input" value={form.question} onChange={set('question')} maxLength={1500} style={{ minHeight: 120 }} placeholder={`Write to ${first} in your own words.`} />
                    </div>
                    {!form.question && (
                      <div className={r.starters}>
                        {STARTERS[reader.kind].map((x) => (
                          <button key={x} type="button" className={r.starter} onClick={() => setForm((f) => ({ ...f, question: x }))}>
                            {x}
                          </button>
                        ))}
                      </div>
                    )}
                    {!written && (
                      <div className="field">
                        <label htmlFor="b-times">Times that suit you</label>
                        <input id="b-times" className="input" value={form.times} onChange={set('times')} maxLength={300} placeholder="Weekday evenings, New York time" />
                      </div>
                    )}
                    <div className="field">
                      <label htmlFor="b-birth">Birth date, time and place{reader.kind === 'tarot' ? ' (optional)' : ''}</label>
                      <input id="b-birth" className="input" value={form.birth} onChange={set('birth')} maxLength={200} placeholder="4 Aug 1990, 7:24 pm, Honolulu" />
                    </div>
                  </>
                )}
                {step === 2 && (
                  <>
                    <p className={r.bookTitle}>Your details</p>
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
                    <div className={r.summary}>
                      <div>
                        <span>Reader</span>
                        <span>{reader.name}</span>
                      </div>
                      <div>
                        <span>Session</span>
                        <span>{form.format ? FORMATS[form.format] : ''}{written ? '' : `, ${reader.minutes} min`}</span>
                      </div>
                      <div className={r.summaryTotal}>
                        <span>Total</span>
                        <span>{money(reader.price)}</span>
                      </div>
                    </div>
                  </>
                )}
                {error && (
                  <p className="error" role="alert">
                    {error}
                  </p>
                )}
                <div className={r.nav}>
                  {step > 0 && (
                    <button type="button" className="nm-btn nm-btn-outline" onClick={() => setStep((s) => s - 1)}>
                      Back
                    </button>
                  )}
                  {step < 2 ? (
                    <button type="button" className="nm-btn nm-btn-primary" onClick={next} disabled={!form.format}>
                      Continue
                    </button>
                  ) : (
                    <button className="nm-btn nm-btn-primary" disabled={busy || open === null}>
                      {busy ? 'Opening checkout…' : `Pay ${money(reader.price)}`}
                    </button>
                  )}
                </div>
                <p className={r.secure}>
                  <Icon name="lock" /> Secure payment by Stripe. {first} writes to you within two days.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
      <div className={r.mobileBar}>
        <div>
          <strong>{money(reader.price)}</strong>
          <span>{written ? 'written' : `${reader.minutes} min`}</span>
        </div>
        <a href="#book">Book {first}</a>
      </div>
    </section>
  );
}
