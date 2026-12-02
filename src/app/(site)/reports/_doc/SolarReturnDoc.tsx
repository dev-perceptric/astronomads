'use client';

import type { DocProps } from './types';
import s from './doc.module.css';

/** Placeholder until the SolarReturn document is written. */
export default function SolarReturnDoc({ a }: DocProps) {
  return (
    <article className={s.doc}>
      <p className={s.p}>Sample for {a.name} coming soon.</p>
    </article>
  );
}
