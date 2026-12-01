import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import Stipple from '@/components/Stipple';
import { BODIES, ELEMENT_COLORS, SIGNS, type BodyKey } from '@/lib/astro/constants';
import { POINT_INFO } from '@/lib/astro/interpretations';
import { pointColor } from '@/lib/astro/points';
import { DIGNITY_TEXT, STAY, dignity } from '@/lib/placements/facts';
import { famousWith } from '@/lib/placements/famous';
import { PLACEMENT_COPY } from '@/lib/placements/copy';
import type { SideCopy } from '@/lib/placements/types';
import { PRODUCTS, price } from '@/lib/reports/products';
import { SIGN_FACTS } from '@/lib/zodiac/signs';
import Toc from '../../zodiac/_sign/Toc';
import z from '../../zodiac/_sign/zodiac.module.css';
import Checker from './Checker';
import NextVisits from './NextVisits';
import s from './placement.module.css';

/*
 * One page per placement ("Moon in Scorpio"), each in its own plain folder (astrology/moon-in-scorpio),
 * laid out like a tarot card meaning page: keywords, description, the placement at its best and under
 * strain (each with love, career, money, feelings and actions), a cheat sheet and quick navigation.
 */

const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
const UPDATED = '1 December 2026';

function parts(slug: string) {
  const copy = PLACEMENT_COPY[slug];
  if (!copy) return null;
  const body = BODIES.find((b) => b.key === copy.body)!;
  const sign = SIGN_FACTS.find((f) => f.key === copy.sign)!;
  return { copy, body, sign, title: `${body.name} in ${sign.name}` };
}

export function placementMetadata(slug: string): Metadata {
  const p = parts(slug);
  if (!p) return {};
  const title = `${p.title} Meaning: Love, Career, Strengths and Challenges`;
  const description = `${p.title}: ${p.copy.essence} What it means at its best and under strain, in love, work and money, with famous people and dates.`;
  return {
    title: { absolute: `${title} · Astronomads` },
    description,
    alternates: { canonical: `/astrology/${slug}` },
    openGraph: { title, description, url: `/astrology/${slug}`, type: 'article' },
    twitter: { card: 'summary', title, description },
  };
}

function Side({ id, label, title, side }: { id: string; label: string; title: string; side: SideCopy }) {
  const subs: [string, string, string[]][] = [
    ['love', `${label} love meaning`, side.love],
    ['career', `${label} career meaning`, side.career],
    ['money', `${label} money meaning`, side.money],
    ['feelings', `${title} as feelings`, side.feelings],
    ['actions', `${title} as actions`, side.actions],
  ];
  return (
    <>
      {side.overview.map((p, i) => (
        <p key={i} className={z.para}>
          {p}
        </p>
      ))}
      <ul className={s.lines}>
        <li>
          <strong>Love</strong>
          {side.lines.love}
        </li>
        <li>
          <strong>Career</strong>
          {side.lines.career}
        </li>
        <li>
          <strong>Money</strong>
          {side.lines.money}
        </li>
      </ul>
      {subs.map(([key, heading, paras]) => (
        <div key={key}>
          <h3 id={`${id}-${key}`} className={s.sub}>
            {heading}
          </h3>
          {paras.map((p, i) => (
            <p key={i} className={z.para}>
              {p}
            </p>
          ))}
        </div>
      ))}
    </>
  );
}

export default function PlacementPage({ slug }: { slug: string }) {
  const p = parts(slug);
  if (!p) notFound();
  const { copy, body, sign, title } = p;
  const color = ELEMENT_COLORS[sign.element];
  const dig = dignity(body.key, sign.index);
  const famous = famousWith(body.key, sign.index);
  const site = process.env.SITE_URL || 'https://astronomads.com';
  const toc = [
    { id: 'keywords', title: `${title} keywords` },
    { id: 'description', title: `${title} description` },
    { id: 'check', title: `Is your ${body.name} in ${sign.name}?` },
    { id: 'best', title: `${title} at its best` },
    { id: 'strained', title: `${title} under strain` },
    { id: 'growth', title: `Working with ${title}` },
    { id: 'cheat-sheet', title: `${title} cheat sheet` },
    { id: 'dates', title: `When is the ${body.name} in ${sign.name}?` },
    ...(famous.length ? [{ id: 'famous', title: `Famous people with ${title}` }] : []),
    { id: 'faq', title: 'Questions' },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${title} meaning`,
      description: copy.essence,
      dateModified: '2026-12-01',
      author: { '@type': 'Organization', name: 'Astronomads', url: site },
      publisher: { '@type': 'Organization', name: 'Astronomads', url: site },
      mainEntityOfPage: `${site}/astrology/${slug}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site },
        { '@type': 'ListItem', position: 2, name: 'Astrology', item: `${site}/astrology` },
        { '@type': 'ListItem', position: 3, name: title, item: `${site}/astrology/${slug}` },
      ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: copy.faq.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })) },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      {/* Hero */}
      <section className={`nm-section nm-void ${z.hero}`}>
        <Stipple kind="field" tone="astral" className={z.heroField} />
        <div className={`nm-bracket ${z.heroFrame}`}>
          <nav className={z.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/astrology">Astrology</Link> <span aria-hidden="true">/</span> <span aria-current="page">{title}</span>
          </nav>
          <div className={s.heroGrid}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <p className="nm-label" style={{ margin: 0 }}>
                {body.name} · {sign.name} · {cap(sign.element)} · {cap(sign.mode)}
              </p>
              <h1 className={`${s.title} fade-up`}>{title} meaning</h1>
              <p className={s.essence}>{copy.essence}</p>
              <p className={s.byline}>By Astronomads · Updated {UPDATED}</p>
            </div>
            <div className={s.art} aria-hidden="true">
              <Glyph3D name={body.key} size={120} color={pointColor(body.key)} ground="dark" />
              <span className={s.plus}>in</span>
              <Glyph name={sign.key as SignKey} size={120} color={color} weight={1.4} />
            </div>
          </div>
          <dl className={z.facts}>
            <div>
              <dt>Planet</dt>
              <dd>{body.name}</dd>
            </div>
            <div>
              <dt>Sign</dt>
              <dd>{sign.name}</dd>
            </div>
            <div>
              <dt>Element</dt>
              <dd>
                <span className={z.dot} style={{ background: color }} /> {cap(sign.element)}
              </dd>
            </div>
            <div>
              <dt>Mode</dt>
              <dd>{cap(sign.mode)}</dd>
            </div>
            <div>
              <dt>Sign ruler</dt>
              <dd>
                {sign.ruler}
                {sign.modernRuler ? `, ${sign.modernRuler}` : ''}
              </dd>
            </div>
            <div>
              <dt>Dignity</dt>
              <dd>{cap(dig)}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* The read */}
      <section className={`nm-section nm-marble ${z.read}`} style={{ ['--sign' as string]: color }}>
        <div className={z.readGrid}>
          <aside className={z.tocCol}>
            <Toc items={toc} />
          </aside>
          <article className={z.article}>
            <p className={z.intro}>{copy.intro}</p>

            <h2 id="keywords" className={z.sectionTitle}>
              {title} keywords
            </h2>
            <div className={s.kw}>
              <div className={s.kwCol}>
                <p className={s.kwLabel}>
                  <span style={{ background: 'var(--asp-ease)' }} /> At its best
                </p>
                <ul className={s.kwList}>
                  {copy.keywords.best.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
              <div className={s.kwCol}>
                <p className={s.kwLabel}>
                  <span style={{ background: 'var(--asp-hard)' }} /> Under strain
                </p>
                <ul className={s.kwList}>
                  {copy.keywords.strained.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className={s.dignity}>
              {body.name} in {sign.name}: {DIGNITY_TEXT[dig]} The {body.name} stays in each sign for {STAY[body.key]}.
            </p>

            <h2 id="description" className={z.sectionTitle}>
              {title} description
            </h2>
            {copy.description.map((x, i) => (
              <p key={i} className={z.para}>
                {x}
              </p>
            ))}

            <div id="check" className={`${s.promo} ${s.promoLight}`} style={{ scrollMarginTop: 100 }}>
              <p className="nm-label">Your chart</p>
              <h2 className={s.promoTitle}>
                Is your {body.name} in {sign.name}?
              </h2>
              <Checker body={body.key} sign={sign.index} bodyName={body.name} written={SIGNS.map((sg) => Boolean(PLACEMENT_COPY[`${body.key}-in-${sg.key}`]))} />
            </div>

            <h2 id="best" className={z.sectionTitle}>
              {title} at its best
            </h2>
            <Side id="best" label={`${title}`} title={title} side={copy.best} />

            <blockquote className={z.quote}>
              <Glyph name={sign.key as SignKey} size={26} color={color} weight={1.8} />
              <p>{copy.quote}</p>
            </blockquote>

            <div className={s.promo}>
              <p className="nm-label">Go deeper</p>
              <p className={s.promoTitle}>Your whole chart, in one long read</p>
              <p className={s.promoText}>
                The {PRODUCTS.portrait.name} explains every planet, point and aspect in your own chart, {body.name} included. Preview yours free.
              </p>
              <div className={s.promoRow}>
                <Link href="/reports/portrait" className="nm-btn nm-btn-primary">
                  Preview yours · {price(PRODUCTS.portrait)}
                </Link>
                <Link href="/services/astrology" className="nm-btn nm-btn-glass">
                  Ask an astrologer
                </Link>
              </div>
            </div>

            <h2 id="strained" className={z.sectionTitle}>
              {title} under strain
            </h2>
            <Side id="strained" label={`Strained ${title}`} title={`Strained ${title}`} side={copy.strained} />

            <h2 id="growth" className={z.sectionTitle}>
              Working with {title}
            </h2>
            {copy.growth.map((x, i) => (
              <p key={i} className={z.para}>
                {x}
              </p>
            ))}

            <h2 id="cheat-sheet" className={z.sectionTitle}>
              {title} cheat sheet
            </h2>
            <div className={s.sheet}>
              <div className={s.sheetArt}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <Glyph3D name={body.key} size={56} color={pointColor(body.key)} ground="dark" />
                  <Glyph name={sign.key as SignKey} size={56} color={color} weight={1.6} />
                </div>
                <span className={s.sheetName}>{title}</span>
              </div>
              <dl>
                <div>
                  <dt>{body.name} rules</dt>
                  <dd>{POINT_INFO[body.key].role}</dd>
                </div>
                <div>
                  <dt>{sign.name} style</dt>
                  <dd>{sign.keywords.slice(0, 3).join(', ')}</dd>
                </div>
                <div>
                  <dt>At its best</dt>
                  <dd>{copy.keywords.best.slice(0, 3).join(', ')}</dd>
                </div>
                <div>
                  <dt>Under strain</dt>
                  <dd>{copy.keywords.strained.slice(0, 3).join(', ')}</dd>
                </div>
                <div>
                  <dt>In love</dt>
                  <dd>{copy.best.lines.love}</dd>
                </div>
                <div>
                  <dt>At work</dt>
                  <dd>{copy.best.lines.career}</dd>
                </div>
                <div>
                  <dt>Dignity</dt>
                  <dd>{cap(dig)}</dd>
                </div>
                <div>
                  <dt>Element, mode</dt>
                  <dd>
                    {cap(sign.element)}, {sign.mode}
                  </dd>
                </div>
              </dl>
            </div>

            <h2 id="dates" className={z.sectionTitle}>
              When is the {body.name} in {sign.name}?
            </h2>
            <p className={z.para}>
              The {body.name} spends {STAY[body.key]} in each sign. These are its next visits to {sign.name}, worked out from the live sky (times in UTC).
            </p>
            <NextVisits body={body.key} sign={sign.index} bodyName={body.name} />
          </article>
        </div>
      </section>

      {famous.length > 0 && (
        <section id="famous" className={`nm-section nm-marble ${z.famous}`}>
          <p className="nm-label">Famous people</p>
          <h2 className="nm-title">Famous people with {title}</h2>
          <ol className={z.famousGrid}>
            {famous.map((x, i) => (
              <li key={x.name} className={z.person}>
                <span className={z.rank}>{String(i + 1).padStart(2, '0')}</span>
                <a href={x.wiki} target="_blank" rel="noreferrer" className={z.personName}>
                  {x.name}
                </a>
                <span className={z.personMeta}>{x.occupation}</span>
                <span className={z.personMeta}>
                  Born {new Date(`${x.date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} · {body.name} about {Math.floor(x.lon % 30)}° {sign.name}
                </span>
              </li>
            ))}
          </ol>
          <p className={z.credit}>
            Famous people from Pantheon by Datawheel (CC BY-SA 4.0), positions by Astronomads. Only people whose {body.name} stayed in {sign.name} for their whole birth day are listed, since most birth times are unknown.
          </p>
        </section>
      )}

      <section id="faq" className={`nm-section nm-marble ${z.faq}`}>
        <p className="nm-label">Questions</p>
        <h2 className="nm-title">{title} questions</h2>
        <div className={z.faqList}>
          {copy.faq.map((q) => (
            <details key={q.q} className={z.faqItem}>
              <summary>{q.q}</summary>
              <p>{q.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Quick navigation */}
      <section className={`nm-section nm-void ${z.all}`}>
        <div className={s.nav}>
          <div>
            <h2 className={s.navTitle}>{body.name} in every sign</h2>
            <PlacementList items={SIGNS.map((sg) => ({ body: body.key, sign: sg.key as SignKey }))} current={slug} label={(x) => `${body.name} in ${SIGN_FACTS.find((f) => f.key === x.sign)!.name}`} glyph={(x) => <Glyph name={x.sign} size={18} color={ELEMENT_COLORS[SIGN_FACTS.find((f) => f.key === x.sign)!.element]} weight={1.8} />} />
          </div>
          <div>
            <h2 className={s.navTitle}>Every planet in {sign.name}</h2>
            <PlacementList items={BODIES.map((b) => ({ body: b.key, sign: sign.key as SignKey }))} current={slug} label={(x) => `${BODIES.find((b) => b.key === x.body)!.name} in ${sign.name}`} glyph={(x) => <Glyph3D name={x.body} size={18} color={pointColor(x.body)} ground="dark" />} />
          </div>
        </div>
      </section>

      {/* Products */}
      <section className={`nm-section nm-marble ${z.faq}`}>
        <p className="nm-label">Shop</p>
        <h2 className="nm-title">Readings for your own chart</h2>
        <div className={s.products}>
          {Object.values(PRODUCTS).map((x) => (
            <Link key={x.key} href={`/reports/${x.key}`} className={s.product}>
              <span className="nm-label" style={{ margin: 0 }}>
                {x.people === 1 ? 'One person' : 'Two people'}
              </span>
              <span className={s.productName}>{x.name}</span>
              <span className={s.productText}>{x.tagline}</span>
              <span className={s.productPrice}>{price(x)}</span>
            </Link>
          ))}
          <Link href="/services/astrology" className={s.product}>
            <span className="nm-label" style={{ margin: 0 }}>
              Live
            </span>
            <span className={s.productName}>Talk to an astrologer</span>
            <span className={s.productText}>Book a reading of your chart by video, phone, chat or in writing.</span>
            <span className={s.productPrice}>Browse astrologers</span>
          </Link>
        </div>
      </section>
    </>
  );
}

type Item = { body: BodyKey; sign: SignKey };
function PlacementList({ items, current, label, glyph }: { items: Item[]; current: string; label: (x: Item) => string; glyph: (x: Item) => React.ReactNode }) {
  return (
    <ul className={s.navList}>
      {items.map((x) => {
        const slug = `${x.body}-in-${x.sign}`;
        const written = Boolean(PLACEMENT_COPY[slug]);
        return (
          <li key={slug}>
            {slug === current ? (
              <span aria-current="page">
                {glyph(x)} {label(x)}
              </span>
            ) : written ? (
              <Link href={`/astrology/${slug}`}>
                {glyph(x)} {label(x)}
              </Link>
            ) : (
              <span>
                {glyph(x)} {label(x)}
                <span className={s.soon}>Soon</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
