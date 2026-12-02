'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { api } from '@/lib/account';
import { FORMATS, KINDS, TOPICS, matchesTopic, type Reader, type ReaderKind, type SessionFormat } from '@/lib/services/readers';
import { Glyph3D } from '@/components/Glyph3D';
import { ReaderCard } from './ReaderParts';
import r from './readers.module.css';

type Sort = 'best' | 'low' | 'high' | 'years';

/**
 * Every live reader, found by what is on your mind (?topic=), by craft, by how you want to meet and by
 * price. While the first readers join, an invitation stands in for the empty grid.
 */
export default function ReaderBrowser({ kind: fixedKind }: { kind?: ReaderKind }) {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const [readers, setReaders] = useState<Reader[] | null>(null);
  const [kind, setKind] = useState<ReaderKind | 'all'>(fixedKind ?? 'all');
  const [format, setFormat] = useState<SessionFormat | 'any'>('any');
  const [sort, setSort] = useState<Sort>('best');
  const topic = params.get('topic') ?? '';

  useEffect(() => {
    api<{ readers: Reader[] }>(`/api/readers${fixedKind ? `?kind=${fixedKind}` : ''}`).then((x) => setReaders(x.ok ? x.data.readers : []));
  }, [fixedKind]);

  const setTopic = (t: string) => {
    const q = new URLSearchParams(params.toString());
    if (t) q.set('topic', t);
    else q.delete('topic');
    router.replace(`${path}${q.size ? `?${q}` : ''}`, { scroll: false });
  };

  const shown = useMemo(() => {
    if (!readers) return [];
    const list = readers.filter((x) => (kind === 'all' || x.kind === kind) && (format === 'any' || x.formats.includes(format)) && (!topic || matchesTopic(x, topic)));
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    else if (sort === 'high') list.sort((a, b) => b.price - a.price);
    else if (sort === 'years') list.sort((a, b) => b.years - a.years);
    return list;
  }, [readers, kind, format, sort, topic]);

  if (readers === null) return <div className={r.grid} aria-busy="true" style={{ minHeight: 420 }} />;

  if (!readers.length)
    return (
      <div className={r.founding}>
        <div className={r.foundingText}>
          <p className="nm-label">Opening now</p>
          <p className={r.foundingTitle}>Our first {fixedKind ? KINDS[fixedKind].plural.toLowerCase() : 'readers'} are joining</p>
          <p className={r.foundingLead}>We meet and check every reader before their profile goes live, so the list grows slowly and carefully. While it fills, a written report reads your own chart in depth and reaches you within 48 hours.</p>
          <div className={r.foundingActions}>
            <Link href="/reports" className="nm-btn nm-btn-primary">
              See written reports
            </Link>
            <Link href="/services/join" className="nm-btn nm-btn-outline">
              Become a founding reader
            </Link>
          </div>
        </div>
        <div className={r.ghosts} aria-hidden="true">
          {(
            [
              ['moon', 'Tarot'],
              ['sun', 'Astrology'],
              ['venus', 'Your place'],
            ] as const
          ).map(([g, label], i) => (
            <div key={label} className={r.ghost} style={{ ['--r' as string]: `${(i - 1) * 4}deg` }}>
              <Glyph3D name={g} size={46} color={`var(--p-${g})`} ground="dark" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    );

  return (
    <>
      <div className={r.topics} role="group" aria-label="What is on your mind">
        <button type="button" className={r.topic} aria-pressed={!topic} onClick={() => setTopic('')}>
          Everything
        </button>
        {TOPICS.filter((t) => fixedKind !== 'tarot' || t.key !== 'chart').map((t) => (
          <button key={t.key} type="button" className={r.topic} aria-pressed={topic === t.key} onClick={() => setTopic(topic === t.key ? '' : t.key)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className={r.toolbar}>
        {!fixedKind && (
          <div className={r.segment} role="group" aria-label="Kind of reader">
            {(['all', 'tarot', 'astrology'] as const).map((k) => (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
                {k === 'all' ? 'All readers' : KINDS[k].plural}
              </button>
            ))}
          </div>
        )}
        <label className={r.select}>
          Meet by
          <select value={format} onChange={(e) => setFormat(e.target.value as SessionFormat | 'any')}>
            <option value="any">Any way</option>
            {(Object.keys(FORMATS) as SessionFormat[]).map((f) => (
              <option key={f} value={f}>
                {FORMATS[f]}
              </option>
            ))}
          </select>
        </label>
        <label className={r.select}>
          Sort
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="best">Recommended</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="years">Most experienced</option>
          </select>
        </label>
        <span className={r.count} aria-live="polite">
          {shown.length} {shown.length === 1 ? 'reader' : 'readers'}
        </span>
      </div>
      {shown.length ? (
        <div className={r.grid}>
          {shown.map((x) => (
            <ReaderCard key={x.slug} reader={x} />
          ))}
        </div>
      ) : (
        <div className={r.none}>
          <p>No reader matches all of that yet.</p>
          <button
            type="button"
            className="nm-btn nm-btn-outline"
            onClick={() => {
              setFormat('any');
              setKind(fixedKind ?? 'all');
              setTopic('');
            }}
          >
            Show every reader
          </button>
        </div>
      )}
    </>
  );
}
