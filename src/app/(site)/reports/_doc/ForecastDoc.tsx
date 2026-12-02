'use client';

import type { DocProps } from './types';
import s from './doc.module.css';

export type ForecastKind = 'horoscope-2027' | 'month' | 'season' | 'year-detailed' | 'two-year' | 'year';

/** Placeholder until the forecast document is written. */
export default function ForecastDoc({ a }: DocProps & { kind: ForecastKind }) {
  return (
    <article className={s.doc}>
      <p className={s.p}>Sample for {a.name} coming soon.</p>
    </article>
  );
}
