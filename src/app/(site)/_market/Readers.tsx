'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/account';
import { money } from '@/lib/shop/catalog';
import { FORMATS, KINDS, type Reader, type ReaderKind } from '@/lib/services/readers';
import m from './market.module.css';

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

export function ReaderCard({ r }: { r: Reader }) {
  return (
    <Link href={`/services/reader?r=${r.slug}`} className={m.reader}>
      <div className={m.readerTop}>
        <span className={m.avatar} aria-hidden="true">
          {initials(r.name)}
        </span>
        <div>
          <p className={m.readerName}>{r.name}</p>
          <span className={m.readerKind}>
            {KINDS[r.kind].title} · {r.years} {r.years === 1 ? 'year' : 'years'}
          </span>
        </div>
      </div>
      <p className={m.readerLine}>{r.headline}</p>
      <ul className={m.chips}>
        {r.specialties.slice(0, 4).map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <div className={m.readerFoot}>
        <span>
          {r.minutes} min · {r.formats.map((f) => FORMATS[f]).join(', ')}
        </span>
        <strong>{money(r.price)}</strong>
      </div>
    </Link>
  );
}

/** Approved readers, loaded from the server. Shows a join note while the list is empty. */
export default function Readers({ kind, limit }: { kind?: ReaderKind; limit?: number }) {
  const [readers, setReaders] = useState<Reader[] | null>(null);
  useEffect(() => {
    api<{ readers: Reader[] }>(`/api/readers${kind ? `?kind=${kind}` : ''}`).then((r) => setReaders(r.ok ? r.data.readers : []));
  }, [kind]);
  if (!readers) return <p className={m.hint}>Loading readers…</p>;
  if (!readers.length)
    return (
      <div className={m.empty}>
        <p className={m.emptyTitle}>Our first {kind ? KINDS[kind].plural.toLowerCase() : 'readers'} are joining now</p>
        <p className={m.emptyText}>We check every reader before their profile goes live. Are you a reader? Apply today and be one of the first people clients meet here.</p>
        <Link href="/services/join" className="nm-btn nm-btn-primary">
          Become a reader
        </Link>
      </div>
    );
  return (
    <div className={m.readers}>
      {(limit ? readers.slice(0, limit) : readers).map((r) => (
        <ReaderCard key={r.slug} r={r} />
      ))}
    </div>
  );
}
