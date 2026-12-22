import Link from 'next/link';
import { Glyph, type SignKey } from '@/components/Glyph';
import Stipple from '@/components/Stipple';
import Dunes from '@/components/sky/Dunes';
import StippleMoon from '@/components/sky/StippleMoon';
import TarotCard from '@/components/sky/TarotCard';
import ZodiacRing, { SignFigure } from '@/components/sky/ZodiacRing';
import { eclipticLongitude, moonPhase } from '@/lib/astro/chart';
import { SIGNS } from '@/lib/astro/constants';
import { ARTICLES } from '@/lib/learn';
import { CATALOG, money, salePrice } from '@/lib/reports/catalog';
import { reportHref } from '@/lib/reports/products';
import { TOPICS } from '@/lib/services/readers';
import s from './home.module.css';

/** The hero shows the Moon as it stands now, so the page is drawn again every hour. */
export const revalidate = 3600;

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

const CARDS = [
  { face: 'moon', label: 'Tarot readers', href: '/services/tarot' },
  { face: 'sun', label: 'Astrologers', href: '/services/astrology' },
  { face: 'lovers', label: 'Love and two charts', href: '/services?topic=love' },
] as const;

export default function Home() {
  const now = new Date();
  const phase = moonPhase(now);
  const moonSign = SIGNS[Math.floor(eclipticLongitude('Moon', now) / 30)];
  const featured = FEATURED.map((k) => CATALOG.find((c) => c.key === k)!).filter(Boolean);
  return (
    <div className={s.root} id="top">
      {/* Hero: tonight's Moon inside the ring of the zodiac, over the dunes */}
      <section className={s.hero}>
        <Stipple kind="field" className={s.heroStars} />
        <div className={s.orrery} aria-hidden="true">
          <ZodiacRing className={s.ring} />
          <span className={s.moonGlow} />
          <StippleMoon angle={Math.round(phase.angle * 10) / 10} className={s.moon} />
        </div>
        <Dunes className={s.dunes} />
        <div className={s.heroText}>
          <h1 className={s.srOnly}>Astronomads</h1>
          <p className={s.heroTitle} style={{ ['--reveal-delay' as string]: '250ms' }}>
            {words('Every sky is different.', 0)}
            <br />
            {words('Read yours with care.', 4)}
          </p>
          <p className={s.heroAside}>Readings with real people, reports written for you, and long reads on the craft.</p>
          <div className={s.heroCtas}>
            <Link href="/services" className="nm-btn nm-btn-moon">
              Talk to a reader
            </Link>
            <Link href="/learn" className="nm-btn nm-btn-glass">
              Read the blog
            </Link>
          </div>
        </div>
        <Link href="/today" className={s.moonNow}>
          The Moon right now: {phase.name} in {moonSign.name}, {Math.round(phase.illumination * 100)}% lit
        </Link>
      </section>

      {/* Services */}
      <section className={`nm-section nm-void ${s.services}`} id="readers">
        <div className={s.split}>
          <div>
            <p className="nm-label">Services</p>
            <h2 className="nm-title">Talk to a reader</h2>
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
              <Link href="/services" className="nm-btn nm-btn-primary">
                Find your reader
              </Link>
              <Link href="/services/join" className={s.link}>
                Become a reader
              </Link>
            </div>
          </div>
          <div className={s.deck}>
            {CARDS.map((x, i) => (
              <Link key={x.face} href={x.href} className={s.deckCard} style={{ ['--r' as string]: `${(i - 1) * 7}deg`, ['--y' as string]: `${i === 1 ? -26 : 0}px` }}>
                <TarotCard face={x.face} className={s.deckArt} />
                <span>{x.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="nm-section nm-void">
        <p className="nm-label">Blog</p>
        <h2 className="nm-title">Read the craft</h2>
        <div className={s.reads}>
          {ARTICLES.map((a) => (
            <Link key={a.slug} href={`/learn/${a.slug}`} className={`nm-bracket ${s.read}`}>
              <span className={s.readKicker}>{a.kicker}</span>
              <span className={s.readTitle}>{a.h1}</span>
              <span className={s.readLead}>{a.lead}</span>
              <span className={s.readMeta}>{a.minutes} minute read</span>
            </Link>
          ))}
        </div>
        <p className={s.miniLabel}>Start with your sign</p>
        <div className={s.signs}>
          {SIGNS.map((sg) => (
            <Link key={sg.key} href={`/zodiac/${sg.key}`} className={s.sign}>
              <SignFigure sign={sg.key as SignKey} className={s.signFigure} />
              <span>{sg.name}</span>
            </Link>
          ))}
        </div>
        <p className={s.miniLabel}>Popular reads</p>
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
        <p className={s.miniLabel}>The library</p>
        <div className={s.library}>
          {LIBRARY.map((x) => (
            <Link key={x.href} href={x.href} className={s.shelf}>
              <span className={s.shelfCount}>{x.count}</span>
              <span className={s.shelfTitle}>{x.title}</span>
              <span className={s.shelfLine}>{x.line}</span>
            </Link>
          ))}
        </div>
        <Link href="/learn" className={s.link}>
          Everything on the blog
        </Link>
      </section>

      {/* Reports */}
      <section className="nm-section nm-marble">
        <p className="nm-label">Reports</p>
        <h2 className="nm-title">Written for you, in 48 hours</h2>
        <p className={s.lede}>
          Long readings made from your exact chart and written in our own voice: exact, personal and spiritual at the root. Read a full sample of any report first.
        </p>
        <div className={s.reports}>
          {featured.map((c) => (
            <div key={c.key} className={s.report}>
              <span className={s.reportArt}>
                <span className={s.reportPhoto} style={{ backgroundImage: `url(/plates/${c.element}.webp)` }} />
                <span className={s.reportSeal}>
                  <Glyph name={c.symbol as 'sun'} size={54} color="var(--moon)" weight={1.3} />
                </span>
              </span>
              <span className={s.reportName}>{c.name}</span>
              <span className={s.reportLine}>{c.tagline}</span>
              <span className={s.reportFoot}>
                <span className={s.reportPrice}>{money(salePrice(c))}</span>
                <Link href={`/reports/sample?r=${c.key}`} className={s.link}>
                  Read a sample
                </Link>
                <Link href={reportHref(c.key)} className={s.link}>
                  Order
                </Link>
              </span>
            </div>
          ))}
        </div>
        <div className={s.rowCtas}>
          <Link href="/reports" className="nm-btn nm-btn-primary">
            See all {CATALOG.length} reports
          </Link>
        </div>
      </section>

      {/* Tools */}
      <section className="nm-section nm-void">
        <p className="nm-label">Tools</p>
        <h2 className="nm-title">Your sky, worked out</h2>
        <div className={s.cards}>
          {TOOLS.map((p) => (
            <Link key={p.title} href={p.href} className={`nm-bracket ${s.card}`}>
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
      <section className={`nm-section nm-void ${s.closing}`}>
        <Stipple kind="bust-ring" className={s.closingArt} />
        <div className={s.closingText}>
          <p className="nm-label">Method</p>
          <p className={s.statement}>The sky you were born under, read with care.</p>
          <p className={s.body}>
            We place every planet where it stood at your birth, using your city’s own time zone history, and every word we publish is our own. Charts are checked against Swiss Ephemeris, the reference astrologers use, and every reader on the site is checked by us.
          </p>
        </div>
      </section>
    </div>
  );
}
