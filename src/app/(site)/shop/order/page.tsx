import type { Metadata } from 'next';
import { Suspense } from 'react';
import OrderView from './OrderView';

export const metadata: Metadata = { title: 'Your order', robots: { index: false } };

export default function Page() {
  return (
    <Suspense>
      <OrderView />
    </Suspense>
  );
}
