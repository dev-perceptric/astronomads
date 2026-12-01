import type { Metadata } from 'next';
import { Suspense } from 'react';
import Hero from '../../_market/Hero';
import JoinView from './JoinView';

export const metadata: Metadata = { title: 'Become a reader', alternates: { canonical: '/services/join' }, description: 'Read tarot or astrology for clients on Astronomads. Set your price, session length and the ways you meet clients, and take paid bookings.' };

export default function Page() {
  return (
    <>
      <Hero label="Services · For readers" title="Become a reader" lead="Read tarot or astrology for clients from anywhere. You set the price, the session length and how you meet." />
      <Suspense>
        <JoinView />
      </Suspense>
    </>
  );
}
