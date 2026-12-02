'use client';

import Link from 'next/link';
import type { SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { SIGNS } from '@/lib/astro/constants';
import { money } from '@/lib/shop/catalog';
import { FORMATS, KINDS, type Reader, type SessionFormat } from '@/lib/services/readers';
import r from './readers.module.css';

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** Small line icons for the ways a reader meets clients, and a few for the page. */
export function Icon({ name, title }: { name: SessionFormat | 'check' | 'lock' | 'star' | 'search' | 'question' | 'card' | 'mail' | 'shield' | 'tag' | 'heart'; title?: string }) {
  const paths: Record<string, React.ReactNode> = {
    video: (
      <>
        <rect x="3" y="6" width="13" height="12" rx="2.5" />
        <path d="m16 10 5-3v10l-5-3" />
      </>
    ),
    phone: <path d="M6.6 3.5h2.6l1.4 4.2-2 1.4a12 12 0 0 0 6.3 6.3l1.4-2 4.2 1.4v2.6a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />,
    chat: <path d="M4 5.5h16v10H9.5L5 19.5v-4H4z" />,
    written: (
      <>
        <path d="M6 3.5h9l3 3v14H6z" />
        <path d="M9 10h6M9 13.5h6M9 17h4" />
      </>
    ),
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
    lock: (
      <>
        <rect x="5" y="10.5" width="14" height="10" rx="2" />
        <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
      </>
    ),
    star: <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8L3.5 9.7l5.9-.8z" />,
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6" />
        <path d="m15 15 5 5" />
      </>
    ),
    question: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01" />
      </>
    ),
    card: (
      <>
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18M7 15h4" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5.5" width="18" height="13" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3.5 19 6v6c0 4.2-3 7.4-7 8.5-4-1.1-7-4.3-7-8.5V6z" />
        <path d="m8.8 12 2.2 2.2 4.2-4.4" />
      </>
    ),
    tag: (
      <>
        <path d="M3.5 12V4.5H11l9.5 9.5-7.5 7.5z" />
        <circle cx="7.8" cy="8.8" r="1.3" />
      </>
    ),
    heart: <path d="M12 19.5s-7.5-4.4-7.5-10a4.2 4.2 0 0 1 7.5-2.6 4.2 4.2 0 0 1 7.5 2.6c0 5.6-7.5 10-7.5 10Z" />,
  };
  return (
    <svg viewBox="0 0 24 24" {...stroke} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {paths[name]}
    </svg>
  );
}

/** What each way of meeting is like, for clients choosing. */
export const FORMAT_LINE: Record<SessionFormat, (minutes: number) => string> = {
  video: (n) => `Face to face on a video call, ${n} minutes`,
  phone: (n) => `A phone call, ${n} minutes`,
  chat: (n) => `Typed back and forth in real time, ${n} minutes`,
  written: () => 'A full reading written for you and sent by email',
};

/** The portrait: the reader's photo, or their initials on the element photograph of their craft. */
export function Portrait({ reader, size = 'card', photoSrc }: { reader: Reader; size?: 'card' | 'big'; photoSrc?: string }) {
  const element = reader.kind === 'tarot' ? 'water' : 'air';
  return (
    <div className={r.portrait} style={{ ['--tint' as string]: `var(--el-${element})` }}>
      {photoSrc || reader.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photoSrc ?? `/api/readers/photo?r=${reader.slug}`} alt={`${reader.name}, ${KINDS[reader.kind].title.toLowerCase()}`} loading="lazy" />
      ) : (
        <>
          <span className={r.plate} style={{ backgroundImage: `url(/plates/${element}.webp)` }} />
          <span className={r.plateTint} />
          <span className={r.monogram} aria-hidden="true">
            {initials(reader.name).split('').join('·')}
          </span>
        </>
      )}
      <span className={r.shade} />
      <span className={r.badges}>
        <span className={r.badge}>
          <Icon name="shield" /> Verified
        </span>
        {reader.founding && <span className={`${r.badge} ${r.badgePeak}`}>Founding reader</span>}
      </span>
      {reader.sign !== null && (
        <span className={r.signMark} title={`${SIGNS[reader.sign].name} Sun`}>
          <Glyph3D name={SIGNS[reader.sign].key as SignKey} size={26} color={`var(--el-${SIGNS[reader.sign].element})`} ground="light" />
        </span>
      )}
      {size === 'card' && (
        <span className={r.portraitFoot}>
          <p className={r.name}>{reader.name}</p>
          <p className={r.kindLine}>
            {KINDS[reader.kind].title} · {reader.years} {reader.years === 1 ? 'year' : 'years'}
          </p>
        </span>
      )}
    </div>
  );
}

export function ReaderCard({ reader, href = true, photoSrc }: { reader: Reader; href?: boolean; photoSrc?: string }) {
  const inner = (
    <>
      <Portrait reader={reader} photoSrc={photoSrc} />
      <div className={r.body}>
        <p className={r.headline}>{reader.headline}</p>
        <ul className={r.chips}>
          {reader.specialties.slice(0, 3).map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <div className={r.foot}>
          <span className={r.formats}>
            {reader.formats.map((f) => (
              <Icon key={f} name={f} title={FORMATS[f]} />
            ))}
          </span>
          <span className={r.price}>
            {money(reader.price)}
            <small>{reader.formats.length === 1 && reader.formats[0] === 'written' ? 'written' : `${reader.minutes} min`}</small>
          </span>
        </div>
      </div>
    </>
  );
  return href ? (
    <Link href={`/services/reader?r=${reader.slug}`} className={r.card} aria-label={`${reader.name}, ${KINDS[reader.kind].title.toLowerCase()}, ${money(reader.price)}`}>
      {inner}
    </Link>
  ) : (
    <div className={r.card}>{inner}</div>
  );
}
