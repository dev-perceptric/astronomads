import Link from 'next/link';
import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { ELEMENT_COLORS, SIGNS } from '@/lib/astro/constants';
import Logo from '@/components/Logo';
import Stipple from '@/components/Stipple';
import { ARTICLES } from '@/lib/learn';
import { CATALOG, money, salePrice } from '@/lib/reports/catalog';
import { reportHref } from '@/lib/reports/products';
import { TOPICS } from '@/lib/services/readers';
import s from './home.module.css';

const words = (text: string, start: number) =>
  text.split(' ').map((w, i) => (
    <span key={i}>
      <span className="reveal-word" style={{ ['--word-index' as string]: start + i }}>
        {w}
      </span>{' '}
    </span>
  ));

/** The parts of the blog beyond the long reads: every placement, aspect, sign and sign pair. */
const LIBRARY = [
  { title: 'Planets in signs and houses', line: 'Every planet and point in every sign and house, read developed and undeveloped.', count: '312 articles', href: '/astrology' },
  { title: 'Aspects', line: 'How two planets talk, in one chart and between two people.', count: '1,022 articles', href: '/astrology/aspects' },
  { title: 'The zodiac signs', line: 'Each sign from its real constellation, with its dates worked out.', count: '12 signs', href: '/zodiac' },
  { title: 'Sign compatibility', line: 'All 78 Sun sign pairings, written for love, friendship and work.', count: '78 pairs', href: '/compatibility' },
];

const FEATURED = ['portrait', 'synastry-global', 'horoscope-2027'];

/** A taste of the blog: one article of each kind people search for most. */
const POPULAR = [
  { kind: 'Placement', title: 'Venus in Scorpio', href: '/astrology/venus-in-scorpio' },
  { kind: 'Placement', title: 'Moon in Cancer', href: '/astrology/moon-in-cancer' },
  { kind: 'Rising sign', title: 'Scorpio rising', href: '/astrology/scorpio-rising' },
  { kind: 'House', title: 'Saturn in the 12th house', href: '/astrology/saturn-in-12th-house' },
  { kind: 'Aspect', title: 'Venus conjunct Mars', href: '/astrology/venus-conjunct-mars' },
  { kind: 'Aspect', title: 'Sun square Moon', href: '/astrology/sun-square-moon' },
  { kind: 'Synastry', title: 'Venus conjunct Mars between two charts', href: '/astrology/synastry-venus-conjunct-mars' },
  { kind: 'Black Moon Lilith', title: 'Lilith in Scorpio', href: '/astrology/lilith-in-scorpio' },
  { kind: 'Sign match', title: 'Leo and Scorpio', href: '/compatibility/leo-and-scorpio' },
  { kind: 'Sign match', title: 'Aries and Libra', href: '/compatibility/aries-and-libra' },
  { kind: 'Guide', title: 'Your Saturn return', href: '/tools/saturn-return' },
  { kind: 'Guide', title: 'Find your rising sign', href: '/tools/rising-sign' },
];

const TOOLS = [
  { title: 'Birth chart', body: 'Every planet, house and aspect at the minute you were born, checked against Swiss Ephemeris.', href: '/chart/new' },
  { title: 'Today', body: 'The Moon’s phase and sign, and the planets touching your chart right now.', href: '/today' },
  { title: 'Compatibility', body: 'Two charts side by side: where you meet, and where you grow.', href: '/compatibility' },
  { title: 'All tools', body: 'Rising sign, Saturn return, solar return, transits, planetary hours and more.', href: '/tools' },
];

export default function Home() {
  const featured = FEATURED.map((k) => CATALOG.find((c) => c.key === k)!).filter(Boolean);
  return (
    <div className={s.root} id="top">
      {/* Hero */}
      <section className={`${s.section} ${s.void} ${s.hero}`}>
        <div className={s.bracket + ' ' + s.heroFrame}>
          <h1 className={s.srOnly}>Astronomads</h1>
          <div className={`${s.heroLogo} fade-up`}>
            <Logo kind="wordmark" fg="#fff" ground="#000" title="Astronomads" className={s.heroMark} />
          </div>
          <Stipple kind="bust-ring" className={s.heroArt} />
          <div className={s.heroBottom}>
            <p className={s.heroTitle} style={{ ['--reveal-delay' as string]: '250ms' }}>
              {words('Every sky is different.', 0)}
              <br />
              {words('Read yours with care.', 4)}
            </p>
            <div className={s.heroSide}>
              <p className={s.heroAside}>Readings with real people, reports written for you, and long reads on the craft.</p>
              <div className={s.heroCtas}>
                <Link href="/services" className={s.ctaPrimary}>
                  Talk to a reader
                </Link>
                <Link href="/learn" className={s.ctaGhost}>
                  Read the blog
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={`${s.section} ${s.marble}`} id="readers">
        <div className={s.split}>
          <div>
            <p className={s.label}>01 Services</p>
            <h2 className={s.sectionTitle}>Talk to a reader</h2>
            <p className={s.lede}>Tarot readers and astrologers, each one checked by us, reading for your question by video, phone, chat or in writing.</p>
            <p className={s.miniLabel}>What is on your mind?</p>
            <div className={s.topics}>
              {TOPICS.map((t) => (
                <Link key={t.key} href={`/services?topic=${t.key}#readers`} className={s.topic}>
                  {t.label}
                </Link>
              ))}
            </div>
            <div className={s.rowCtas}>
              <Link href="/services" className={s.ctaDark}>
                Find your reader
              </Link>
              <Link href="/services/join" className={s.linkDark}>
                Become a reader
              </Link>
            </div>
          </div>
          <div className={s.deck} aria-hidden="true">
            {(
              [
                ['moon', 'Tarot readers', '/services/tarot'],
                ['sun', 'Astrologers', '/services/astrology'],
                ['venus', 'Love and two charts', '/services?topic=love'],
              ] as const
            ).map(([g, label], i) => (
              <div key={label} className={s.deckCard} style={{ ['--r' as string]: `${(i - 1) * 6}deg`, ['--y' as string]: `${i === 1 ? -18 : 0}px` }}>
                <Glyph3D name={g} size={64} color={`var(--p-${g})`} ground="dark" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className={`${s.section} ${s.void}`}>
        <p className={s.label}>02 Blog</p>
        <h2 className={s.sectionTitle}>Read the craft</h2>
        <div className={s.reads}>
          {ARTICLES.map((a) => (
            <Link key={a.slug} href={`/learn/${a.slug}`} className={`${s.bracket} ${s.read}`}>
              <span className={s.readKicker}>{a.kicker}</span>
              <span className={s.readTitle}>{a.h1}</span>
              <span className={s.readLead}>{a.lead}</span>
              <span className={s.readMeta}>{a.minutes} minute read</span>
            </Link>
          ))}
        </div>
        <p className={s.miniLabelLight}>Start with your sign</p>
        <div className={s.signs}>
          {SIGNS.map((sg) => (
            <Link key={sg.key} href={`/zodiac/${sg.key}`} className={s.sign}>
              <Glyph name={sg.key as SignKey} size={26} color={ELEMENT_COLORS[sg.element]} weight={1.8} />
              <span>{sg.name}</span>
            </Link>
          ))}
        </div>
        <p className={s.miniLabelLight}>Popular reads</p>
        <ul className={s.popular}>
          {POPULAR.map((x) => (
            <li key={x.href}>
              <Link href={x.href}>
                <span className={s.popKind}>{x.kind}</span>
                <span className={s.popTitle}>{x.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className={s.miniLabelLight}>The library</p>
        <div className={s.library}>
          {LIBRARY.map((x) => (
            <Link key={x.href} href={x.href} className={s.shelf}>
              <span className={s.shelfCount}>{x.count}</span>
              <span className={s.shelfTitle}>{x.title}</span>
              <span className={s.shelfLine}>{x.line}</span>
            </Link>
          ))}
        </div>
        <Link href="/learn" className={s.linkLight}>
          Everything on the blog
        </Link>
      </section>

      {/* Reports */}
      <section className={`${s.section} ${s.marble}`}>
        <p className={s.label}>03 Reports</p>
        <h2 className={s.sectionTitle}>Written for you, in 48 hours</h2>
        <p className={s.lede} style={{ marginTop: -24 }}>
          Long readings made from your exact chart and written in our own voice: exact, personal and spiritual at the root. Read a full sample of any report first.
        </p>
        <div className={s.reports}>
          {featured.map((c) => (
            <div key={c.key} className={s.report}>
              <span className={s.reportArt} style={{ ['--tint' as string]: `var(--el-${c.element})` }}>
                <span className={s.reportPhoto} style={{ backgroundImage: `url(/plates/${c.element}.webp)` }} />
                <span className={s.reportTint} />
                <Glyph3D name={c.symbol as 'sun'} size={60} color={`var(--p-${c.symbol})`} ground="light" />
              </span>
              <span className={s.reportName}>{c.name}</span>
              <span className={s.reportLine}>{c.tagline}</span>
              <span className={s.reportFoot}>
                <span className={s.reportPrice}>{money(salePrice(c))}</span>
                <Link href={`/reports/sample?r=${c.key}`} className={s.linkDark}>
                  Read a sample
                </Link>
                <Link href={reportHref(c.key)} className={s.linkDark}>
                  Order
                </Link>
              </span>
            </div>
          ))}
        </div>
        <div className={s.rowCtas}>
          <Link href="/reports" className={s.ctaDark}>
            See all {CATALOG.length} reports
          </Link>
        </div>
      </section>

      {/* Tools */}
      <section className={`${s.section} ${s.void}`}>
        <p className={s.label}>04 Tools</p>
        <h2 className={s.sectionTitle}>Your sky, worked out</h2>
        <div className={s.cards}>
          {TOOLS.map((p) => (
            <Link key={p.title} href={p.href} className={`${s.bracket} ${s.card} ${s.cardLive}`}>
              <h3 className={s.cardTitle}>{p.title}</h3>
              <div className={s.cardRight}>
                <p className={s.cardBody}>{p.body}</p>
                <span className={s.cardLink}>Open</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Statement */}
      <section className={`${s.section} ${s.marble}`}>
        <div className={s.twoCol}>
          <div className={s.colText}>
            <p className={s.label}>05 Method</p>
            <p className={s.statement}>The sky you were born under, read with care.</p>
            <p className={s.body}>
              We place every planet where it stood at your birth, using your city’s own time zone history, and every word we publish is our own. Charts are checked against Swiss Ephemeris, the reference astrologers use, and every reader on the site is checked by us.
            </p>
          </div>
          <Stipple kind="planet" tone="marble" className={s.sideArt} />
        </div>
      </section>
    </div>
  );
}
