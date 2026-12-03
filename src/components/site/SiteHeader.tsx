'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Glyph, type GlyphName, type SignKey } from '@/components/Glyph';
import Logo from '@/components/Logo';
import SiteSearch from '@/components/site/SiteSearch';
import { moonPhase, positionsAt } from '@/lib/astro/chart';
import { ELEMENT_COLORS, SIGNS, bodyByKey } from '@/lib/astro/constants';
import { stations } from '@/lib/astro/timing';
import { signOut, useAccount } from '@/lib/account';
import { PRODUCTS, price, reportHref } from '@/lib/reports/products';
import { KINDS } from '@/lib/services/readers';
import { useCart } from '@/lib/shop/cart';
import { DECKS, money } from '@/lib/shop/catalog';
import { TOOLS, type ToolInfo } from '@/lib/tools/registry';
import { ARTICLES } from '@/lib/learn';
import { SIGN_FACTS } from '@/lib/zodiac/signs';

type Section = 'shop' | 'services';
type Here = Section | 'blog' | 'support' | 'cart' | null;

/** A symbol for each tool in the menu. */
const TOOL_GLYPH: Record<string, GlyphName> = {
  chart: 'asc', 'big-three': 'sun', 'sun-sign': 'sun', 'moon-sign': 'moon', 'rising-sign': 'asc', 'venus-mars': 'venus', elements: 'trine', 'chart-ruler': 'mc',
  today: 'sun', transits: 'jupiter', retrogrades: 'mercury', 'solar-return': 'sun', 'lunar-return': 'moon', 'saturn-return': 'saturn', progressions: 'pluto', 'planetary-hours': 'jupiter',
  compatibility: 'venus', 'sign-compatibility': 'opposition', 'big-three-match': 'sun', 'friendship-compatibility': 'jupiter', 'work-compatibility': 'saturn', 'parent-child': 'moon',
  'composite-chart': 'conjunction', 'davison-chart': 'conjunction', 'synastry-chart': 'trine', 'celebrity-match': 'sun', 'couple-year-ahead': 'saturn', 'best-dates': 'venus',
};
const GROUPS: { key: ToolInfo['group']; title: string }[] = [
  { key: 'chart', title: 'Your chart' },
  { key: 'timing', title: 'Timing' },
  { key: 'pairs', title: 'Two people' },
];

/** Which part of the header a page belongs to, for the current marker. */
function sectionOf(path: string): Here {
  if (path.startsWith('/shop') || path.startsWith('/reports')) return 'shop';
  if (path.startsWith('/cart')) return 'cart';
  if (path.startsWith('/support')) return 'support';
  if (path.startsWith('/zodiac') || path.startsWith('/learn') || path.startsWith('/astrology') || /^\/compatibility\/[a-z]+-and-[a-z]+/.test(path)) return 'blog';
  if (path.startsWith('/services') || path.startsWith('/tools') || path === '/compatibility' || path === '/chart' || path === '/today') return 'services';
  return null;
}

/**
 * The header of the brand pages: Shop and Services on the left, the logo in the middle, Blog, Support,
 * the account menu and the cart on the right. Shop and Services open wide panels. On phones the links
 * fold into one menu, with the logo kept in the middle and the cart on the right.
 */
export default function SiteHeader() {
  const path = usePathname();
  const router = useRouter();
  const account = useAccount();
  const cart = useCart();
  const [open, setOpen] = useState<Section | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggers = useRef<Record<Section, HTMLButtonElement | null>>({ shop: null, services: null });

  // Close everything when the page changes.
  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [path]);

  // Escape closes the panel and returns focus to its button; a click outside closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      triggers.current[open]?.focus();
      setOpen(null);
    };
    const onDown = (e: MouseEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [open]);

  const fine = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hoverOpen = (s: Section) => {
    if (!fine()) return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(s), open ? 0 : 120);
  };
  const hoverLeave = () => {
    if (!fine()) return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(null), 220);
  };
  const keep = () => hoverTimer.current && clearTimeout(hoverTimer.current);
  const calm = () => {
    if (!fine()) return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(null), 120);
  };

  const leave = async () => {
    setMobileOpen(false);
    await signOut();
    router.push('/');
  };
  const here = sectionOf(path);

  return (
    <header className="nm-header" ref={header} onMouseLeave={hoverLeave} onMouseEnter={keep}>
      <div className="nm-header-bar">
        <div className="nm-header-side nm-header-start">
          <button className="nm-header-toggle" aria-expanded={mobileOpen} aria-controls="nm-header-sheet" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} onClick={() => setMobileOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              {mobileOpen ? <path d="M6 6 18 18M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
          <nav className="nm-header-links" aria-label="Shop and services">
            {(['shop', 'services'] as Section[]).map((s) => (
              <button
                key={s}
                ref={(el) => {
                  triggers.current[s] = el;
                }}
                type="button"
                className="nm-header-trigger"
                aria-expanded={open === s}
                aria-controls={`nm-mega-${s}`}
                aria-current={here === s ? 'page' : undefined}
                onClick={() => setOpen((o) => (o === s ? null : s))}
                onMouseEnter={() => hoverOpen(s)}
              >
                {s === 'shop' ? 'Shop' : 'Services'}
                <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            ))}
          </nav>
        </div>

        <Link href="/" className="nm-header-logo" aria-label="Astronomads home" onMouseEnter={calm}>
          <Logo kind="lockup" fg="var(--void)" ground="var(--marble)" cut={false} />
        </Link>

        <div className="nm-header-side nm-header-end" onMouseEnter={calm}>
          <nav className="nm-header-links" aria-label="Blog and support">
            <Link href="/learn" className="nm-header-trigger" aria-current={here === 'blog' ? 'page' : undefined}>
              Blog
            </Link>
            <Link href="/support" className="nm-header-trigger" aria-current={here === 'support' ? 'page' : undefined}>
              Support
            </Link>
          </nav>
          <SiteSearch />
          {account.status !== 'loading' && <AccountMenu account={account} onSignOut={leave} />}
          <Link href="/cart" className="nm-header-cart" aria-current={here === 'cart' ? 'page' : undefined} aria-label={cart.count ? `Cart, ${cart.count} item${cart.count === 1 ? '' : 's'}` : 'Cart'}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M3 4h2.2l2.3 11h10.3l2.2-8H6.6" />
              <circle cx="9.5" cy="19.5" r="1.4" />
              <circle cx="16.5" cy="19.5" r="1.4" />
            </svg>
            {cart.count > 0 && <span className="nm-header-count">{cart.count > 99 ? '99+' : cart.count}</span>}
          </Link>
        </div>
      </div>

      {open && (
        <div id={`nm-mega-${open}`} className="nm-mega" onMouseEnter={keep}>
          {open === 'shop' && <ShopPanel />}
          {open === 'services' && <ServicesPanel />}
        </div>
      )}

      {mobileOpen && (
        <div id="nm-header-sheet" className="nm-header-sheet">
          <nav aria-label="Main" className="nm-sheet-sections">
            <SheetSection title="Shop" defaultOpen>
              <p className="nm-mega-label">Tarot decks</p>
              {DECKS.length ? (
                DECKS.map((d) => (
                  <Link key={d.id} href={`/shop/deck?d=${d.id}`}>
                    {d.name} · {money(d.amount)}
                  </Link>
                ))
              ) : (
                <Link href="/shop#decks">First decks arrive soon</Link>
              )}
              <p className="nm-mega-label">Astrology readings</p>
              {Object.values(PRODUCTS).map((p) => (
                <Link key={p.key} href={reportHref(p.key)}>
                  {p.name} · {price(p)}
                </Link>
              ))}
              <Link href="/shop">The whole shop</Link>
            </SheetSection>
            <SheetSection title="Services">
              {Object.values(KINDS).map((k) => (
                <Link key={k.key} href={k.href}>
                  <Glyph name={k.key === 'tarot' ? 'moon' : 'sun'} size={18} color="var(--astral)" weight={1.8} /> {k.plural}
                </Link>
              ))}
              <Link href="/services/join">Become a reader</Link>
              <Link href="/services">How it works</Link>
            </SheetSection>
            <SheetSection title="Free tools">
              {GROUPS.map((g) => (
                <div key={g.key} className="nm-sheet-group">
                  <p className="nm-mega-label">{g.title}</p>
                  {TOOLS.filter((t) => t.group === g.key).map((t) => (
                    <Link key={t.slug} href={t.href} aria-current={path === t.href ? 'page' : undefined}>
                      <Glyph name={TOOL_GLYPH[t.slug] ?? 'sun'} size={18} color="var(--astral)" weight={1.8} /> {t.name}
                    </Link>
                  ))}
                </div>
              ))}
              <Link href="/tools">All tools</Link>
            </SheetSection>
            <SheetSection title="Blog">
              {ARTICLES.map((a) => (
                <Link key={a.slug} href={`/learn/${a.slug}`}>
                  {a.h1}
                </Link>
              ))}
              <div className="nm-sheet-signs">
                {SIGN_FACTS.map((s) => (
                  <Link key={s.key} href={`/zodiac/${s.key}`}>
                    <Glyph name={s.key} size={18} color={ELEMENT_COLORS[s.element]} weight={1.8} /> {s.name}
                  </Link>
                ))}
              </div>
              <Link href="/astrology">Planets in signs</Link>
              <Link href="/compatibility#signs">Sign compatibility</Link>
              <Link href="/learn">The whole blog</Link>
            </SheetSection>
            <SheetSection title="Account">
              {account.status === 'in' && <p className="nm-header-email">{account.email}</p>}
              <Link href="/chart">My chart</Link>
              <Link href="/today">Today</Link>
              {account.status === 'in' ? (
                <>
                  <Link href="/account">My birth profiles</Link>
                  <Link href="/account#reports">My reports</Link>
                  <Link href="/services/join">My reader profile</Link>
                  <Link href="/account/settings">Settings</Link>
                  <button onClick={leave}>Sign out</button>
                </>
              ) : account.status === 'out' ? (
                <>
                  <Link href="/account">Sign in</Link>
                  <Link href="/account?mode=up">Create account</Link>
                </>
              ) : null}
            </SheetSection>
            <Link href="/support" className="nm-sheet-link">
              Support
            </Link>
          </nav>
          <Link href="/chart/new" className="nm-sheet-cta">
            Free birth chart
          </Link>
        </div>
      )}
    </header>
  );
}

function SheetSection({ title, defaultOpen, children }: { title: string; defaultOpen?: boolean; children: ReactNode }) {
  return (
    <details className="nm-sheet-section" open={defaultOpen}>
      <summary>{title}</summary>
      <div className="nm-sheet-body">{children}</div>
    </details>
  );
}

/** The sky right now: the Moon's sign and phase, and the next planet to turn. Worked out in the browser. */
function RightNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  const sky = useMemo(() => {
    if (!now) return null;
    const moonLon = positionsAt(now).find((p) => p.body === 'moon')!.lon;
    const phase = moonPhase(now);
    const to = new Date(now.getTime() + 160 * 86400e3);
    const next = (['mercury', 'venus', 'mars'] as const).flatMap((b) => stations(b, now, to)).sort((a, b) => a.date.getTime() - b.date.getTime())[0];
    return { moonSign: Math.floor(moonLon / 30), phase, next };
  }, [now]);
  return (
    <div className="nm-mega-now">
      <p className="nm-mega-label">Right now</p>
      {sky && (
        <>
          <Link href="/today" className="nm-mega-card">
            <span className="nm-mega-line">The Moon</span>
            <span className="nm-mega-big">
              <Glyph name={SIGNS[sky.moonSign].key as SignKey} size={24} color={ELEMENT_COLORS[SIGNS[sky.moonSign].element]} weight={1.8} /> {SIGNS[sky.moonSign].name}
            </span>
            <span className="nm-mega-line">
              {sky.phase.name}, {Math.round(sky.phase.illumination * 100)}% lit
            </span>
          </Link>
          {sky.next && (
            <Link href="/tools/retrogrades" className="nm-mega-card">
              <span className="nm-mega-line">Next turn</span>
              <span className="nm-mega-big">
                {bodyByKey(sky.next.body).name} turns {sky.next.kind}
              </span>
              <span className="nm-mega-line">{sky.next.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' })}</span>
            </Link>
          )}
        </>
      )}
    </div>
  );
}

function ShopPanel() {
  return (
    <div className="nm-mega-grid nm-mega-shop">
      <div>
        <p className="nm-mega-label">Tarot decks</p>
        {DECKS.length ? (
          <ul>
            {DECKS.slice(0, 5).map((d) => (
              <li key={d.id}>
                <Link href={`/shop/deck?d=${d.id}`} className="nm-mega-item">
                  <Glyph name="moon" size={18} color="var(--astral)" weight={1.8} />
                  <span>
                    <span className="nm-mega-name">{d.name}</span>
                    <span className="nm-mega-line">
                      {money(d.amount)} · {d.inStock ? d.tagline : 'Sold out'}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <Link href="/shop#decks" className="nm-mega-card">
            <span className="nm-mega-line">Coming soon</span>
            <span className="nm-mega-big">Our first decks</span>
            <span className="nm-mega-line">Printed tarot decks, shipped to your door.</span>
          </Link>
        )}
        <div className="nm-mega-foot nm-mega-foot-inline">
          <Link href="/shop#decks">All decks</Link>
        </div>
      </div>
      {Object.values(PRODUCTS)
        .filter((p) => p.key === 'portrait' || p.key === 'synastry')
        .map((p) => (
        <Link key={p.key} href={reportHref(p.key)} className="nm-mega-product">
          <span className="nm-mega-label">Astrology reading · {p.people === 1 ? 'One person' : 'Two people'}</span>
          <span className="nm-mega-product-name">{p.name}</span>
          <span className="nm-mega-line">{p.tagline}</span>
          <span className="nm-mega-product-foot">
            <span className="nm-mega-price">{price(p)}</span>
            <span className="nm-mega-preview">Preview yours free</span>
          </span>
        </Link>
      ))}
      <div>
        <p className="nm-mega-label">Shop</p>
        <ul>
          <li>
            <Link href="/shop" className="nm-mega-item">
              <span className="nm-mega-name">The whole shop</span>
            </Link>
          </li>
          <li>
            <Link href="/reports" className="nm-mega-item">
              <span className="nm-mega-name">All {Object.keys(PRODUCTS).length} reports</span>
            </Link>
          </li>
          <li>
            <Link href="/cart" className="nm-mega-item">
              <span className="nm-mega-name">Your cart</span>
            </Link>
          </li>
          <li>
            <Link href="/account#reports" className="nm-mega-item">
              <span className="nm-mega-name">My reports</span>
            </Link>
          </li>
        </ul>
        <p className="nm-mega-note">Readings arrive as a page you keep, with Save as PDF. Decks ship by post.</p>
      </div>
    </div>
  );
}

function ServicesPanel() {
  const chartTools = TOOLS.filter((t) => t.group === 'chart').slice(0, 6);
  return (
    <>
      <div className="nm-mega-grid nm-mega-services">
        <div className="nm-mega-now">
          <p className="nm-mega-label">Talk to a reader</p>
          {Object.values(KINDS).map((k) => (
            <Link key={k.key} href={k.href} className="nm-mega-product">
              <span className="nm-mega-label">{k.key === 'tarot' ? 'Tarot' : 'Astrology'}</span>
              <span className="nm-mega-product-name">{k.plural}</span>
              <span className="nm-mega-line">{k.line}</span>
              <span className="nm-mega-product-foot">
                <span className="nm-mega-preview">Browse readers</span>
              </span>
            </Link>
          ))}
        </div>
        <div>
          <p className="nm-mega-label">For readers</p>
          <ul style={{ marginBottom: 18 }}>
            <li>
              <Link href="/services/join" className="nm-mega-item">
                <Glyph name="jupiter" size={18} color="var(--astral)" weight={1.8} />
                <span>
                  <span className="nm-mega-name">Become a reader</span>
                  <span className="nm-mega-line">Set your price and hours, and take paid bookings.</span>
                </span>
              </Link>
            </li>
            <li>
              <Link href="/services#how" className="nm-mega-item">
                <Glyph name="trine" size={18} color="var(--astral)" weight={1.8} />
                <span>
                  <span className="nm-mega-name">How booking works</span>
                  <span className="nm-mega-line">Pick a reader, ask your question, pay, and meet.</span>
                </span>
              </Link>
            </li>
          </ul>
          <p className="nm-mega-label">Free tools</p>
          <ul>
            {chartTools.map((t) => (
              <li key={t.slug}>
                <Link href={t.href} className="nm-mega-item nm-mega-tool" title={t.short}>
                  <Glyph name={TOOL_GLYPH[t.slug] ?? 'sun'} size={18} color="var(--astral)" weight={1.8} />
                  <span className="nm-mega-name">{t.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="nm-mega-foot nm-mega-foot-inline">
            <Link href="/tools">All {TOOLS.length} free tools</Link>
          </div>
        </div>
        <RightNow />
      </div>
    </>
  );
}

/** The account button and its menu (menu button pattern: arrows move, Escape closes, focus returns to the button). */
function AccountMenu({ account, onSignOut }: { account: ReturnType<typeof useAccount>; onSignOut: () => void }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const items = () => Array.from(menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    items()[0]?.focus();
    const onDown = (e: MouseEvent) => {
      if (!menu.current?.contains(e.target as Node) && !button.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      const list = items();
      const at = list.indexOf(document.activeElement as HTMLElement);
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        list[(at + 1) % list.length]?.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        list[(at - 1 + list.length) % list.length]?.focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        list[0]?.focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        list[list.length - 1]?.focus();
      } else if (e.key === 'Tab') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="nm-account">
      <button
        ref={button}
        className="nm-account-button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="nm-account-menu"
        aria-label={account.status === 'in' ? `Account, ${account.email}` : 'Account'}
        aria-current={path.startsWith('/account') ? 'page' : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="nm-account-initial" aria-hidden="true">
          {account.status === 'in' ? (
            account.email[0]?.toUpperCase()
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16">
              <circle cx="12" cy="8.5" r="3.6" />
              <path d="M5 19.5c1.4-3.4 4-5 7-5s5.6 1.6 7 5" />
            </svg>
          )}
        </span>
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div ref={menu} id="nm-account-menu" className="nm-account-menu" role="menu" aria-label="Account">
          {account.status === 'in' && (
            <div className="nm-account-who" role="presentation">
              <span className="nm-header-email">{account.email}</span>
              <span className="nm-account-count">
                {account.profiles} of {account.max} profiles
              </span>
            </div>
          )}
          <Link href="/chart" role="menuitem" className="nm-account-item">
            My chart
          </Link>
          <Link href="/today" role="menuitem" className="nm-account-item">
            Today
          </Link>
          {account.status !== 'off' && <div className="nm-account-rule" role="separator" />}
          {account.status === 'in' ? (
            <>
              <Link href="/account" role="menuitem" className="nm-account-item">
                My birth profiles
              </Link>
              <Link href="/account#reports" role="menuitem" className="nm-account-item">
                My reports
              </Link>
              <Link href="/services/join" role="menuitem" className="nm-account-item">
                My reader profile
              </Link>
              <Link href="/account/settings" role="menuitem" className="nm-account-item">
                Settings
              </Link>
              <div className="nm-account-rule" role="separator" />
              <button role="menuitem" className="nm-account-item" onClick={onSignOut}>
                Sign out
              </button>
            </>
          ) : account.status === 'out' ? (
            <>
              <Link href="/account" role="menuitem" className="nm-account-item">
                Sign in
              </Link>
              <Link href="/account?mode=up" role="menuitem" className="nm-account-item">
                Create account
              </Link>
            </>
          ) : null}
        </div>
      )}
    </div>
  );
}
