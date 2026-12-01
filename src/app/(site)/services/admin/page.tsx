import type { Metadata } from 'next';
import { Suspense } from 'react';
import AdminView from './AdminView';

export const metadata: Metadata = { title: 'Readers admin', robots: { index: false } };

export default function Page() {
  return (
    <Suspense>
      <AdminView />
    </Suspense>
  );
}
