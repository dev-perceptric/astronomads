import type { Metadata } from 'next';
import { Suspense } from 'react';
import SampleView from './SampleView';

export const metadata: Metadata = {
  title: 'Sample reports',
  description: 'Read a full sample of every Astronomads astrology report, made from a made up chart: portraits, forecasts, compatibility and the love calendar.',
  alternates: { canonical: '/reports/sample' },
};

export default function SamplePage() {
  return (
    <Suspense fallback={<section className="nm-section nm-marble" style={{ minHeight: '80svh' }} />}>
      <SampleView />
    </Suspense>
  );
}
