'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { SearchEntry, SearchKind } from '@/lib/search/entries';

/*
 * The site search: a button in the header that opens a search box over the page. The list of pages
 * (/api/search, built at build time) loads the first time it opens, and every search runs in the browser.
 * Ctrl K, Cmd K or "/" opens it; arrows move, Enter opens the page, Escape closes.
 */

/** Other words people type for the same thing, added to each title's search words. */
const ALIASES: [RegExp, string][] = [
  [/\bascendant\b/, 'rising asc ac'],
  [/\brising\b/, 'ascendant asc ac'],
  [/\bmidheaven\b/, 'mc'],
  [/\bconjunct\b/, 'conjunction conj'],
  [/\bopposite\b/, 'opposition opp'],
  [/\bsquare\b/, 'sq'],
  [/\bbi-quintile\b/, 'biquintile bi quintile'],
  [/\bnorth node\b/, 'nn node nodes'],
  [/\bpart of fortune\b/, 'fortune pof lot'],
  [/\blilith\b/, 'black moon'],
  [/\bsynastry\b/, 'relationship couple compatibility partner'],
  [/\bcompatibility\b/, 'match love'],
  [/\bbirth chart\b/, 'natal chart wheel'],
];
const KIND_WORDS: Record<SearchKind, string> = {
  Page: '',
  Tool: 'tool calculator free',
  Sign: 'zodiac sign sun sign star sign horoscope',
  Placement: 'placement meaning',
  Aspect: 'aspect natal meaning',
  Synastry: 'aspect synastry meaning',
  Match: 'sign compatibility match love',
  Article: 'article blog learn',
  Shop: 'shop buy report reading',
};
/** How much each kind of page counts when two results match equally well: hubs and tools first. */
const KIND_WEIGHT: Record<SearchKind, number> = { Page: 3, Tool: 2.5, Sign: 3, Shop: 2, Article: 2, Placement: 1.5, Match: 1.2, Aspect: 1, Synastry: 0.6 };
const KIND_LABEL: Record<SearchKind, string> = { Page: 'Page', Tool: 'Free tool', Sign: 'Zodiac sign', Placement: 'Placement', Aspect: 'Aspect', Synastry: 'Synastry', Match: 'Sign match', Article: 'Article', Shop: 'Shop' };

const SUGGESTED: { t: string; u: string; k: SearchKind }[] = [
  { t: 'Free birth chart', u: '/chart', k: 'Page' },
  { t: 'Today: your daily horoscope', u: '/today', k: 'Page' },
  { t: 'Compatibility', u: '/compatibility', k: 'Page' },
  { t: 'Planets in signs and houses', u: '/astrology', k: 'Page' },
  { t: 'Aspects', u: '/astrology/aspects', k: 'Page' },
  { t: 'Zodiac signs', u: '/zodiac', k: 'Page' },
];

const words = (s: string) =>
  s
    .toLowerCase()
    .replace(/(\d+)(st|nd|rd|th)\b/g, '$1$2 $1')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

type Row = SearchEntry & { title: string; tokens: string[] };

function prepare(list: SearchEntry[]): Row[] {
  return list.map((e) => {
    const title = e.t.toLowerCase();
    const extra = ALIASES.filter(([re]) => re.test(title)).map(([, w]) => w);
    return { ...e, title, tokens: words([e.t, ...extra, KIND_WORDS[e.k]].join(' ')) };
  });
}

const STOP = new Set(['in', 'the', 'of', 'and', 'a', 'my', 'meaning', 'what', 'is', 'does', 'mean']);

/** Every typed word must start one of the page's words. Whole words, a matching start and the kind of page rank it. */
function search(rows: Row[], q: string): Row[] {
  const typed = words(q);
  const terms = typed.filter((w) => !STOP.has(w));
  const use = terms.length ? terms : typed;
  if (!use.length) return [];
  const wantsSynastry = use.some((w) => ['synastry', 'relationship', 'couple', 'partner'].some((s) => s.startsWith(w) && w.length > 2));
  const phrase = q.trim().toLowerCase();
  const scored: { r: Row; s: number }[] = [];
  for (const r of rows) {
    let s = 0;
    let ok = true;
    for (const w of use) {
      if (r.tokens.includes(w)) s += 3;
      else if (r.tokens.some((t) => t.startsWith(w))) s += 1.5;
      else {
        ok = false;
        break;
      }
    }
    if (!ok) continue;
    if (r.title === phrase) s += 8;
    else if (r.title.startsWith(phrase)) s += 4;
    else if (r.title.includes(phrase)) s += 2;
    s += r.k === 'Synastry' && wantsSynastry ? 2 : KIND_WEIGHT[r.k];
    s -= r.title.length / 200;
    scored.push({ r, s });
  }
  return scored.sort((a, b) => b.s - a.s).map((x) => x.r);
}

let cache: Promise<Row[]> | null = null;
const loadIndex = () => {
  cache ??= fetch('/api/search')
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((list: SearchEntry[]) => prepare(list))
    .catch((e) => {
      cache = null;
      throw e;
    });
  return cache;
};

const SHOWN = 12;

export default function SiteSearch() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);

  // Ctrl K, Cmd K or "/" (outside a text field) opens the search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    button.current?.focus();
  }, []);

  return (
    <>
      <button ref={button} type="button" className="nm-header-search" aria-label="Search the site" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} onMouseEnter={() => void loadIndex().catch(() => {})}>
        <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.2" />
          <path d="m15.2 15.2 4.8 4.8" />
        </svg>
      </button>
      {/* Drawn at the page root: the header's blurred glass would otherwise hold the overlay inside it. */}
      {open && createPortal(<SearchDialog onClose={close} />, document.querySelector('.nm-root') ?? document.body)}
    </>
  );
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [q, setQ] = useState('');
  const [rows, setRows] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    input.current?.focus();
    loadIndex().then(setRows, () => setFailed(true));
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = before;
    };
  }, []);

  const found = useMemo(() => (rows && q.trim() ? search(rows, q) : []), [rows, q]);
  const shown: { t: string; u: string; k: SearchKind }[] = q.trim() ? found.slice(0, SHOWN) : SUGGESTED;

  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const go = (u: string) => {
    onClose();
    router.push(u);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (shown.length ? (a + 1) % shown.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (shown.length ? (a - 1 + shown.length) % shown.length : 0));
    } else if (e.key === 'Enter' && shown[active]) {
      e.preventDefault();
      go(shown[active].u);
    } else if (e.key === 'Tab') {
      // Keep focus inside the box: the field and the results are reached with the arrows.
      e.preventDefault();
    }
  };

  const status = !q.trim() ? 'Suggested pages' : !rows ? (failed ? 'Search could not load. Try again in a moment.' : 'Loading…') : found.length ? `${found.length} result${found.length === 1 ? '' : 's'}${found.length > SHOWN ? `, top ${SHOWN} shown` : ''}` : `Nothing found for “${q.trim()}”`;

  return (
    <div className="nm-search" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="nm-search-box" role="dialog" aria-modal="true" aria-label="Search the site" onKeyDown={onKey}>
        <div className="nm-search-field">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.2" />
            <path d="m15.2 15.2 4.8 4.8" />
          </svg>
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search signs, placements, aspects, tools"
            aria-label="Search"
            role="combobox"
            aria-expanded={shown.length > 0}
            aria-controls={`${id}-list`}
            aria-activedescendant={shown.length ? `${id}-${active}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="go"
          />
          <button type="button" className="nm-search-close" onClick={onClose} aria-label="Close search">
            Esc
          </button>
        </div>
        <p className="nm-search-status" aria-live="polite">
          {status}
        </p>
        <ul ref={list} id={`${id}-list`} role="listbox" className="nm-search-list" aria-label="Results">
          {shown.map((r, i) => (
            <li
              key={r.u}
              id={`${id}-${i}`}
              data-i={i}
              role="option"
              aria-selected={i === active}
              className="nm-search-item"
              onMouseMove={() => i !== active && setActive(i)}
              onClick={() => go(r.u)}
            >
              <span className="nm-search-title">{r.t}</span>
              <span className="nm-search-kind">{KIND_LABEL[r.k]}</span>
            </li>
          ))}
        </ul>
        {!q.trim() && <p className="nm-search-hint">Try “venus trine mars”, “scorpio rising” or “moon in the 4th house”.</p>}
      </div>
    </div>
  );
}
