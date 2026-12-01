import type { Metadata } from 'next';
import Link from 'next/link';
import Hero from '../_market/Hero';
import m from '../_market/market.module.css';
import s from '../tools/hub.module.css';
import SupportForm from './SupportForm';

const title = 'Support';
const description = 'Help with Astronomads orders, reports, bookings with readers and your account. Read the common questions or send us a message.';

export const metadata: Metadata = { title, description, alternates: { canonical: '/support' }, openGraph: { title, description, url: '/support' } };

const FAQ: { q: string; a: React.ReactNode; id: string }[] = [
  {
    id: 'reports',
    q: 'Where is my astrology reading?',
    a: (
      <>
        Your reading opens the moment you pay, and we email you its link. Signed in, you also find it under <Link href="/account#reports">My reports</Link>. Use Save as PDF on the page to keep a copy.
      </>
    ),
  },
  {
    id: 'shipping',
    q: 'When will my tarot deck ship?',
    a: 'You give your shipping address at checkout. We send a receipt right away and email you again when your order ships.',
  },
  {
    id: 'booking',
    q: 'I booked a reader. What happens next?',
    a: 'Your reader gets your question and the times you gave by email as soon as you pay. They email you within two days to set the time. Your booking page works as your receipt.',
  },
  {
    id: 'reader-late',
    q: 'My reader hasn’t replied',
    a: 'If two days pass with no email from your reader, check your spam folder, then send us a message below with your booking link. We’ll follow up with them for you.',
  },
  {
    id: 'become',
    q: 'How do I become a reader?',
    a: (
      <>
        Create a free account and apply on the <Link href="/services/join">Become a reader</Link> page. We read every application. Once you are approved, set up payouts with Stripe on the same page, and your profile goes live.
      </>
    ),
  },
  {
    id: 'birth-time',
    q: 'I don’t know my birth time',
    a: (
      <>
        You can still make a chart: leave the time empty and we use a chart with no houses or rising sign. A reader can also help you work it out. See the <Link href="/tools/rising-sign">rising sign tool</Link> to compare times.
      </>
    ),
  },
  {
    id: 'account',
    q: 'How do I change or delete my account?',
    a: (
      <>
        Go to <Link href="/account/settings">Settings</Link> to change your email or password, or to delete your account with every saved birth profile.
      </>
    ),
  },
];

export default function SupportPage() {
  return (
    <>
      <Hero label="Support" title="How can we help?" lead="Answers to common questions, and a way to reach a person when you need one." />
      <section className={`nm-section nm-marble ${s.group}`}>
        <p className="nm-label">01 · Questions</p>
        <h2 className="nm-title">Common questions</h2>
        <div className={m.faq}>
          {FAQ.map((f) => (
            <details key={f.id} id={f.id}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="contact" className={`nm-section nm-marble ${s.group}`}>
        <p className="nm-label">02 · Contact</p>
        <h2 className="nm-title">Send us a message</h2>
        <p className={m.lede}>We reply by email, most often within one working day.</p>
        <SupportForm />
      </section>
    </>
  );
}
