'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/account';
import { PAYOUT_COUNTRIES } from '@/lib/services/readers';
import m from '../../_market/market.module.css';

type State = 'none' | 'started' | 'ready';

/**
 * Payouts through Stripe Connect: the reader picks their bank's country, finishes Stripe's onboarding,
 * and later opens their Express Dashboard from here. Coming back from Stripe refreshes the status.
 */
export default function Payouts({ initial, feePercent, onChange }: { initial: State; feePercent: number; onChange: (s: State) => void }) {
  const [state, setState] = useState<State>(initial);
  const [enabled, setEnabled] = useState(true);
  const [country, setCountry] = useState('US');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const go = async (body: Record<string, string>) => {
    setBusy(true);
    setError('');
    const r = await api<{ url: string }>('/api/readers/payouts', 'POST', body);
    if (!r.ok || !r.data.url) {
      setBusy(false);
      return setError(r.ok ? 'Stripe could not open. Try again.' : r.error);
    }
    window.location.href = r.data.url;
  };

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const from = q.get('payouts');
    if (from) window.history.replaceState(null, '', window.location.pathname);
    // An expired onboarding link sends the reader back here: open a fresh one.
    if (from === 'retry' && initial !== 'none') {
      go({ action: 'start' });
      return;
    }
    api<{ enabled: boolean; payouts: State }>('/api/readers/payouts').then((r) => {
      if (!r.ok) return;
      setEnabled(r.data.enabled);
      setState(r.data.payouts);
      onChange(r.data.payouts);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const share = 100 - feePercent;
  return (
    <>
      <p className="nm-label" style={{ marginTop: 10 }}>
        Payouts
      </p>
      {!enabled ? (
        <p className={m.fine}>Payouts open soon.</p>
      ) : state === 'ready' ? (
        <>
          <span className={m.status}>Payouts ready</span>
          <p className={m.fine}>You keep {share}% of each booking. Stripe sends it to your bank on your payout schedule.</p>
          <button type="button" className="nm-btn nm-btn-outline" disabled={busy} onClick={() => go({ action: 'dashboard' })}>
            {busy ? 'Opening…' : 'Open payout dashboard'}
          </button>
        </>
      ) : state === 'started' ? (
        <>
          <span className={`${m.status} ${m.statusPending}`}>Not finished</span>
          <p className={m.fine}>Stripe needs a few more details before it can pay you. Your profile goes live once payouts are ready.</p>
          <button type="button" className="nm-btn nm-btn-primary" disabled={busy} onClick={() => go({ action: 'start' })}>
            {busy ? 'Opening Stripe…' : 'Finish payout setup'}
          </button>
        </>
      ) : (
        <>
          <p className={m.fine}>
            You keep {share}% of each booking, paid to your bank by Stripe. Setup takes a few minutes. Your profile goes live once payouts are ready.
          </p>
          <div className="field">
            <label htmlFor="p-country">Country of your bank account</label>
            <select id="p-country" className="input" value={country} onChange={(e) => setCountry(e.target.value)}>
              {Object.entries(PAYOUT_COUNTRIES).map(([code, name]) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <button type="button" className="nm-btn nm-btn-primary" disabled={busy} onClick={() => go({ action: 'start', country })}>
            {busy ? 'Opening Stripe…' : 'Set up payouts'}
          </button>
        </>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </>
  );
}
