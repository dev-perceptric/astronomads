import { roman } from '@/lib/roman';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import Stipple from '@/components/Stipple';
import { ELEMENT_COLORS } from '@/lib/astro/constants';
import { DIGNITY_TEXT, STAY, dignity } from '@/lib/placements/facts';
import { famousLilith, famousWith } from '@/lib/placements/famous';
import { HOUSES, JOYS, POINTS, isBody, movementNote, pointMeta, slugFor, titleFor } from '@/lib/placements/meta';
import FACES from '@/data/faces.json';
import { PLACEMENT_COPY } from '@/lib/placements/copy';
import type { SideCopy } from '@/lib/placements/types';
import { PRODUCTS, price } from '@/lib/reports/products';
import { SIGN_FACTS } from '@/lib/zodiac/signs';
import Constellation from '../../zodiac/_sign/Constellation';
import Toc from '../../zodiac/_sign/Toc';
import z from '../../zodiac/_sign/zodiac.module.css';
import Motion from './Motion';
import s from './placement.module.css';
import { LineIcon, OrbitWheel, Scene, type SceneKind } from './Scenes';
import v from './scenes.module.css';

/*
 * One page per placement ("Moon in Scorpio", "Leo Rising", "Venus in the 7th House"), each in its own plain folder (astrology/moon-in-scorpio),
 * written as a blog article laid out like a tarot card meaning page: keywords, description, the placement at
 * developed and undeveloped sides (each with love, career, money, feelings and actions), a cheat sheet and quick navigation.
 */

const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
const UPDATED = '1 December 2026';

function parts(slug: string) {
  const copy = PLACEMENT_COPY[slug];
  if (!copy) return null;
  const point = pointMeta(copy.point);
  const sign = copy.sign ? SIGN_FACTS.find((f) => f.key === copy.sign)! : null;
  const house = copy.house ? HOUSES[copy.house - 1] : null;
  // Pictures take the sign's element; a house takes the element of its natural sign (Aries for the 1st).
  const tone = sign ?? SIGN_FACTS[house!.sign];
  const where = house ? { house: house.n } : { sign: sign!.key as SignKey };
  return { copy, point, sign, house, tone, title: titleFor(copy.point, where) };
}

/** Where each planet's photograph comes from (public/stickers/CREDITS.md). */
const MISSION: Partial<Record<string, string>> = {
  sun: 'the Solar Dynamics Observatory', moon: 'Galileo', mercury: 'MESSENGER', venus: 'Mariner 10', mars: 'Viking',
  jupiter: 'Cassini', saturn: 'Cassini', uranus: 'Voyager 2', neptune: 'Voyager 2', pluto: 'New Horizons',
};

const KIND_TEXT = {
  angular: 'Angular houses (the 1st, 4th, 7th and 10th) give the planets in them extra strength and a public face.',
  succedent: 'Succedent houses (the 2nd, 5th, 8th and 11th) build on and keep what the angular houses start.',
  cadent: 'Cadent houses (the 3rd, 6th, 9th and 12th) are houses of learning, sorting and getting ready.',
};

export function placementMetadata(slug: string): Metadata {
  const p = parts(slug);
  if (!p) return {};
  const title = `${p.title} Meaning: Love, Career, Strengths and Challenges`;
  const description = `${p.title}: ${p.copy.essence} What it means developed and undeveloped, in love, work and money.`;
  return {
    title: { absolute: `${title} · Astronomads` },
    description,
    alternates: { canonical: `/astrology/${slug}` },
    openGraph: { title, description, url: `/astrology/${slug}`, type: 'article' },
    twitter: { card: 'summary', title, description },
  };
}

type Theme = Parameters<typeof Scene>[0]['theme'];

function Side({ id, label, title, side, theme, strained = false }: { id: string; label: string; title: string; side: SideCopy; theme: Theme; strained?: boolean }) {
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
      <ul className={s.lines} style={{ ['--el' as string]: theme.color }}>
        <li>
          <LineIcon kind="love" />
          <strong>Love</strong>
          {side.lines.love}
        </li>
        <li>
          <LineIcon kind="career" />
          <strong>Career</strong>
          {side.lines.career}
        </li>
        <li>
          <LineIcon kind="money" />
          <strong>Money</strong>
          {side.lines.money}
        </li>
      </ul>
      {subs.map(([key, heading, paras]) => (
        <div key={key}>
          <h3 id={`${id}-${key}`} className={s.sub}>
            {heading}
          </h3>
          <Scene kind={key as SceneKind} theme={theme} strained={strained} label={heading} />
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
  const { copy, point, sign, house, tone, title } = p;
  const color = ELEMENT_COLORS[tone.element];
  const body = isBody(point.key) ? point.key : null;
  const dig = body && sign ? dignity(body, sign.index) : null;
  const famous = sign && body ? famousWith(body, sign.index) : sign && point.key === 'lilith' ? famousLilith(sign.index) : [];
  const site = process.env.SITE_URL || 'https://astronomads.com';
  // Lighter versions of the element and planet colors, so they glow on the night plates.
  const theme: Theme = {
    slug,
    title,
    point: point.key,
    pc: point.color,
    mark: sign ? { sign: sign.key as SignKey } : { roman: house!.roman },
    element: tone.element,
    color,
    elLight: `color-mix(in oklch, ${color}, white 38%)`,
    pcLight: `color-mix(in oklch, ${point.color}, white 12%)`,
  };
  const ruler = (f: typeof tone) => `${f.ruler}${f.modernRuler ? `, ${f.modernRuler}` : ''}`;
  const facts: [string, ReactNode][] = house
    ? [
        [body ? 'Planet' : 'Point', point.name],
        ['House', `${house.ord} house`],
        ['Life area', cap(house.area)],
        ['House type', cap(house.kind)],
        ['Natural sign', tone.name],
        ['Natural ruler', ruler(tone)],
      ]
    : [
        [body ? 'Planet' : 'Point', point.name],
        ['Sign', sign!.name],
        [
          'Element',
          <>
            <span className={z.dot} style={{ background: color }} /> {cap(sign!.element)}
          </>,
        ],
        ['Mode', cap(sign!.mode)],
        [point.key === 'asc' ? 'Chart ruler' : point.key === 'mc' ? 'Career ruler' : 'Sign ruler', ruler(sign!)],
        dig
          ? ['Dignity', cap(dig)]
          : point.key === 'asc'
            ? ['Descendant', SIGN_FACTS.find((f) => f.key === sign!.opposite)!.name]
            : point.key === 'mc'
              ? ['IC', SIGN_FACTS.find((f) => f.key === sign!.opposite)!.name]
              : ['Moves', point.key === 'lilith' ? 'About 9 months a sign' : 'Round the zodiac daily'],
      ];
  const note = house
    ? `${title}: houses come from your birth time and place, and show where in life a planet does its work. ${KIND_TEXT[house.kind]}${body && JOYS[body] === house.n ? ` The ${house.ord} house is the ${point.name}’s joy, where tradition says it is happiest.` : ''}`
    : dig && body
      ? `${title}: ${DIGNITY_TEXT[dig]} The ${point.name} stays in each sign for ${STAY[body]}.`
      : `${movementNote(point.key)}${point.key === 'asc' ? ` ${sign!.ruler}, the ruler of ${sign!.name}, becomes your chart ruler.` : point.key === 'mc' ? ` ${sign!.ruler}, the ruler of ${sign!.name}, colors the path your career takes.` : ''}`;
  const sameWhere = house ? POINTS.filter((x) => x.houses) : POINTS;
  const toc = [
    { id: 'keywords', title: `${title} keywords` },
    { id: 'description', title: `${title} description` },
    { id: 'developed', title: `Developed ${title}` },
    { id: 'undeveloped', title: `Undeveloped ${title}` },
    { id: 'growth', title: `Working with ${title}` },
    { id: 'cheat-sheet', title: `${title} cheat sheet` },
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
      <Motion />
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
                {house ? `${point.name} · ${house.ord} house · ${cap(house.kind)}` : `${point.name} · ${sign!.name} · ${cap(sign!.element)} · ${cap(sign!.mode)}`}
              </p>
              <h1 className={`${s.title} fade-up`}>{title} meaning</h1>
              <p className={s.essence}>{copy.essence}</p>
              <p className={s.byline}>By Astronomads · Updated {UPDATED}</p>
            </div>
            <div className={s.heroArt} aria-hidden="true">
              {sign ? (
                <Constellation sign={sign.key as SignKey} color={color} name={sign.name} />
              ) : (
                <span className={s.heroNumeral} style={{ ['--el' as string]: color }}>
                  {house!.roman}
                </span>
              )}
              <span className={s.heroBody}>
                <Glyph3D name={point.key} size={96} color={point.color} ground="dark" />
              </span>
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
            <div className={s.deck} style={{ ['--el' as string]: color }}>
              {(['best', 'strained'] as const).map((side) => (
                <figure key={side} className={`nm-brass ${s.tarot} ${side === 'strained' ? s.reversed : ''}`} data-reveal>
                  <span className={s.tarotPhoto} style={{ backgroundImage: `url(/plates/${tone.element}.webp)` }} aria-hidden="true" />
                  <span className={s.tarotTint} aria-hidden="true" />
                  <span className={s.tarotSheen} aria-hidden="true" />
                  <span className={s.tarotTape} aria-hidden="true" />
                  <span className={s.tarotInner}>
                    <span className={s.tarotLabel}>{side === 'best' ? 'Developed' : 'Undeveloped'}</span>
                    <span className={s.tarotSigil} aria-hidden="true">
                      <Glyph3D name={point.key} size={46} color={point.color} ground="dark" />
                      <span className={s.tarotDot} />
                      {sign ? (
                        <Glyph name={sign.key as SignKey} size={42} color={`color-mix(in oklch, ${color}, white 45%)`} weight={1.6} />
                      ) : (
                        <span className={s.tarotNumeral}>{house!.roman}</span>
                      )}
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
            <p className={s.dignity}>Developed and undeveloped are two ends of the same placement. Most people show traits from both cards, sometimes in the same week, and the mix shifts with age, stress and effort.</p>

            <h2 id="description" className={z.sectionTitle}>
              {title} description
            </h2>
            <div data-reveal className={v.reveal}>
              <OrbitWheel theme={theme} index={sign ? sign.index : house!.n - 1} ring={sign ? 'signs' : 'houses'} />
            </div>
            {copy.description.map((x, i) => (
              <p key={i} className={z.para}>
                {x}
              </p>
            ))}

            <h2 id="developed" className={z.sectionTitle}>
              Developed {title}
            </h2>
            <Side id="developed" label={`Developed ${title}`} title={`Developed ${title}`} side={copy.best} theme={theme} />

            <blockquote className={z.quote}>
              {sign ? <Glyph name={sign.key as SignKey} size={26} color={color} weight={1.8} /> : <Glyph3D name={point.key} size={26} color={point.color} />}
              <p>{copy.quote}</p>
            </blockquote>

            <div className={`nm-brass ${s.promo}`}>
              <p className="nm-label">Go deeper</p>
              <p className={s.promoTitle}>Your whole chart, in one long read</p>
              <p className={s.promoText}>
                The {PRODUCTS.portrait.name} explains every planet, point and aspect in your own chart, {point.name === 'Part of Fortune' ? 'the Part of Fortune' : `your ${point.name}`} included.
              </p>
              <div className={s.promoRow}>
                <Link href="/reports/portrait" className="nm-btn nm-btn-primary">
                  Get yours · {price(PRODUCTS.portrait)}
                </Link>
                <Link href="/services/astrology" className="nm-btn nm-btn-glass">
                  Ask an astrologer
                </Link>
              </div>
            </div>

            <h2 id="undeveloped" className={z.sectionTitle}>
              Undeveloped {title}
            </h2>
            <Side id="undeveloped" label={`Undeveloped ${title}`} title={`Undeveloped ${title}`} side={copy.strained} theme={theme} strained />

            <h2 id="growth" className={z.sectionTitle}>
              Working with {title}
            </h2>
            <Scene kind="growth" theme={theme} label={`Working with ${title}`} />
            {copy.growth.map((x, i) => (
              <p key={i} className={z.para}>
                {x}
              </p>
            ))}

            <h2 id="cheat-sheet" className={z.sectionTitle}>
              {title} cheat sheet
            </h2>
            <div className={`nm-brass ${s.sheet} ${v.card}`}>
              <div className={s.sheetArt}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <Glyph3D name={point.key} size={56} color={point.color} ground="dark" />
                  {sign ? <Glyph name={sign.key as SignKey} size={56} color={color} weight={1.6} /> : <span className={s.sheetNumeral}>{house!.roman}</span>}
                </div>
                <span className={s.sheetName}>{title}</span>
              </div>
              <dl>
                <div>
                  <dt>{point.name} stands for</dt>
                  <dd>{cap(point.role)}</dd>
                </div>
                <div>
                  <dt>{sign ? `${sign.name} style` : `${house!.ord} house rules`}</dt>
                  <dd>{sign ? sign.keywords.slice(0, 3).join(', ') : cap(house!.area)}</dd>
                </div>
                <div>
                  <dt>Developed</dt>
                  <dd>{copy.keywords.best.slice(0, 3).join(', ')}</dd>
                </div>
                <div>
                  <dt>Undeveloped</dt>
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
                  <dt>{dig ? 'Dignity' : house ? 'House type' : 'Ruler'}</dt>
                  <dd>{dig ? cap(dig) : house ? cap(house.kind) : ruler(sign!)}</dd>
                </div>
                <div>
                  <dt>{house ? 'Natural sign' : 'Element, mode'}</dt>
                  <dd>{house ? tone.name : `${cap(sign!.element)}, ${sign!.mode}`}</dd>
                </div>
              </dl>
            </div>

            <p className={z.credit}>
              Pictures: collage cutouts of public domain objects from The Met Open Access collection (CC0) and photographs by NASA
              {MISSION[point.key] ? ` (the ${point.name} from ${MISSION[point.key]}; backdrops from the Solar Dynamics Observatory and International Space Station crews)` : ' (backdrops from the Solar Dynamics Observatory and International Space Station crews)'}.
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
                <li key={x.name} className={`${z.person} ${s.face}`}>
                  <span className={z.rank}>{roman(i + 1)}</span>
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
                      Born {new Date(`${x.date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} · {point.name} about {Math.floor(x.lon % 30)}° {sign!.name}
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
            Famous people from Pantheon by Datawheel (CC BY-SA 4.0), positions by Astronomads. Portraits from Wikimedia Commons under the licenses shown, cropped to a square. Only people whose {point.name} stayed in {sign!.name} for their whole birth day are listed, since most birth times are unknown.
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
            <h2 className={s.navTitle}>{house ? `${point.name} in every house` : point.key === 'asc' ? 'Every rising sign' : point.key === 'mc' ? 'Every Midheaven sign' : `${point.name} in every sign`}</h2>
            <PlacementList
              current={slug}
              items={
                house
                  ? HOUSES.map((h) => ({ slug: slugFor(point.key, { house: h.n }), label: titleFor(point.key, { house: h.n }), glyph: <span className={s.navNumeral}>{h.roman}</span> }))
                  : SIGN_FACTS.map((f) => ({ slug: slugFor(point.key, { sign: f.key as SignKey }), label: titleFor(point.key, { sign: f.key as SignKey }), glyph: <Glyph name={f.key as SignKey} size={18} color={ELEMENT_COLORS[f.element]} weight={1.8} /> }))
              }
            />
          </div>
          <div>
            <h2 className={s.navTitle}>{house ? `Every planet and point in the ${house.ord} house` : `Every planet and point in ${sign!.name}`}</h2>
            <PlacementList
              current={slug}
              items={sameWhere.map((x) => {
                const w = house ? { house: house.n } : { sign: sign!.key as SignKey };
                return { slug: slugFor(x.key, w), label: titleFor(x.key, w), glyph: <Glyph3D name={x.key} size={18} color={x.color} ground="dark" /> };
              })}
            />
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

type Item = { slug: string; label: string; glyph: ReactNode };
function PlacementList({ items, current }: { items: Item[]; current: string }) {
  return (
    <ul className={s.navList}>
      {items.map((x) => {
        const written = Boolean(PLACEMENT_COPY[x.slug]);
        return (
          <li key={x.slug}>
            {x.slug === current ? (
              <span aria-current="page">
                {x.glyph} {x.label}
              </span>
            ) : written ? (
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
        );
      })}
    </ul>
  );
}
