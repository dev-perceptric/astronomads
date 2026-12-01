import type { Metadata } from 'next';
import { Suspense } from 'react';
import DeckView from './DeckView';

export const metadata: Metadata = { title: 'Tarot deck', alternates: { canonical: '/shop' } };

export default function Page() {
  return (
    <Suspense>
      <DeckView />
    </Suspense>
  );
}
