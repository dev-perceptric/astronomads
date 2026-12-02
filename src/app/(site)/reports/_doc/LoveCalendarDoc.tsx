'use client';

import type { DocProps } from './types';
import s from './doc.module.css';

/** Placeholder until the LoveCalendar document is written. */
export default function LoveCalendarDoc({ a }: DocProps) {
  return (
    <article className={s.doc}>
      <p className={s.p}>Sample for {a.name} coming soon.</p>
    </article>
  );
}
