import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Glyph } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import Stipple from '@/components/Stipple';
import FACES from '@/data/faces.json';
import STATS from '@/data/aspect-stats.json';
import { ASPECT_COPY } from '@/lib/aspects/copy';
import { canListFamous, famousWithAspect } from '@/lib/aspects/famous';
import { ASPS, ASP_POINTS, aspMeta, aspPoint, aspectSlug, aspectTitle, houseGroups, signGroups, type AspKind, type AspPoint } from '@/lib/aspects/meta';
import type { AspectCopy, SynastrySide } from '@/lib/aspects/types';
import type { SideCopy } from '@/lib/placements/types';
import { PRODUCTS, price } from '@/lib/reports/products';
import Toc from '../../zodiac/_sign/Toc';
import z from '../../zodiac/_sign/zodiac.module.css';
import Motion from '../_placement/Motion';
import s from '../_placement/placement.module.css';
import { LineIcon, Scene, type SceneKind, type Theme } from '../_placement/Scenes';
import v from '../_placement/scenes.module.css';
import a from './aspect.module.css';
import AspectDial from './AspectDial';
import { GROUP_LEAD, HouseGroups, SignGroups } from './AspectGroups';

/*
 * One page per aspect ("Venus Trine Mars", "Venus Trine Mars in Synastry"), each in its own plain folder, laid
 * out like the placement pages: keywords on tarot cards, a description with the aspect drawn on a dial, the aspect
 * at its best and under strain, working with it, a cheat sheet, famous people born with it, questions and quick
 * links. Aspects that can never form in one chart get a short page that says why.
 */

const UPDATED = '2 December 2026';
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
const pct = (x: number) => (x >= 0.1 ? `${Math.round(x * 100)}%` : `${(x * 100).toFixed(1)}%`);
type Stats = typeof STATS & { history: Record<string, Record<string, [number, number][]>>; widest: Record<string, number> };
const ST = STATS as Stats;

function parts(slug: string) {
  const copy = ASPECT_COPY[slug];
  if (!copy) return null;
  const kind: AspKind = copy.kind === 'synastry' ? 'synastry' : 'natal';
  return { copy, kind, A: aspPoint(copy.a), B: aspPoint(copy.b), m: aspMeta(copy.aspect), title: aspectTitle(kind, copy.a, copy.aspect, copy.b) };
}

export function aspectMetadata(slug: string): Metadata {
  const p = parts(slug);
  if (!p) return {};
  const title =
    p.copy.kind === 'never' ? `${p.title}: Can It Happen in a Birth Chart?` : p.copy.kind === 'synastry' ? `${p.title}: Attraction, Friendship and Conflict` : `${p.title} Meaning: Love, Career, Strengths and Challenges`;
  const description = `${p.title}: ${p.copy.essence}`;
  return {
    title: { absolute: `${title} · Astronomads` },
    description,
    alternates: { canonical: `/astrology/${slug}` },
    openGraph: { title, description, url: `/astrology/${slug}`, type: 'article' },
    twitter: { card: 'summary', title, description },
  };
}

/** "How common" for natal pages: the share of births, the years a slow pair was in aspect, or what it takes to know. */
function howCommon(x: AspPoint, y: AspPoint, aspect: string): [string, string] {
  const key = `${x}|${y}`;
  const share = (ST.share as Record<string, Record<string, number>>)[key]?.[aspect];
  if (share === undefined) return x === 'chiron' || y === 'chiron' ? ['Chiron', 'Shared by everyone born within months'] : ['Needs', 'An exact birth time'];
  if (share > 0) return ['How common', `${pct(share)} of births`];
  const spans = ST.history[key]?.[aspect] ?? [];
  const past = spans.filter(([, b]) => b <= 2026).pop();
  const next = spans.find(([s0]) => s0 > 2026);
  return ['Last and next', [past && `${past[0]} to ${past[1]}`, next && `${next[0]} to ${next[1]}`].filter(Boolean).join('; ')];
}

function Paras({ items, reveal = false }: { items: string[]; reveal?: boolean }) {
  return (
    <>
      {items.map((p, i) => (
        <p key={i} className={`${z.para} ${reveal ? v.reveal : ''}`} data-reveal={reveal || undefined}>
          {p}
        </p>
      ))}
    </>
  );
}

function Lines({ items, color }: { items: [string, string][]; color: string }) {
  return (
    <ul className={`${s.lines} ${v.reveal}`} data-reveal style={{ ['--el' as string]: color }}>
      {items.map(([k, t], i) => (
        <li key={k}>
          <LineIcon kind={(['love', 'career', 'money'] as const)[i]} />
          <strong>{k}</strong>
          {t}
        </li>
      ))}
    </ul>
  );
}

function NatalSide({ id, title, side, theme, strained = false }: { id: string; title: string; side: SideCopy; theme: Theme; strained?: boolean }) {
  const subs: [SceneKind, string, string[]][] = [
    ['love', `${title} in love`, side.love],
    ['career', `${title} at work`, side.career],
    ['money', `${title} and money`, side.money],
    ['feelings', `${title} as feelings`, side.feelings],
    ['actions', `${title} as actions`, side.actions],
  ];
  return (
    <>
      <Paras items={side.overview} />
      <Lines
        color={theme.color}
        items={[
          ['Love', side.lines.love],
          ['Career', side.lines.career],
          ['Money', side.lines.money],
        ]}
      />
      {subs.map(([key, heading, paras]) => (
        <div key={key} className={v.reveal} data-reveal>
          <h3 id={`${id}-${key}`} className={s.sub}>
            {heading}
          </h3>
          <Scene kind={key} theme={theme} strained={strained} label={heading} />
          <Paras items={paras} />
        </div>
      ))}
    </>
  );
}

function SynSide({ id, title, side, theme, A, B, strained = false }: { id: string; title: string; side: SynastrySide; theme: Theme; A: string; B: string; strained?: boolean }) {
  const subs: [SceneKind, string, string, string[]][] = [
    ['love', 'Attraction', `${title}: attraction`, side.attraction],
    ['feelings', 'Friendship', `${title}: friendship`, side.friendship],
    ['actions', 'Fights', `${title}: fights and making up`, side.conflict],
    ['career', 'The long run', `${title}: the long run`, side.longRun],
  ];
  return (
    <>
      <Paras items={side.overview} />
      <Lines
        color={theme.color}
        items={[
          ['Attraction', side.lines.attraction],
          ['Friendship', side.lines.friendship],
          ['Conflict', side.lines.conflict],
        ]}
      />
      {subs.map(([key, section, heading, paras]) => (
        <div key={key} className={v.reveal} data-reveal>
          <h3 id={`${id}-${key}`} className={s.sub}>
            {heading}
          </h3>
          <Scene kind={key} theme={theme} strained={strained} label={heading} section={section} />
          <Paras items={paras} />
        </div>
      ))}
      <div className={v.reveal} data-reveal>
        <Scene kind="money" theme={theme} strained={strained} label={`How ${title} feels for each person`} section="Each person" />
        <h3 id={`${id}-a`} className={s.sub}>
          For the {A} person
        </h3>
        <Paras items={side.forA} />
        <h3 id={`${id}-b`} className={s.sub}>
          For the {B} person
        </h3>
        <Paras items={side.forB} />
      </div>
    </>
  );
}

type Item = { slug: string; label: string; glyph: ReactNode };
function NavList({ items, current }: { items: Item[]; current: string }) {
  return (
    <ul className={s.navList}>
      {items.map((x) => (
        <li key={x.slug}>
          {x.slug === current ? (
            <span aria-current="page">
              {x.glyph} {x.label}
            </span>
          ) : ASPECT_COPY[x.slug] ? (
            <Link href={`/astrology/${x.slug}`}>
              {x.glyph} {x.label}
            </Link>
          ) : (
            <span>
              {x.glyph} {x.label}
              <span className={s.soon}>Soon</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function AspectPage({ slug }: { slug: string }) {
  const p = parts(slug)!;
  const { copy, kind, A, B, m, title } = p;
  const site = process.env.SITE_URL || 'https://astronomads.com';
  const synastry = copy.kind === 'synastry';
  const never = copy.kind === 'never';
  const theme: Theme = {
    slug,
    title,
    point: A.key,
    pc: A.color,
    mark: { roman: '' },
    element: m.plate,
    color: m.color,
    elLight: `color-mix(in oklch, ${m.color}, white 38%)`,
    pcLight: `color-mix(in oklch, ${A.color}, white 12%)`,
    pair: { b: B.key, pcB: B.color, aspect: m.glyph, color: m.color, dashed: m.key === 'sextile' },
  };
  const key = `${copy.a}|${copy.b}`;
  const widest: [number, number] | undefined = never ? (copy.a === 'asc' ? (ST.ascMcRange as [number, number]) : [0, ST.widest[key]]) : undefined;
  const facts: [string, ReactNode][] = never
    ? [
        ['Points', `${A.name} and ${B.name}`],
        ['Aspect', `${m.name}, ${m.angle}°`],
        [copy.a === 'asc' ? 'Range' : 'Widest gap', copy.a === 'asc' ? `${widest![0]}° to ${widest![1]}° apart` : `About ${Math.round(widest![1])}°`],
        ['In one chart', 'Never'],
        ['Between two charts', A.synastry && B.synastry ? 'Yes, in synastry' : 'Yes'],
      ]
    : [
        ['Points', synastry ? `Your ${A.name}, their ${B.name}` : `${A.name} and ${B.name}`],
        ['Aspect', m.name],
        ['Angle', `${m.angle}°`],
        ['Orb', `${m.orb}°`],
        ['Nature', m.nature],
        synastry ? ['Needs', copy.a === 'asc' || copy.b === 'asc' || copy.a === 'moon' ? 'Both birth dates and times' : 'Both birth dates'] : howCommon(copy.a, copy.b, copy.aspect),
      ];
  const famous = copy.kind === 'natal' && canListFamous(copy.a, copy.b) ? famousWithAspect(copy.a, copy.b, copy.aspect) : [];
  const note = never
    ? ''
    : synastry
      ? `Astronomads counts a ${m.name.toLowerCase()} between two charts when one person's ${A.name} and the other's ${B.name} sit ${m.angle}° apart, give or take ${m.orb}°. It works the same way round: your ${B.name} to their ${A.name} tells the other half of the story.`
      : `Astronomads counts a ${m.name.toLowerCase()} when the ${A.name} and ${B.name} sit ${m.angle}° apart, give or take ${m.orb}°. The closer to exact, the louder it speaks.`;

  const sg = never ? null : signGroups(copy.aspect);
  const hg = never ? null : houseGroups(kind, copy.a, copy.b, copy.aspect);
  const toc = never
    ? [
        { id: 'why', title: `Why ${title} never forms` },
        { id: 'instead', title: 'What to read instead' },
        { id: 'faq', title: 'Questions' },
      ]
    : [
        { id: 'keywords', title: `${title} keywords` },
        { id: 'description', title: `${title} description` },
        ...(sg && copy.bySign?.length ? [{ id: 'by-sign', title: `${title} ${sg.heading}` }] : []),
        ...(hg && copy.byHouse?.length ? [{ id: 'by-house', title: `${title} ${hg.heading}` }] : []),
        { id: 'best', title: `${title} at its best` },
        { id: 'strained', title: `${title} under strain` },
        { id: 'growth', title: `Working with ${title}` },
        { id: 'cheat-sheet', title: `${title} cheat sheet` },
        ...(famous.length ? [{ id: 'famous', title: `Famous people with ${title}` }] : []),
        { id: 'faq', title: 'Questions' },
      ];
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: `${title} meaning`, description: copy.essence, dateModified: '2026-12-02', author: { '@type': 'Organization', name: 'Astronomads', url: site }, publisher: { '@type': 'Organization', name: 'Astronomads', url: site }, mainEntityOfPage: `${site}/astrology/${slug}` },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site },
        { '@type': 'ListItem', position: 2, name: 'Astrology', item: `${site}/astrology` },
        { '@type': 'ListItem', position: 3, name: 'Aspects', item: `${site}/astrology/aspects` },
        { '@type': 'ListItem', position: 4, name: title, item: `${site}/astrology/${slug}` },
      ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: copy.faq.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })) },
  ];
  const pairKind: AspKind = never ? 'natal' : kind;
  const others = ASP_POINTS.filter((x) => x.key !== copy.a && (pairKind === 'natal' || x.synastry));
  const synSlug = A.synastry && B.synastry ? aspectSlug('synastry', copy.a, copy.aspect, copy.b) : null;
  const natalSlug = aspectSlug('natal', copy.a, copy.aspect, copy.b);
  const product = synastry ? PRODUCTS.synastry : PRODUCTS.portrait;

  return (
    <>
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      {/* Hero */}
      <section className={`nm-section nm-void ${z.hero}`}>
        <Stipple kind="field" tone="astral" className={z.heroField} />
        <div className={`nm-bracket ${z.heroFrame}`}>
          <nav className={z.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/astrology">Astrology</Link> <span aria-hidden="true">/</span> <Link href="/astrology/aspects">Aspects</Link> <span aria-hidden="true">/</span> <span aria-current="page">{title}</span>
          </nav>
          <div className={s.heroGrid}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <p className="nm-label" style={{ margin: 0 }}>
                {synastry ? 'Synastry' : 'Natal'} · {m.name} · {m.angle}° · {m.nature}
              </p>
              <h1 className={`${s.title} fade-up`}>{never ? title : `${title} meaning`}</h1>
              <p className={s.essence}>{copy.essence}</p>
              <p className={s.byline}>By Astronomads · Updated {UPDATED}</p>
            </div>
            <div className={s.heroArt}>
              <AspectDial kind={copy.kind} a={copy.a} b={copy.b} aspect={copy.aspect} widest={widest} />
            </div>
          </div>
          <dl className={z.facts}>
            {facts.map(([dt, dd]) => (
              <div key={dt}>
                <dt>{dt}</dt>
                <dd>{dd}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The read */}
      <section className={`nm-section nm-marble ${z.read}`} style={{ ['--sign' as string]: m.color }}>
        <div className={z.readGrid}>
          <aside className={z.tocCol}>
            <Toc items={toc} />
          </aside>
          <article className={z.article}>
            <p className={z.intro}>{copy.intro}</p>

            {copy.kind === 'never' ? (
              <>
                <h2 id="why" className={z.sectionTitle}>
                  Why {title} never forms
                </h2>
                <div data-reveal className={v.reveal}>
                  <AspectDial kind="never" a={copy.a} b={copy.b} aspect={copy.aspect} variant="detail" widest={widest} />
                </div>
                <Paras items={copy.why} reveal />
                <h2 id="instead" className={z.sectionTitle}>
                  What to read instead
                </h2>
                <Paras items={copy.instead} reveal />
              </>
            ) : (
              <>
                <h2 id="keywords" className={z.sectionTitle}>
                  {title} keywords
                </h2>
                <div className={s.deck} style={{ ['--el' as string]: m.color }}>
                  {(['best', 'strained'] as const).map((side) => (
                    <figure key={side} className={`${s.tarot} ${side === 'strained' ? s.reversed : ''}`} data-reveal>
                      <span className={s.tarotPhoto} style={{ backgroundImage: `url(/plates/${m.plate}.webp)` }} aria-hidden="true" />
                      <span className={s.tarotTint} aria-hidden="true" />
                      <span className={s.tarotSheen} aria-hidden="true" />
                      <span className={s.tarotTape} aria-hidden="true" />
                      <span className={s.tarotInner}>
                        <span className={s.tarotLabel}>{side === 'best' ? 'At its best' : 'Under strain'}</span>
                        <span className={s.tarotSigil} aria-hidden="true">
                          <Glyph3D name={A.key} size={40} color={A.color} ground="dark" />
                          <Glyph name={m.glyph} size={30} color={`color-mix(in oklch, ${m.color}, white 35%)`} weight={1.8} />
                          <Glyph3D name={B.key} size={40} color={B.color} ground="dark" />
                        </span>
                        <ul className={s.tarotWords}>
                          {copy.keywords[side].map((k, i) => (
                            <li key={k} style={{ transitionDelay: `${0.9 + i * 0.09}s` }}>
                              {k}
                            </li>
                          ))}
                        </ul>
                        <span className={s.tarotFoot}>
                          {side === 'best' ? 'Upright' : 'Reversed'} · {title}
                        </span>
                      </span>
                    </figure>
                  ))}
                </div>
                <p className={s.dignity}>{note}</p>

                <h2 id="description" className={z.sectionTitle}>
                  {title} description
                </h2>
                <div data-reveal className={v.reveal}>
                  <AspectDial kind={kind} a={copy.a} b={copy.b} aspect={copy.aspect} variant="detail" />
                </div>
                <Paras items={copy.description} reveal />

                {sg && copy.bySign?.length === sg.groups.length && (
                  <>
                    <h2 id="by-sign" className={z.sectionTitle}>
                      {title} {sg.heading}
                    </h2>
                    <p className={a.groupLead}>{GROUP_LEAD[m.key]}</p>
                    <SignGroups m={m} groups={sg.groups} texts={copy.bySign} />
                    {copy.outOfSign && (
                      <div className={`${a.outOfSign} ${v.reveal}`} data-reveal style={{ ['--asp' as string]: m.color }}>
                        <h3>Out of sign</h3>
                        <p>{copy.outOfSign}</p>
                      </div>
                    )}
                  </>
                )}
                {hg && copy.byHouse?.length === hg.groups.length && (
                  <>
                    <h2 id="by-house" className={z.sectionTitle}>
                      {title} {hg.heading}
                    </h2>
                    <p className={a.groupLead}>{GROUP_LEAD[`${m.key}-house`]}</p>
                    <HouseGroups m={m} groups={hg.groups} texts={copy.byHouse} />
                  </>
                )}

                <h2 id="best" className={z.sectionTitle}>
                  {title} at its best
                </h2>
                {copy.kind === 'natal' ? <NatalSide id="best" title={title} side={copy.best} theme={theme} /> : <SynSide id="best" title={title} side={copy.best} theme={theme} A={A.name} B={B.name} />}

                <blockquote className={`${z.quote} ${v.reveal}`} data-reveal>
                  <Glyph name={m.glyph} size={26} color={m.color} weight={1.8} />
                  <p>{copy.quote}</p>
                </blockquote>

                <div className={s.promo}>
                  <p className="nm-label">Go deeper</p>
                  <p className={s.promoTitle}>{synastry ? 'Every contact between your two charts' : 'Your whole chart, in one long read'}</p>
                  <p className={s.promoText}>
                    {synastry
                      ? `The ${product.name} reads every aspect between two charts, ${A.name} and ${B.name} included, with what it means for love, friendship and the long run.`
                      : `The ${product.name} explains every planet, point and aspect in your own chart, ${title} included if you have it.`}
                  </p>
                  <div className={s.promoRow}>
                    <Link href={`/reports/${product.key}`} className="nm-btn nm-btn-primary">
                      Get yours · {price(product)}
                    </Link>
                    <Link href={synastry ? '/compatibility' : '/services/astrology'} className="nm-btn nm-btn-glass">
                      {synastry ? 'Compare two charts free' : 'Ask an astrologer'}
                    </Link>
                  </div>
                </div>

                <h2 id="strained" className={z.sectionTitle}>
                  {title} under strain
                </h2>
                {copy.kind === 'natal' ? (
                  <NatalSide id="strained" title={`Strained ${title}`} side={copy.strained} theme={theme} strained />
                ) : (
                  <SynSide id="strained" title={`Strained ${title}`} side={copy.strained} theme={theme} A={A.name} B={B.name} strained />
                )}

                <h2 id="growth" className={z.sectionTitle}>
                  Working with {title}
                </h2>
                <Scene kind="growth" theme={theme} label={`Working with ${title}`} />
                <Paras items={copy.growth} reveal />

                <h2 id="cheat-sheet" className={z.sectionTitle}>
                  {title} cheat sheet
                </h2>
                <div className={`${s.sheet} ${v.card} ${v.reveal}`} data-reveal>
                  <div className={s.sheetArt}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <Glyph3D name={A.key} size={48} color={A.color} ground="dark" />
                      <Glyph name={m.glyph} size={36} color={m.color} weight={1.8} />
                      <Glyph3D name={B.key} size={48} color={B.color} ground="dark" />
                    </div>
                    <span className={s.sheetName}>{title}</span>
                  </div>
                  <dl>
                    <div>
                      <dt>{A.name} stands for</dt>
                      <dd>{cap(A.role)}</dd>
                    </div>
                    <div>
                      <dt>{B.name} stands for</dt>
                      <dd>{cap(B.role)}</dd>
                    </div>
                    <div>
                      <dt>{m.name}</dt>
                      <dd>
                        {m.angle}°, {m.nature.toLowerCase()}
                      </dd>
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
                      <dt>{synastry ? 'Attraction' : 'In love'}</dt>
                      <dd>{copy.kind === 'synastry' ? copy.best.lines.attraction : copy.best.lines.love}</dd>
                    </div>
                    <div>
                      <dt>{synastry ? 'Friendship' : 'At work'}</dt>
                      <dd>{copy.kind === 'synastry' ? copy.best.lines.friendship : copy.best.lines.career}</dd>
                    </div>
                    <div>
                      <dt>{facts[5][0]}</dt>
                      <dd>{facts[5][1]}</dd>
                    </div>
                  </dl>
                </div>
              </>
            )}

            <p className={z.credit}>
              Pictures: collage cutouts of public domain objects from The Met Open Access collection (CC0) and photographs by NASA (planets from the Solar Dynamics Observatory, MESSENGER, Mariner 10, Viking, Galileo, Cassini, Voyager 2 and New Horizons; backdrops from the Solar Dynamics Observatory and International Space Station crews). How common each aspect is: share of births from 1900 to 2025, worked out by Astronomads.
            </p>
          </article>
        </div>
      </section>

      {famous.length > 0 && (
        <section id="famous" className={`nm-section nm-marble ${z.famous}`}>
          <p className="nm-label">Famous people</p>
          <h2 className="nm-title">Famous people with {title}</h2>
          <ol className={z.famousGrid}>
            {famous.map((x, i) => {
              const face = (FACES as Record<string, { file: string; artist: string; license: string; source: string }>)[x.slug];
              return (
                <li key={x.name} className={`${z.person} ${s.face} ${v.reveal}`} data-reveal style={{ transitionDelay: `${(i % 4) * 0.08}s` }}>
                  <span className={z.rank}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={s.portrait} style={{ ['--tilt' as string]: `${((i * 37) % 9) - 4}deg` }}>
                    {face ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={face.file} alt={x.name} width={88} height={88} loading="lazy" />
                    ) : (
                      <span className={s.initials} aria-hidden="true">
                        {x.name
                          .split(/\s+/)
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join('')}
                      </span>
                    )}
                  </span>
                  <span className={s.faceText}>
                    <a href={x.wiki} target="_blank" rel="noreferrer" className={z.personName}>
                      {x.name}
                    </a>
                    <span className={z.personMeta}>{x.occupation}</span>
                    <span className={z.personMeta}>
                      Born {new Date(`${x.date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} · {x.off < 1 ? 'within 1°' : `about ${Math.round(x.off)}° from exact`}
                    </span>
                    {face && (
                      <a href={face.source} target="_blank" rel="noreferrer" className={s.photoCredit}>
                        Photo: {face.artist.length > 48 ? `${face.artist.slice(0, 46)}…` : face.artist}, {face.license}
                      </a>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
          <p className={z.credit}>
            Famous people from Pantheon by Datawheel (CC BY-SA 4.0), positions by Astronomads. Portraits from Wikimedia Commons under the licenses shown, cropped to a square. Only people whose {title} held for their whole birth day are listed, since most birth times are unknown.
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
            <h2 className={s.navTitle}>
              {A.name} and {B.name} in every aspect{pairKind === 'synastry' ? ' (synastry)' : ''}
            </h2>
            <NavList
              current={slug}
              items={ASPS.map((x) => ({ slug: aspectSlug(pairKind, copy.a, x.key, copy.b), label: aspectTitle(pairKind, copy.a, x.key, copy.b), glyph: <Glyph name={x.glyph} size={18} color={x.color} weight={1.8} /> }))}
            />
            {synastry ? (
              <p className={s.navNote}>
                <Link href={`/astrology/${natalSlug}`}>{aspectTitle('natal', copy.a, copy.aspect, copy.b)} in one birth chart</Link>
              </p>
            ) : (
              synSlug && (
                <p className={s.navNote}>
                  <Link href={`/astrology/${synSlug}`}>{aspectTitle('synastry', copy.a, copy.aspect, copy.b)}</Link>
                </p>
              )
            )}
          </div>
          <div>
            <h2 className={s.navTitle}>
              {A.name} {m.word} every point{pairKind === 'synastry' ? ' (synastry)' : ''}
            </h2>
            <NavList current={slug} items={others.map((x) => ({ slug: aspectSlug(pairKind, copy.a, copy.aspect, x.key), label: aspectTitle(pairKind, copy.a, copy.aspect, x.key), glyph: <Glyph3D name={x.key} size={18} color={x.color} ground="dark" /> }))} />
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

export type { AspectCopy };
