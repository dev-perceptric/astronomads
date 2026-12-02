import Link from 'next/link';
import { TOPICS } from '@/lib/services/readers';
import { Icon } from './ReaderParts';
import r from './readers.module.css';

/** "What is on your mind?" inside the dark hero: each topic opens the readers it fits. */
export function AskChips({ base, skipChart }: { base: string; skipChart?: boolean }) {
  return (
    <div className={r.ask}>
      <p className={r.askLabel}>What is on your mind?</p>
      <div className={r.askChips}>
        {TOPICS.filter((t) => !skipChart || t.key !== 'chart').map((t) => (
          <Link key={t.key} href={`${base}?topic=${t.key}#readers`} className={r.askChip} scroll={false}>
            {t.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

const STEPS: { icon: 'search' | 'question' | 'card' | 'mail'; title: string; text: string }[] = [
  { icon: 'search', title: 'Find your reader', text: 'Browse by what is on your mind. Every profile shows how they read, their price and the ways they meet.' },
  { icon: 'question', title: 'Ask your question', text: 'Say what you want to explore. For astrology, add your birth details so your reader can draw your chart.' },
  { icon: 'card', title: 'Pay safely', text: 'You pay through Stripe when you book. Your reader receives your question by email straight away.' },
  { icon: 'mail', title: 'Meet', text: 'Your reader writes within two days to set a time, then meets you by video, phone or chat, or sends a written reading.' },
];

export function HowItWorks() {
  return (
    <div className={r.steps}>
      {STEPS.map((s, i) => (
        <div key={s.title} className={r.step}>
          <span className={r.stepIcon}>
            <Icon name={s.icon} />
          </span>
          <p className={r.stepNum}>{String(i + 1).padStart(2, '0')}</p>
          <p className={r.stepTitle}>{s.title}</p>
          <p className={r.stepText}>{s.text}</p>
        </div>
      ))}
    </div>
  );
}

export function Trust() {
  const items: { icon: 'shield' | 'lock' | 'tag' | 'heart'; title: string; text: string }[] = [
    { icon: 'shield', title: 'Every reader checked', text: 'We read each application and approve readers one by one.' },
    { icon: 'lock', title: 'Secure payment', text: 'Stripe handles your card. We never see or keep card details.' },
    { icon: 'tag', title: 'Clear prices', text: 'Readers set their own price and session length, shown up front.' },
    { icon: 'heart', title: 'Private by design', text: 'Your question goes only to the reader you book.' },
  ];
  return (
    <div className={r.trust}>
      {items.map((x) => (
        <div key={x.title} className={r.trustItem}>
          <Icon name={x.icon} />
          <p>
            <strong>{x.title}</strong>
            {x.text}
          </p>
        </div>
      ))}
    </div>
  );
}

/** The invitation to readers, with what they keep from each booking. */
export function JoinPanel({ feePercent }: { feePercent: number }) {
  const keep = (dollars: number) => `$${(Math.floor(dollars * (100 - feePercent)) / 100).toFixed(2).replace(/\.00$/, '')}`;
  return (
    <div className={r.join}>
      <div>
        <p className="nm-label" style={{ margin: '0 0 10px' }}>
          For readers
        </p>
        <p className={r.joinTitle}>Read on Astronomads</p>
        <p className={r.joinLead}>
          Set your own price, session length and the ways you meet. Clients pay when they book, and you keep {100 - feePercent}% of every reading, paid by Stripe to your bank. Readers who join in the first months carry the Founding reader badge.
        </p>
        <Link href="/services/join" className="nm-btn nm-btn-primary">
          Apply to read
        </Link>
      </div>
      <div className={r.earn}>
        <table>
          <thead>
            <tr>
              <th>Your price</th>
              <th>You keep</th>
            </tr>
          </thead>
          <tbody>
            {[40, 75, 120].map((p) => (
              <tr key={p}>
                <td>${p}</td>
                <td className={r.keep}>{keep(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={r.earnNote}>We cover Stripe’s card fees out of our {feePercent}% share.</p>
      </div>
    </div>
  );
}
