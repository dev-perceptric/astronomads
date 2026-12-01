'use client';

import { useState } from 'react';
import { api, useAccount } from '@/lib/account';
import m from '../_market/market.module.css';

const TOPICS = ['Order or shipping', 'Report', 'Booking with a reader', 'Becoming a reader', 'Account', 'Something else'];

export default function SupportForm() {
  const account = useAccount();
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const r = await api('/api/support', 'POST', { ...form, email: account.status === 'in' ? account.email : form.email });
    setBusy(false);
    if (!r.ok) return setError(r.error);
    setSent(true);
  };

  if (sent)
    return (
      <p className={m.ok} role="status">
        Thank you. Your message is with us, and we’ll reply by email.
      </p>
    );

  return (
    <form className={m.form} onSubmit={send} style={{ maxWidth: 640 }}>
      <div className={m.two}>
        <div className="field">
          <label htmlFor="s-name">Your name</label>
          <input id="s-name" className="input" autoComplete="name" value={form.name} onChange={set('name')} maxLength={80} />
        </div>
        {account.status !== 'in' && (
          <div className="field">
            <label htmlFor="s-email">Your email</label>
            <input id="s-email" className="input" type="email" autoComplete="email" value={form.email} onChange={set('email')} required />
          </div>
        )}
      </div>
      <div className="field">
        <label htmlFor="s-topic">Topic</label>
        <select id="s-topic" className="input" value={form.topic} onChange={set('topic')}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="s-msg">Message</label>
        <textarea id="s-msg" className="input" value={form.message} onChange={set('message')} maxLength={4000} required placeholder="Add any order or booking link that helps." />
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button className="nm-btn nm-btn-primary" disabled={busy} style={{ alignSelf: 'flex-start' }}>
        {busy ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
