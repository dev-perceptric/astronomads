'use client';

import type { DocProps } from './types';
import s from './doc.module.css';

/** Placeholder until the Horoscope document is written. */
export default function HoroscopeDoc({ a }: DocProps) {
  return (
    <article className={s.doc}>
      <p className={s.p}>Sample for {a.name} coming soon.</p>
    </article>
  );
}
