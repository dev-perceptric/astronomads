'use client';

import { useMemo } from 'react';
import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { useChart } from '@/components/useChart';
import { findAspect, positionsAt, type Chart } from '@/lib/astro/chart';
import { ELEMENT_COLORS, SIGNS, bodyByKey, type AspectDef, type BodyKey } from '@/lib/astro/constants';
import { pointName } from '@/lib/astro/interpretations';
import { COUPLE_YEAR, DAY_KIND, type CouplePoint, type SlowPlanet } from '@/lib/astro/interpretations/pairs';
import { SLOW, bestDates, composite, exactHits, type DayKind, type DayScore } from '@/lib/astro/relate';
import { retrogrades, type Retrograde } from '@/lib/astro/timing';
import { LC_CLOSING, LC_HOW, LC_INTRO, LC_KINDS, LC_NO_RETRO, LC_SHADOW, LC_SLOW, LC_SLOW_EMPTY, LC_TOUCHY, MARS_RETRO_COUPLE, VENUS_RETRO_COUPLE } from '@/lib/reports/copy/loveCalendar';
import type { DocProps } from './types';
import s from './doc.module.css';
import x from './solarLove.module.css';

const DAY_MS = 86400e3;
const KINDS: DayKind[] = ['romance', 'talk', 'adventure', 'home', 'plans', 'care'];
const KIND_COLOR: Record<DayKind, string> = {
  romance: 'var(--p-venus)',
  talk: 'var(--p-mercury)',
  adventure: 'var(--p-mars)',
  home: 'var(--el-earth)',
  plans: 'var(--p-jupiter)',
  care: 'var(--el-water)',
};
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const POINT_LABEL: Record<CouplePoint, string> = { sun: 'Sun', moon: 'Moon', venus: 'Venus', asc: 'Ascendant' };
/** How many marked days per month. */
const BEST_PER_MONTH = 6;
const LISTED_PER_MONTH = 4;
const TOUCHY_PER_MONTH = 3;
const TOUCHY_MIN = 1.5;

/* The same rules bestDates scores with, used here only to name the contacts behind a chosen day. */
const MOVERS: BodyKey[] = ['moon', 'mercury', 'venus', 'mars', 'jupiter'];
const DAY_ORB: Partial<Record<BodyKey, number>> = { moon: 6, mercury: 3, venus: 3, mars: 3, jupiter: 3 };
const KIND_OF: Record<string, DayKind> = {
  'venus-venus': 'romance', 'venus-mars': 'romance', 'venus-moon': 'care', 'venus-sun': 'romance', 'moon-venus': 'romance', 'moon-mars': 'adventure',
  'mercury-sun': 'talk', 'mercury-moon': 'talk', 'mercury-venus': 'talk', 'mercury-mars': 'plans',
  'mars-sun': 'adventure', 'mars-mars': 'adventure', 'mars-venus': 'romance', 'mars-moon': 'plans',
  'jupiter-sun': 'plans', 'jupiter-moon': 'care', 'jupiter-venus': 'romance', 'jupiter-mars': 'adventure',
  'moon-moon': 'home', 'moon-sun': 'care',
};

type Hit = { mover: BodyKey; who: 0 | 1; target: BodyKey; def: AspectDef; close: number };

const first = (n: string) => n.split(' ')[0];
const ymd = (d: Date) => `${d.getUTCFullYear()}-${d.getUTCMonth()}-${d.getUTCDate()}`;
const short = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
const long = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const kindVar = (k: DayKind) => ({ '--kind': KIND_COLOR[k] }) as React.CSSProperties;

/** The contacts from the fast planets to both charts on one day. */
function contactsOn(date: Date, people: Chart[]): Hit[] {
  const sky = positionsAt(date).filter((p) => MOVERS.includes(p.body));
  const out: Hit[] = [];
  people.forEach((c, who) => {
    for (const n of c.placements.filter((p) => ['sun', 'moon', 'venus', 'mars'].includes(p.body))) {
      for (const m of sky) {
        const hit = findAspect(m.lon, n.lon);
        if (!hit || hit.orb > DAY_ORB[m.body]!) continue;
        out.push({ mover: m.body, who: who as 0 | 1, target: n.body, def: hit.def, close: 1 - hit.orb / DAY_ORB[m.body]! });
      }
    }
  });
  return out.sort((p, q) => q.close - p.close);
}

/** Every day of a month as a grid row cell, with blanks before the 1st so weeks start on Monday. */
function monthCells(y: number, m: number): (Date | null)[] {
  const firstDay = new Date(Date.UTC(y, m, 1, 12));
  const count = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const lead = (firstDay.getUTCDay() + 6) % 7;
  return [...Array.from({ length: lead }, () => null), ...Array.from({ length: count }, (_, i) => new Date(Date.UTC(y, m, i + 1, 12)))];
}

type Month = { y: number; m: number; best: DayScore[]; touchy: DayScore[]; days: DayScore[] };

/** Love Calendar: twelve months of best days and touchy days for two people. */
export default function LoveCalendarDoc({ a, b, from }: DocProps) {
  const ca = useChart(a);
  const cb = useChart(b ?? null);
  const start = useMemo(() => new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate(), 12)), [from]);
  // Twelve calendar months: the month of `from` and the eleven after it.
  const end = useMemo(() => new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 12, 0, 12)), [start]);
  const days = useMemo(() => (ca && cb ? bestDates(ca, cb, start, Math.round((end.getTime() - start.getTime()) / DAY_MS) + 1) : null), [ca, cb, start, end]);

  const months = useMemo<Month[] | null>(() => {
    if (!days) return null;
    const out: Month[] = [];
    for (let i = 0; i < 12; i++) {
      const y = start.getUTCFullYear() + Math.floor((start.getUTCMonth() + i) / 12);
      const m = (start.getUTCMonth() + i) % 12;
      const list = days.filter((d) => d.date.getUTCFullYear() === y && d.date.getUTCMonth() === m);
      const touchy = list
        .filter((d) => d.tension >= TOUCHY_MIN)
        .sort((p, q) => q.tension - p.tension)
        .slice(0, TOUCHY_PER_MONTH);
      const ranked = list.filter((d) => d.score > 0 && !touchy.includes(d)).sort((p, q) => q.score - p.score);
      // The best day of each kind first, so a month shows some variety, then the strongest of the rest.
      const picked = KINDS.map((k) => ranked.find((d) => d.kind === k)).filter((d): d is DayScore => Boolean(d));
      const best = [...picked.sort((p, q) => q.score - p.score).slice(0, BEST_PER_MONTH - 2), ...ranked]
        .filter((d, j, arr) => arr.indexOf(d) === j)
        .slice(0, BEST_PER_MONTH);
      out.push({ y, m, best, touchy, days: list });
    }
    return out;
  }, [days, start]);

  const reasons = useMemo(() => {
    if (!months || !ca || !cb) return null;
    const map = new Map<string, Hit[]>();
    for (const mo of months) for (const d of [...mo.best, ...mo.touchy]) map.set(ymd(d.date), contactsOn(d.date, [ca, cb]));
    return map;
  }, [months, ca, cb]);

  const retros = useMemo<Retrograde[]>(() => [...retrogrades('venus', start, end), ...retrogrades('mars', start, end)].sort((p, q) => p.start.date.getTime() - q.start.date.getTime()), [start, end]);

  const slow = useMemo(() => {
    if (!ca || !cb || !b) return null;
    const comp = composite(ca, cb, a.city.lat, b.city.lat);
    const lon = (k: BodyKey) => comp.placements.find((p) => p.body === k)!.lon;
    const targets = [...(['sun', 'moon', 'venus'] as const).map((k) => ({ key: k as string, lon: lon(k) })), ...(comp.asc !== null ? [{ key: 'asc', lon: comp.asc }] : [])];
    const hits = exactHits(SLOW, targets, start, end);
    const map = new Map<string, { mover: BodyKey; target: CouplePoint; def: AspectDef; dates: Date[] }>();
    for (const h of hits) {
      const k = `${h.mover}|${h.target}|${h.def.kind}`;
      const ch = map.get(k);
      if (ch) ch.dates.push(h.date);
      else map.set(k, { mover: h.mover, target: h.target as CouplePoint, def: h.def, dates: [h.date] });
    }
    return [...map.values()].sort((p, q) => p.dates[0].getTime() - q.dates[0].getTime());
  }, [ca, cb, a.city.lat, b, start, end]);

  if (!b || !ca || !cb || !days || !months || !reasons || !slow) return null;

  const na = first(a.name);
  const nb = first(b.name);
  const names = [na, nb];
  const totalBest = months.reduce((t, mo) => t + mo.best.length, 0);
  const totalTouchy = months.reduce((t, mo) => t + mo.touchy.length, 0);
  const kindCount = (list: DayScore[]) => KINDS.map((k) => ({ k, n: list.filter((d) => d.kind === k).length })).sort((p, q) => q.n - p.n);
  const yearKinds = kindCount(months.flatMap((mo) => mo.best));
  const retroOn = (d: Date) => retros.find((r) => d >= r.start.date && d <= r.end.date) ?? null;
  const hitLine = (h: Hit) => `${pointName(h.mover)} ${h.def.kind} ${names[h.who]}’s ${pointName(h.target)}`;
  const whyBest = (d: DayScore) => {
    const hits = (reasons.get(ymd(d.date)) ?? []).filter((h) => h.def.tone !== 'tension');
    const match = hits.filter((h) => KIND_OF[`${h.mover}-${h.target}`] === d.kind);
    return [...match, ...hits.filter((h) => !match.includes(h))].slice(0, 2).map(hitLine);
  };
  const whyTouchy = (d: DayScore) =>
    (reasons.get(ymd(d.date)) ?? [])
      .filter((h) => h.def.tone === 'tension' && (h.mover === 'mars' || h.mover === 'moon' || h.target === 'mars'))
      .slice(0, 2)
      .map(hitLine);
  const dayIndex = (d: Date) => Math.round((d.getTime() - start.getTime()) / DAY_MS);
  const venusRetros = retros.filter((r) => r.body === 'venus');
  const marsRetros = retros.filter((r) => r.body === 'mars');

  return (
    <article className={s.doc}>
      <header className={s.cover}>
        <p className="nm-label">Love Calendar</p>
        <h1 className={s.coverName}>
          {na} <span className={s.amp}>&amp;</span> {nb}
        </h1>
        <p className={s.coverMeta}>
          {MONTHS[months[0].m]} {months[0].y} to {MONTHS[months[11].m]} {months[11].y} · from {long(start)}
        </p>
        <p className={s.lead}>
          {totalBest} bright days and {totalTouchy} touchy ones across the year ahead, read from both of your charts.
        </p>
        <div className={x.facts}>
          {yearKinds.slice(0, 4).map(({ k, n }) => (
            <div key={k} className={x.fact} style={kindVar(k)}>
              <span className={x.factLabel}>{DAY_KIND[k].title}</span>
              <span className={x.factValue}>
                <span className={x.dot} /> {n} days
              </span>
            </div>
          ))}
        </div>
      </header>

      <section className={s.chapter}>
        <p className={s.kicker}>Introduction</p>
        <h2 className={s.h2}>How your calendar works</h2>
        {LC_INTRO.map((t, i) => (
          <p key={i} className={s.p}>
            {t}
          </p>
        ))}
        <p className={s.p}>{LC_HOW}</p>
        <Legend />
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 1</p>
        <h2 className={s.h2}>The six kinds of day</h2>
        <p className={s.p}>{LC_KINDS}</p>
        {KINDS.map((k) => (
          <div key={k} className={s.block} style={kindVar(k)}>
            <h3 className={s.h3}>
              <span className={x.dot} /> {DAY_KIND[k].title}
            </h3>
            <p className={s.p}>{DAY_KIND[k].text}</p>
            <ul className={x.ideas}>
              {DAY_KIND[k].ideas.map((idea) => (
                <li key={idea}>{idea}</li>
              ))}
            </ul>
          </div>
        ))}
        <h3 className={s.h3}>
          <span className={x.swatchTouchy} /> Touchy days
        </h3>
        {LC_TOUCHY.map((t, i) => (
          <p key={i} className={s.p}>
            {t}
          </p>
        ))}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 2</p>
        <h2 className={s.h2}>Twelve months, day by day</h2>
        <Legend />
        {months.map((mo) => {
          const bestSet = new Set(mo.best.map((d) => ymd(d.date)));
          const touchySet = new Set(mo.touchy.map((d) => ymd(d.date)));
          const byDay = new Map(mo.days.map((d) => [ymd(d.date), d]));
          const listed = [...mo.best].sort((p, q) => q.score - p.score).slice(0, LISTED_PER_MONTH).sort((p, q) => p.date.getTime() - q.date.getTime());
          const lead = kindCount(mo.best)[0];
          const monthRetros = retros.filter((r) => r.start.date <= new Date(Date.UTC(mo.y, mo.m + 1, 0, 23)) && r.end.date >= new Date(Date.UTC(mo.y, mo.m, 1)));
          return (
            <div key={`${mo.y}-${mo.m}`} className={x.month}>
              <div className={x.monthHead}>
                <h3 className={x.monthName}>{MONTHS[mo.m]}</h3>
                <span className={x.monthYear}>{mo.y}</span>
              </div>
              <p className={s.p}>
                {mo.best.length} bright days{lead && lead.n > 1 ? `, with ${DAY_KIND[lead.k].title.toLowerCase()} days in the lead` : ''}
                {mo.touchy.length ? `, and ${mo.touchy.length} touchy ${mo.touchy.length === 1 ? 'day' : 'days'} to keep simple` : ''}.
                {monthRetros.map((r) => ` ${pointName(r.body)} is retrograde ${r.start.date <= new Date(Date.UTC(mo.y, mo.m, 1)) && r.end.date >= new Date(Date.UTC(mo.y, mo.m + 1, 0, 23)) ? 'all month' : 'for part of this month'}.`).join('')}
              </p>
              <div className={x.grid}>
                {DOW.map((d) => (
                  <span key={d} className={x.dow}>
                    {d}
                  </span>
                ))}
                {monthCells(mo.y, mo.m).map((d, i) => {
                  if (!d) return <span key={`e${i}`} className={x.day} data-empty="" />;
                  const key = ymd(d);
                  const score = byDay.get(key);
                  const best = bestSet.has(key) && score;
                  const touchy = touchySet.has(key);
                  const retro = score ? retroOn(d) : null;
                  return (
                    <span
                      key={key}
                      className={x.day}
                      data-best={best ? '' : undefined}
                      data-touchy={touchy ? '' : undefined}
                      style={{ ...(best ? kindVar(best.kind) : {}), ...(retro ? ({ '--retro': bodyByKey(retro.body).color } as React.CSSProperties) : {}), ...(score ? {} : { opacity: 0.35 }) }}
                    >
                      <span>{d.getUTCDate()}</span>
                      {best && <span className={x.dayKind}>{DAY_KIND[best.kind].title}</span>}
                      {touchy && <span className={x.dayTouchy}>Touchy</span>}
                      {retro && <span className={x.retroBar} />}
                    </span>
                  );
                })}
              </div>
              <ul className={x.dayList}>
                {listed.map((d) => {
                  const why = whyBest(d);
                  return (
                    <li key={ymd(d.date)} style={kindVar(d.kind)}>
                      <span className={x.dayDate}>{short(d.date)}</span>
                      <div>
                        <p className={x.dayTitle}>
                          <span className={x.dot} /> {DAY_KIND[d.kind].title}
                        </p>
                        <p className={x.dayWhy}>
                          {why.length ? `${why.join(' · ')} · ` : ''}
                          <span className={x.cell}>
                            Moon in <Glyph name={SIGNS[d.moonSign].key as SignKey} size={12} color={ELEMENT_COLORS[SIGNS[d.moonSign].element]} weight={2} /> {SIGNS[d.moonSign].name}
                          </span>
                        </p>
                        <p className={x.dayIdea}>Try this: {DAY_KIND[d.kind].ideas[dayIndex(d.date) % DAY_KIND[d.kind].ideas.length]}.</p>
                      </div>
                    </li>
                  );
                })}
                {mo.touchy
                  .slice()
                  .sort((p, q) => p.date.getTime() - q.date.getTime())
                  .map((d) => {
                    const why = whyTouchy(d);
                    return (
                      <li key={`t${ymd(d.date)}`}>
                        <span className={x.dayDate}>{short(d.date)}</span>
                        <div>
                          <p className={x.dayTitle}>
                            <span className={x.swatchTouchy} /> Touchy day
                          </p>
                          {why.length > 0 && <p className={x.dayWhy}>{why.join(' · ')}</p>}
                        </div>
                      </li>
                    );
                  })}
              </ul>
            </div>
          );
        })}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 3</p>
        <h2 className={s.h2}>The long chapters of your year</h2>
        <p className={s.p}>{slow.length ? LC_SLOW : LC_SLOW_EMPTY}</p>
        {slow.length > 0 && (
          <ul className={s.aspects}>
            {slow.map((c, i) => (
              <li key={i}>
                <p className={s.aspectName}>
                  <Glyph3D name={c.mover} size={28} color={bodyByKey(c.mover).color} ground="light" /> <Glyph name={c.def.kind} size={14} color={c.def.color} weight={2} /> {pointName(c.mover)} {c.def.kind} your relationship’s {POINT_LABEL[c.target]}
                </p>
                <p className={x.hitDate}>Exact {c.dates.map(long).join(' · ')}</p>
                <p className={s.aspectText}>{COUPLE_YEAR[c.mover as SlowPlanet][c.target][c.def.tone]}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 4</p>
        <h2 className={s.h2}>Venus and Mars turning back</h2>
        {retros.length === 0 && <p className={s.p}>{LC_NO_RETRO}</p>}
        {(
          [
            ['venus', venusRetros, VENUS_RETRO_COUPLE],
            ['mars', marsRetros, MARS_RETRO_COUPLE],
          ] as const
        ).map(([body, list, copy]) =>
          list.length === 0 ? null : (
            <div key={body} className={s.block}>
              <h3 className={s.h3}>
                <Glyph3D name={body} size={36} color={bodyByKey(body).color} ground="light" /> {pointName(body)} retrograde
              </h3>
              {list.map((r) => (
                <p key={r.start.date.getTime()} className={s.role}>
                  {long(r.start.date)} to {long(r.end.date)} · {SIGNS[Math.floor(r.start.lon / 30)].name}
                  {Math.floor(r.start.lon / 30) !== Math.floor(r.end.lon / 30) ? ` back to ${SIGNS[Math.floor(r.end.lon / 30)].name}` : ''}
                  {r.preShadow && r.postShadow ? ` · shadow ${long(r.preShadow)} to ${long(r.postShadow)}` : ''}
                </p>
              ))}
              {copy.text.map((t, i) => (
                <p key={i} className={s.p}>
                  {t}
                </p>
              ))}
              <ul className={x.ideas}>
                {copy.tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ),
        )}
        {retros.length > 0 && <p className={x.note}>{LC_SHADOW}</p>}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Closing</p>
        <h2 className={s.h2}>A year of good days</h2>
        {LC_CLOSING.map((t, i) => (
          <p key={i} className={s.p}>
            {t}
          </p>
        ))}
        <p className={s.small}>Days scored at noon UTC from the Moon, Mercury, Venus, Mars and Jupiter meeting both charts. Long chapters from the composite chart. Text written by Astronomads.</p>
      </section>
    </article>
  );
}

function Legend() {
  return (
    <div className={x.legend}>
      {KINDS.map((k) => (
        <span key={k} className={x.legendItem} style={kindVar(k)}>
          <span className={x.swatch} /> {DAY_KIND[k].title}
        </span>
      ))}
      <span className={x.legendItem}>
        <span className={x.swatchTouchy} /> Touchy
      </span>
      <span className={x.legendItem} style={{ '--retro': 'var(--p-venus)' } as React.CSSProperties}>
        <span className={x.swatchRetro} /> Venus retrograde
      </span>
      <span className={x.legendItem} style={{ '--retro': 'var(--p-mars)' } as React.CSSProperties}>
        <span className={x.swatchRetro} /> Mars retrograde
      </span>
    </div>
  );
}
