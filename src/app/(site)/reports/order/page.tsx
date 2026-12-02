import type { Metadata } from 'next';
import { Suspense } from 'react';
import OrderView from './OrderView';

export const metadata: Metadata = {
  title: 'Order a report',
  description: 'Order an Astronomads astrology report written for you from your exact birth chart, delivered within 48 hours.',
  alternates: { canonical: '/reports/order' },
};

export default function OrderPage() {
  return (
    <Suspense fallback={<section className="nm-section nm-marble" style={{ minHeight: '80svh' }} />}>
      <OrderView />
    </Suspense>
  );
}
