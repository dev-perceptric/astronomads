'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import OrnateSelect from '@/components/OrnateSelect';
import b from './blog.module.css';

type Option = { value: string; label: string };

/** Topic and sign dropdowns plus a search box. The choices live in the address, so a view can be shared and the back button works. */
export default function BlogFilters({ topics, signs, topic = '', sign = '', q = '' }: { topics: Option[]; signs: Option[]; topic?: string; sign?: string; q?: string }) {
  const router = useRouter();
  const [busy, start] = useTransition();
  const go = (next: { topic?: string; sign?: string; q?: string }) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({ topic, sign, q, ...next })) if (v && v !== 'all') p.set(k, v);
    start(() => router.push(`/learn${p.size ? `?${p}` : ''}#articles`));
  };
  return (
    <div className={b.filters} data-busy={busy || undefined}>
      <OrnateSelect label="Topic" value={topic || 'all'} options={[{ value: 'all', label: 'All topics' }, ...topics]} onChange={(v) => go({ topic: v })} />
      <OrnateSelect label="Sign" value={sign || 'all'} options={[{ value: 'all', label: 'Any sign' }, ...signs]} onChange={(v) => go({ sign: v })} />
      <form
        className={b.search}
        action="/learn#articles"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          go({ q: String(new FormData(e.currentTarget).get('q') ?? '').trim() });
        }}
      >
        <label className="nm-select-label" htmlFor="blog-q">
          Search the blog
        </label>
        <span className={b.searchBox}>
          <input key={q} id="blog-q" name="q" type="search" defaultValue={q} placeholder="Venus in Scorpio" maxLength={80} autoComplete="off" />
          {topic && <input type="hidden" name="topic" value={topic} />}
          {sign && <input type="hidden" name="sign" value={sign} />}
          <button type="submit" aria-label="Search">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 5 5" />
            </svg>
          </button>
        </span>
      </form>
    </div>
  );
}
