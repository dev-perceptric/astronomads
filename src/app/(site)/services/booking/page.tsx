import type { Metadata } from 'next';
import { Suspense } from 'react';
import BookingView from './BookingView';

export const metadata: Metadata = { title: 'Your booking', robots: { index: false } };

export default function Page() {
  return (
    <Suspense>
      <BookingView />
    </Suspense>
  );
}
