'use client';

import { Suspense } from 'react';
import type { ReaderKind } from '@/lib/services/readers';
import ReaderBrowser from './ReaderBrowser';

export { initials, ReaderCard } from './ReaderParts';

/** Live readers with topics and filters (see ReaderBrowser). */
export default function Readers({ kind }: { kind?: ReaderKind }) {
  return (
    <Suspense fallback={<div style={{ minHeight: 420 }} />}>
      <ReaderBrowser kind={kind} />
    </Suspense>
  );
}
