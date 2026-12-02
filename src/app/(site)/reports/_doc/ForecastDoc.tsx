'use client';

import * as Astronomy from 'astronomy-engine';
import { useMemo, type ReactNode } from 'react';
import ChartWheel from '@/components/ChartWheel';
import { Glyph } from '@/components/Glyph';
import { useChart } from '@/components/useChart';
import { formatDegree, type Chart } from '@/lib/astro/chart';
import { SIGNS, type BodyKey } from '@/lib/astro/constants';
import { ordinal, pointColor, pointName } from '@/lib/astro/interpretations';
import { MOON_DAYS } from '@/lib/astro/readings';
import { localToUtc } from '@/lib/astro/time';
import type { BirthProfile } from '@/lib/profile';
import { catalogItem } from '@/lib/reports/catalog';
import {
  BEST_DAYS_INTRO,
  CALM_MONTH,
  CLOSING,
  EASY_DAYS_INTRO,
  FAST_THEME,
  HOW_TO_READ,
  KIND_INTRO,
  METHOD,
  NO_RETRO,
  NO_SLOW,
  NO_TIME,
  SLOW_THEME,
  SPAN_TONE,
} from '@/lib/reports/copy/forecast';
import {
  DAY,
  FAST,
  SLOW,
  dayScores,
  leadPlanet,
  lunations,
  overlaps,
  passageValue,
  passages,
  passesIn,
  pickDays,
  progressedSpan,
  retroTouches,
  slowIngresses,
  spanTone,
  type DayScore,
  type Lunation,
  type NatalKey,
  type Passage,
  type ProgressedSpan,
  type RetroTouch,
} from './forecastMath';
import { DayList, FastRow, Gantt, LunationRow, PassageCard, ProgressedBlock, RetroBlock, SignMark, TransitMarks, fill, makeFmt, monthsIn, transitTitle, type Fmt } from './forecastParts';
import type { DocProps } from './types';
import f from './forecast.module.css';
import s from './doc.module.css';

export type ForecastKind = 'horoscope-2027' | 'month' | 'season' | 'year-detailed' | 'two-year' | 'year';

type Win = { start: Date; end: Date; year: number };
type Ingress = { body: BodyKey; date: Date; sign: number };
type Station = { body: BodyKey; date: Date; lon: number; kind: 'retrograde' | 'direct' };
type Data = {
  slow: Passage[];
  fast: Passage[];
  fastEvents: { p: Passage; at: Date }[];
  lun: Lunation[];
  days: DayScore[];
  retros: RetroTouch[];
  stations: Station[];
  prog: ProgressedSpan | null;
  ingress: Ingress[];
};

const FAST_POINTS: Partial<Record<ForecastKind, NatalKey[]>> = {
  'year-detailed': ['sun', 'moon', 'asc', 'mc'],
  'horoscope-2027': ['sun', 'moon', 'mercury', 'venus', 'mars', 'asc', 'mc'],
};
const WITH_FAST: ForecastKind[] = ['month', 'season', 'year-detailed', 'horoscope-2027'];
const WITH_RETRO: ForecastKind[] = ['month', 'season', 'year-detailed', 'horoscope-2027'];
const WITH_LUNATIONS: ForecastKind[] = ['month', 'season', 'horoscope-2027'];
const WITH_INGRESS: ForecastKind[] = ['month', 'season', 'year-detailed', 'horoscope-2027'];

const pad2 = (n: number) => String(n).padStart(2, '0');
const addYears = (d: Date, n: number) => new Date(Date.UTC(d.getUTCFullYear() + n, d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes()));

/** The span each report covers, from the day it starts. */
function windowFor(kind: ForecastKind, from: Date, fmt: Fmt): Win {
  const [y, m] = fmt.key(from).split('-').map(Number);
  if (kind === 'month') {
    const ny = m === 12 ? y + 1 : y;
    const nm = m === 12 ? 1 : m + 1;
    const ey = nm === 12 ? ny + 1 : ny;
    const em = nm === 12 ? 1 : nm + 1;
    return { start: localToUtc(`${ny}-${pad2(nm)}-01`, '00:00', fmt.timeZone), end: localToUtc(`${ey}-${pad2(em)}-01`, '00:00', fmt.timeZone), year: ny };
  }
  if (kind === 'season') {
    let year = from.getUTCFullYear();
    let start = Astronomy.Seasons(year).dec_solstice.date;
    if (start <= from) start = Astronomy.Seasons(++year).dec_solstice.date;
    return { start, end: Astronomy.Seasons(year + 1).mar_equinox.date, year };
  }
  if (kind === 'horoscope-2027') {
    const year = from.getUTCMonth() >= 9 ? from.getUTCFullYear() + 1 : from.getUTCFullYear();
    return { start: localToUtc(`${year}-01-01`, '00:00', fmt.timeZone), end: localToUtc(`${year + 1}-01-01`, '00:00', fmt.timeZone), year };
  }
  return { start: from, end: addYears(from, kind === 'two-year' ? 2 : 1), year: y };
}

function build(kind: ForecastKind, chart: Chart, lat: number, win: Win): Data {
  const { start, end } = win;
  const slow = passages(chart, SLOW, start, end);
  const fast = WITH_FAST.includes(kind) ? passages(chart, FAST, start, end, FAST_POINTS[kind]) : [];
  const fastEvents = fast
    .map((p) => ({ p, at: passesIn(p, start, end)[0] }))
    .filter((e) => e.at)
    .sort((a, b) => a.at.getTime() - b.at.getTime());
  const days = kind === 'month' || kind === 'season' ? dayScores(chart, new Date(start.getTime() + 12 * 3600e3), Math.round((end.getTime() - start.getTime()) / DAY)) : [];
  const retros = WITH_RETRO.includes(kind) ? retroTouches(chart, start, end) : [];
  const stations: Station[] = [];
  for (const r of retros)
    for (const st of [r.start, r.end]) if (st.date >= start && st.date < end) stations.push({ body: r.body, date: st.date, lon: st.lon, kind: st.kind });
  stations.sort((a, b) => a.date.getTime() - b.date.getTime());
  return {
    slow,
    fast,
    fastEvents,
    lun: WITH_LUNATIONS.includes(kind) ? lunations(chart, start, end) : [],
    days,
    retros,
    stations,
    prog: kind === 'year-detailed' || kind === 'two-year' ? progressedSpan(chart, lat, start, end) : null,
    ingress: WITH_INGRESS.includes(kind) ? slowIngresses(start, end) : [],
  };
}

const birthLine = (p: BirthProfile) => {
  const [y, m, d] = p.date.split('-').map(Number);
  const dt = new Date(Date.UTC(2000, m - 1, d));
  dt.setUTCFullYear(y);
  return `${dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} · ${p.time ?? 'time unknown'} · ${p.city.name}, ${p.city.country}`;
};

/** The forecast reports: a month, the winter season, one or two years, or a calendar year horoscope. */
export default function ForecastDoc({ a, from, full, kind }: DocProps & { kind: ForecastKind }) {
  const chart = useChart(a);
  const fmt = useMemo(() => makeFmt(a.city.timeZone), [a.city.timeZone]);
  const fromMs = from.getTime();
  const win = useMemo(() => windowFor(kind, new Date(fromMs), fmt), [kind, fromMs, fmt]);
  const data = useMemo(() => (chart ? build(kind, chart, a.city.lat, win) : null), [chart, kind, a.city.lat, win]);
  if (!chart || !data) return null;

  const item = catalogItem(kind);
  const lastDay = new Date(win.end.getTime() - (kind === 'season' ? 0 : 60e3));
  const intro = KIND_INTRO[kind];
  const vars = { span: fmt.month(new Date(win.start.getTime() + DAY)), start: fmt.long(win.start), end: fmt.long(kind === 'season' ? win.end : lastDay), year: String(win.year) };

  let n = 0;
  const next = () => `Chapter ${++n}`;
  const chapters: ReactNode[] = [];

  chapters.push(
    <section key="intro" className={s.chapter}>
      <p className={s.kicker}>Before you start</p>
      <h2 className={s.h2}>How to read this forecast</h2>
      {!chart.timeKnown && <p className={f.note}>{NO_TIME}</p>}
      {intro.intro.map((t) => (
        <p key={t} className={s.p}>
          {fill(t, vars)}
        </p>
      ))}
      {(kind === 'year' ? HOW_TO_READ.slice(0, 1) : HOW_TO_READ).map((t) => (
        <p key={t} className={s.p}>
          {t}
        </p>
      ))}
    </section>,
  );

  const ctx: Ctx = { kind, chart, data, win, fmt, next };
  if (kind === 'month') chapters.push(...monthReport(ctx));
  else if (kind === 'season') chapters.push(...seasonReport(ctx));
  else if (kind === 'year-detailed') chapters.push(...yearDetailed(ctx));
  else if (kind === 'two-year') chapters.push(...twoYear(ctx));
  else if (kind === 'year') chapters.push(...yearStandard(ctx));
  else chapters.push(...horoscopeYear(ctx));

  return (
    <article className={s.doc}>
      <header className={s.cover}>
        <p className="nm-label">{item?.name ?? 'Forecast'}</p>
        <h1 className={s.coverName}>{a.name}</h1>
        <p className={s.coverMeta}>{birthLine(a)}</p>
        <p className={s.lead}>{intro.lead}</p>
        <p className={s.coverMeta}>
          {kind === 'month' ? fmt.month(new Date(win.start.getTime() + DAY)) : kind === 'horoscope-2027' ? `1 January to 31 December ${win.year}` : fmt.range(win.start, kind === 'season' ? win.end : lastDay)}
        </p>
        <div className={s.coverWheel}>
          <ChartWheel chart={chart} name={a.name} ground="light" />
        </div>
      </header>

      {full ? chapters : chapters.slice(0, 2)}

      {!full && (
        <div className={s.locked} aria-hidden="true">
          {data.slow.slice(0, 4).map((p) => (
            <p key={`${p.mover}-${p.natal}-${p.passes[0].getTime()}`} className={s.lockedLine}>
              {transitTitle(p.mover, p.def.kind, p.natal)}
            </p>
          ))}
        </div>
      )}

      {full && (
        <section className={s.chapter}>
          <p className={s.kicker}>Closing</p>
          <h2 className={s.h2}>Using your forecast</h2>
          <p className={s.p}>{CLOSING}</p>
          <p className={s.small}>{METHOD}</p>
        </section>
      )}
    </article>
  );
}

/* ---------- Shared pieces ---------- */

type Ctx = { kind: ForecastKind; chart: Chart; data: Data; win: Win; fmt: Fmt; next: () => string };

const passageKey = (p: Passage) => `${p.mover}-${p.natal}-${p.def.kind}-${p.passes[0].getTime()}`;

function Stats({ items }: { items: [number | string, string][] }) {
  return (
    <div className={f.stats}>
      {items.map(([v, l]) => (
        <div key={l} className={f.stat}>
          <span className={f.statNum}>{v}</span>
          <span className={f.statLabel}>{l}</span>
        </div>
      ))}
    </div>
  );
}

/** Slow chapters grouped by planet, each group opened by what that planet brings. */
function SlowChapters({ list, win, fmt, detail }: { list: Passage[]; win: Win; fmt: Fmt; detail: boolean }) {
  if (!list.length) return <p className={s.p}>{NO_SLOW}</p>;
  return (
    <>
      {SLOW.filter((b) => list.some((p) => p.mover === b)).map((b) => (
        <div key={b}>
          <h3 className={s.h3}>
            <Glyph name={b} size={24} color={pointColor(b)} weight={1.8} /> {pointName(b)}: {SLOW_THEME[b as keyof typeof SLOW_THEME].title}
          </h3>
          {detail && <p className={s.p}>{SLOW_THEME[b as keyof typeof SLOW_THEME].text}</p>}
          {list
            .filter((p) => p.mover === b)
            .map((p) => (
              <PassageCard key={passageKey(p)} p={p} from={win.start} to={win.end} fmt={fmt} detail={detail} />
            ))}
        </div>
      ))}
    </>
  );
}

/** One line for a slow chapter that keeps running through a month. */
function Continues({ p, from, to, fmt }: { p: Passage; from: Date; to: Date; fmt: Fmt }) {
  const exact = passesIn(p, from, to);
  return (
    <p className={f.continues}>
      <TransitMarks mover={p.mover} kind={p.def.kind} color={p.def.color} natal={p.natal} />
      {transitTitle(p.mover, p.def.kind, p.natal)}
      <span>
        {exact.length ? `exact ${exact.map((d) => fmt.day(d)).join(' and ')}` : p.start >= from ? `begins ${fmt.day(p.start)}` : p.end < to ? `fades by ${fmt.day(p.end)}` : 'in the background all month'}
      </span>
    </p>
  );
}

function StationLine({ st, fmt }: { st: Station; fmt: Fmt }) {
  return (
    <p className={f.continues}>
      <Glyph name={st.body} size={18} color={pointColor(st.body)} weight={1.8} />
      {pointName(st.body)} turns {st.kind} at {formatDegree(st.lon)} {SIGNS[Math.floor(st.lon / 30)].name}
      <span>{fmt.day(st.date)}</span>
    </p>
  );
}

function IngressLine({ g, fmt }: { g: Ingress; fmt: Fmt }) {
  return (
    <p className={f.continues}>
      <Glyph name={g.body} size={18} color={pointColor(g.body)} weight={1.8} />
      {pointName(g.body)} enters {SIGNS[g.sign].name} <SignMark sign={g.sign} />
      <span>{fmt.day(g.date)}</span>
    </p>
  );
}

function BestAndEasy({ days, n, fmt }: { days: DayScore[]; n: number; fmt: Fmt }) {
  const { best, easy } = pickDays(days, n);
  return (
    <div className={f.twoCol}>
      <div>
        <p className={f.sub}>Best days to act</p>
        <p className={f.rowMeta}>{BEST_DAYS_INTRO}</p>
        <DayList days={best} good fmt={fmt} />
      </div>
      <div>
        <p className={f.sub}>Days to go easy</p>
        <p className={f.rowMeta}>{EASY_DAYS_INTRO}</p>
        <DayList days={easy} good={false} fmt={fmt} />
      </div>
    </div>
  );
}

/** Passages with an exact pass inside a span. */
const exactWithin = (list: Passage[], from: Date, to: Date) => list.filter((p) => passesIn(p, from, to).length > 0);

/** The heaviest exact passes of the slow planets, in date order. */
function keyDates(list: Passage[], from: Date, to: Date, n: number) {
  const all = list.flatMap((p) => passesIn(p, from, to).map((at) => ({ p, at })));
  return all
    .sort((x, y) => y.p.weight - x.p.weight)
    .slice(0, n)
    .sort((x, y) => x.at.getTime() - y.at.getTime());
}

function KeyDates({ items, fmt }: { items: { p: Passage; at: Date }[]; fmt: Fmt }) {
  return (
    <ul className={f.timeline}>
      {items.map(({ p, at }) => (
        <li key={`${passageKey(p)}-${at.getTime()}`}>
          <b>{fmt.day(at)}</b>
          <span>
            <TransitMarks mover={p.mover} kind={p.def.kind} color={p.def.color} natal={p.natal} /> {transitTitle(p.mover, p.def.kind, p.natal)}
          </span>
        </li>
      ))}
    </ul>
  );
}

function LeadYear({ list, from, to }: { list: Passage[]; from: Date; to: Date }) {
  const lead = leadPlanet(list, from, to);
  const tone = spanTone(list.filter((p) => overlaps(p, from, to)));
  return (
    <>
      {lead && (
        <h3 className={s.h3}>
          <Glyph name={lead} size={24} color={pointColor(lead)} weight={1.8} /> The lead planet: {pointName(lead)}
        </h3>
      )}
      {lead && <p className={s.p}>{SLOW_THEME[lead as keyof typeof SLOW_THEME].year}</p>}
      <p className={s.p}>{list.length ? SPAN_TONE[tone] : NO_SLOW}</p>
    </>
  );
}

function Retros({ list, fmt, short }: { list: RetroTouch[]; fmt: Fmt; short?: boolean }) {
  if (!list.length) return <p className={s.p}>{NO_RETRO}</p>;
  return (
    <>
      {list.map((r) => (
        <RetroBlock key={`${r.body}-${r.start.date.getTime()}`} r={r} fmt={fmt} short={short} />
      ))}
    </>
  );
}

/* ---------- Monthly Forecast ---------- */

function monthReport({ data, win, fmt, next }: Ctx): ReactNode[] {
  const days = data.days;
  const all = [...exactWithin(data.slow, win.start, win.end), ...data.fastEvents.map((e) => e.p)];
  const byKey = (d: Date) => fmt.key(d);
  const { best, easy } = pickDays(days, 5);
  const bestKeys = new Set(best.map((d) => byKey(d.date)));
  const easyKeys = new Set(easy.map((d) => byKey(d.date)));
  return [
    <section key="glance" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Your month at a glance</h2>
      <Stats
        items={[
          [data.fastEvents.length, 'fast transits'],
          [data.slow.length, 'slow chapters'],
          [data.lun.length, 'new and full Moons'],
          [best.length, 'best days'],
        ]}
      />
      <p className={s.p}>{all.length ? SPAN_TONE[spanTone(all)] : CALM_MONTH}</p>
      <BestAndEasy days={days} n={5} fmt={fmt} />
    </section>,
    <section key="slow" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>The long chapters underneath</h2>
      <SlowChapters list={data.slow} win={win} fmt={fmt} detail />
    </section>,
    <section key="days" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Day by day</h2>
      {days.map((d) => {
        const k = byKey(d.date);
        const fast = data.fastEvents.filter((e) => byKey(e.at) === k);
        const slow = data.slow.flatMap((p) => p.passes.filter((x) => byKey(x) === k).map((at) => ({ p, at })));
        const lun = data.lun.filter((l) => byKey(l.date) === k);
        const st = data.stations.filter((x) => byKey(x.date) === k);
        const ing = data.ingress.filter((x) => byKey(x.date) === k);
        const moon = MOON_DAYS[d.moonSign];
        return (
          <div key={k} className={f.day}>
            <p className={f.dayHead}>
              <span className={f.dayName}>{fmt.weekday(d.date)}</span>
              <span className={f.dayMoon}>
                <Glyph name="moon" size={14} color={pointColor('moon')} weight={1.8} /> Moon in {SIGNS[d.moonSign].name} <SignMark sign={d.moonSign} size={14} />
              </span>
              {bestKeys.has(k) && <span className={`${f.tag} ${f.tagGood}`}>Best day</span>}
              {easyKeys.has(k) && <span className={`${f.tag} ${f.tagEasy}`}>Go easy</span>}
            </p>
            <p className={f.dayLine}>{moon.line}</p>
            {lun.map((l) => (
              <p key={l.date.getTime()} className={f.continues}>
                <Glyph name="moon" size={18} color={pointColor('moon')} weight={1.8} /> {l.kind === 'new' ? 'New Moon' : 'Full Moon'} in {SIGNS[l.sign].name}
                {l.house ? ` in your ${ordinal(l.house)} house` : ''}
                <span>
                  {fmt.time(l.date)}
                  {l.eclipse ? ` · ${l.eclipse}` : ''}
                </span>
              </p>
            ))}
            {st.map((x) => (
              <StationLine key={`${x.body}-${x.date.getTime()}`} st={x} fmt={fmt} />
            ))}
            {ing.map((g) => (
              <IngressLine key={`${g.body}-${g.date.getTime()}`} g={g} fmt={fmt} />
            ))}
            {(fast.length > 0 || slow.length > 0) && (
              <ul className={f.rows}>
                {slow.map(({ p, at }) => (
                  <FastRow key={`${passageKey(p)}-${at.getTime()}`} p={p} at={at} fmt={fmt} text={false} />
                ))}
                {fast.map(({ p, at }) => (
                  <FastRow key={`${passageKey(p)}-${at.getTime()}`} p={p} at={at} fmt={fmt} />
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </section>,
    <section key="moons" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>New and full Moons</h2>
      <ul className={f.rows}>
        {data.lun.map((l) => (
          <LunationRow key={l.date.getTime()} l={l} fmt={fmt} />
        ))}
      </ul>
    </section>,
  ];
}

/* ---------- Winter Forecast ---------- */

function seasonReport({ data, win, fmt, next }: Ctx): ReactNode[] {
  const months = monthsIn(win.start, win.end, fmt);
  const all = [...exactWithin(data.slow, win.start, win.end), ...data.fastEvents.map((e) => e.p)];
  return [
    <section key="glance" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Your winter at a glance</h2>
      <p className={s.p}>
        The solstice falls on {fmt.long(win.start)} at {fmt.time(win.start)}, and the equinox on {fmt.long(win.end)} at {fmt.time(win.end)}. These are the exact moments the Sun reaches 0° Capricorn and 0° Aries.
      </p>
      <Stats
        items={[
          [data.fastEvents.length, 'fast transits'],
          [data.slow.length, 'slow chapters'],
          [data.lun.length, 'new and full Moons'],
          [data.retros.length, 'retrogrades'],
        ]}
      />
      <p className={s.p}>{all.length ? SPAN_TONE[spanTone(all)] : CALM_MONTH}</p>
      {data.slow.length > 0 && <Gantt list={data.slow} from={win.start} to={win.end} fmt={fmt} />}
      <BestAndEasy days={data.days} n={6} fmt={fmt} />
    </section>,
    <section key="slow" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>The long chapters of the season</h2>
      <SlowChapters list={data.slow} win={win} fmt={fmt} detail />
    </section>,
    <section key="months" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Month by month</h2>
      {months.map((m) => {
        const fast = data.fastEvents.filter((e) => e.at >= m.start && e.at < m.end);
        const slowHere = data.slow.filter((p) => overlaps(p, m.start, m.end));
        const lun = data.lun.filter((l) => l.date >= m.start && l.date < m.end);
        const days = data.days.filter((d) => d.date >= m.start && d.date < m.end);
        const st = data.stations.filter((x) => x.date >= m.start && x.date < m.end);
        const ing = data.ingress.filter((x) => x.date >= m.start && x.date < m.end);
        const tone = [...exactWithin(slowHere, m.start, m.end), ...fast.map((e) => e.p)];
        return (
          <div key={m.label} className={f.month}>
            <h3 className={f.monthName}>{m.label}</h3>
            <p className={f.rowMeta}>{fmt.range(m.start, new Date(m.end.getTime() - 60e3))}</p>
            <p className={s.p}>{tone.length ? SPAN_TONE[spanTone(tone)] : CALM_MONTH}</p>
            {slowHere.length > 0 && <p className={f.sub}>Long chapters this month</p>}
            {slowHere.map((p) => (
              <Continues key={passageKey(p)} p={p} from={m.start} to={m.end} fmt={fmt} />
            ))}
            {(st.length > 0 || ing.length > 0) && <p className={f.sub}>In the sky</p>}
            {st.map((x) => (
              <StationLine key={`${x.body}-${x.date.getTime()}`} st={x} fmt={fmt} />
            ))}
            {ing.map((g) => (
              <IngressLine key={`${g.body}-${g.date.getTime()}`} g={g} fmt={fmt} />
            ))}
            {lun.length > 0 && <p className={f.sub}>New and full Moons</p>}
            <ul className={f.rows}>
              {lun.map((l) => (
                <LunationRow key={l.date.getTime()} l={l} fmt={fmt} />
              ))}
            </ul>
            {fast.length > 0 && <p className={f.sub}>Fast transits</p>}
            <ul className={f.rows}>
              {fast.map(({ p, at }) => (
                <FastRow key={`${passageKey(p)}-${at.getTime()}`} p={p} at={at} fmt={fmt} />
              ))}
            </ul>
            {days.length > 6 && <BestAndEasy days={days} n={3} fmt={fmt} />}
          </div>
        );
      })}
    </section>,
    <section key="retro" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Retrogrades in the season</h2>
      <Retros list={data.retros} fmt={fmt} />
    </section>,
  ];
}

/* ---------- Detailed 12 Month Forecast ---------- */

function yearDetailed({ data, win, fmt, next }: Ctx): ReactNode[] {
  const months = monthsIn(win.start, win.end, fmt);
  return [
    <section key="glance" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Your year at a glance</h2>
      <LeadYear list={data.slow} from={win.start} to={win.end} />
      <Stats
        items={[
          [data.slow.length, 'slow chapters'],
          [data.fastEvents.length, 'fast highlights'],
          [data.retros.length, 'retrogrades'],
          [data.slow.reduce((t, p) => t + passesIn(p, win.start, win.end).length, 0), 'exact passes'],
        ]}
      />
      {data.slow.length > 0 && <Gantt list={data.slow} from={win.start} to={win.end} fmt={fmt} />}
      <p className={f.sub}>Key dates of the year</p>
      <KeyDates items={keyDates(data.slow, win.start, win.end, 10)} fmt={fmt} />
    </section>,
    <section key="slow" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>The slow chapters</h2>
      <SlowChapters list={data.slow} win={win} fmt={fmt} detail />
    </section>,
    <section key="fast" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Fast planet highlights</h2>
      <p className={s.p}>These are the days the Sun, Mercury, Venus and Mars touch the four points that matter most in a chart: your Sun, your Moon, your Ascendant and your Midheaven. Each one lasts a few days and gives a month its sharpest moments.</p>
      {(['sun', 'mercury', 'venus', 'mars'] as const).map((b) => (
        <p key={b} className={f.continues}>
          <Glyph name={b} size={18} color={pointColor(b)} weight={1.8} />
          <span>{FAST_THEME[b]}</span>
        </p>
      ))}
      {months.map((m) => {
        const list = data.fastEvents.filter((e) => e.at >= m.start && e.at < m.end);
        if (!list.length) return null;
        return (
          <div key={m.label}>
            <p className={f.sub}>{m.label}</p>
            <ul className={f.rows}>
              {list.map(({ p, at }) => (
                <FastRow key={`${passageKey(p)}-${at.getTime()}`} p={p} at={at} fmt={fmt} />
              ))}
            </ul>
          </div>
        );
      })}
    </section>,
    <section key="retro" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Retrogrades of the year</h2>
      <Retros list={data.retros} fmt={fmt} />
    </section>,
    <section key="prog" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Your progressed Moon</h2>
      {data.prog && <ProgressedBlock prog={data.prog} fmt={fmt} withSun={false} />}
    </section>,
    <section key="timeline" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Month by month timeline</h2>
      {months.map((m) => (
        <div key={m.label}>
          <p className={f.sub}>{m.label}</p>
          <Timeline data={data} from={m.start} to={m.end} fmt={fmt} />
        </div>
      ))}
    </section>,
  ];
}

/** Every dated event of a span on one line each. */
function Timeline({ data, from, to, fmt }: { data: Data; from: Date; to: Date; fmt: Fmt }) {
  type Line = { at: Date; key: string; body: ReactNode };
  const lines: Line[] = [];
  const marks = (p: Passage) => <TransitMarks mover={p.mover} kind={p.def.kind} color={p.def.color} natal={p.natal} />;
  for (const p of data.slow) {
    if (p.start >= from && p.start < to) lines.push({ at: p.start, key: `s${passageKey(p)}`, body: <>{marks(p)} {transitTitle(p.mover, p.def.kind, p.natal)} comes into orb</> });
    for (const at of passesIn(p, from, to)) lines.push({ at, key: `x${passageKey(p)}${at.getTime()}`, body: <>{marks(p)} {transitTitle(p.mover, p.def.kind, p.natal)} is exact</> });
    if (p.end >= from && p.end < to) lines.push({ at: p.end, key: `e${passageKey(p)}`, body: <>{marks(p)} {transitTitle(p.mover, p.def.kind, p.natal)} ends</> });
  }
  for (const { p, at } of data.fastEvents) if (at >= from && at < to) lines.push({ at, key: `f${passageKey(p)}`, body: <>{marks(p)} {transitTitle(p.mover, p.def.kind, p.natal)}</> });
  for (const st of data.stations)
    if (st.date >= from && st.date < to)
      lines.push({ at: st.date, key: `r${st.body}${st.date.getTime()}`, body: <><Glyph name={st.body} size={18} color={pointColor(st.body)} weight={1.8} /> {pointName(st.body)} turns {st.kind}</> });
  for (const g of data.ingress)
    if (g.date >= from && g.date < to)
      lines.push({ at: g.date, key: `i${g.body}${g.date.getTime()}`, body: <><Glyph name={g.body} size={18} color={pointColor(g.body)} weight={1.8} /> {pointName(g.body)} enters {SIGNS[g.sign].name}</> });
  if (data.prog)
    for (const c of data.prog.moonChanges)
      if (c.date >= from && c.date < to)
        lines.push({ at: c.date, key: `pm${c.date.getTime()}`, body: <><Glyph name="moon" size={18} color={pointColor('moon')} weight={1.8} /> Progressed Moon enters {SIGNS[c.sign].name}</> });
  lines.sort((a, b) => a.at.getTime() - b.at.getTime());
  if (!lines.length) return <p className={f.rowMeta}>{CALM_MONTH}</p>;
  return (
    <ul className={f.timeline}>
      {lines.map((l) => (
        <li key={l.key}>
          <b>{fmt.day(l.at)}</b>
          <span>{l.body}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Detailed 2 Year Forecast ---------- */

function twoYear({ data, win, fmt, next }: Ctx): ReactNode[] {
  const mid = addYears(win.start, 1);
  const years = [
    { label: 'Year one', start: win.start, end: mid },
    { label: 'Year two', start: mid, end: win.end },
  ];
  return [
    <section key="glance" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Two years at a glance</h2>
      <LeadYear list={data.slow} from={win.start} to={win.end} />
      <Stats
        items={[
          [data.slow.length, 'slow chapters'],
          [data.slow.reduce((t, p) => t + passesIn(p, win.start, win.end).length, 0), 'exact passes'],
          [data.prog ? data.prog.moonChanges.length : 0, 'progressed Moon sign changes'],
        ]}
      />
      {data.slow.length > 0 && <Gantt list={data.slow} from={win.start} to={win.end} fmt={fmt} />}
    </section>,
    <section key="years" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Year by year</h2>
      {years.map((y) => {
        const here = data.slow.filter((p) => overlaps(p, y.start, y.end));
        return (
          <div key={y.label} className={f.month}>
            <h3 className={f.monthName}>{y.label}</h3>
            <p className={f.rowMeta}>{fmt.range(y.start, new Date(y.end.getTime() - 60e3))}</p>
            <LeadYear list={here} from={y.start} to={y.end} />
            {here.length > 0 && <p className={f.sub}>Chapters running this year</p>}
            <ul className={f.timeline}>
              {here.map((p) => (
                <li key={passageKey(p)}>
                  <b>{fmt.day(p.start < y.start ? y.start : p.start)}</b>
                  <span>
                    <TransitMarks mover={p.mover} kind={p.def.kind} color={p.def.color} natal={p.natal} /> {transitTitle(p.mover, p.def.kind, p.natal)}, in orb {fmt.range(p.start, p.end)}
                  </span>
                </li>
              ))}
            </ul>
            {here.length > 0 && <p className={f.sub}>Key dates</p>}
            <KeyDates items={keyDates(here, y.start, y.end, 6)} fmt={fmt} />
          </div>
        );
      })}
    </section>,
    <section key="slow" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>The slow chapters</h2>
      <SlowChapters list={data.slow} win={win} fmt={fmt} detail />
    </section>,
    <section key="prog" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Your progressed Moon and Sun</h2>
      {data.prog && <ProgressedBlock prog={data.prog} fmt={fmt} withSun />}
    </section>,
  ];
}

/* ---------- 12 Month Forecast (standard) ---------- */

function yearStandard({ data, win, fmt, next }: Ctx): ReactNode[] {
  return [
    <section key="glance" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Your year at a glance</h2>
      <LeadYear list={data.slow} from={win.start} to={win.end} />
      {data.slow.length > 0 && <Gantt list={data.slow} from={win.start} to={win.end} fmt={fmt} />}
    </section>,
    <section key="slow" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>The chapters of your year</h2>
      <SlowChapters list={data.slow} win={win} fmt={fmt} detail={false} />
    </section>,
  ];
}

/* ---------- Grand Horoscope ---------- */

function horoscopeYear({ data, win, fmt, next }: Ctx): ReactNode[] {
  const months = monthsIn(win.start, win.end, fmt);
  const scored = months.map((m) => {
    const list = [...exactWithin(data.slow, m.start, m.end), ...data.fastEvents.filter((e) => e.at >= m.start && e.at < m.end).map((e) => e.p)];
    const score = list.reduce((t, p) => t + passageValue(p), 0);
    const lift = [...list].sort((a, b) => passageValue(b) - passageValue(a))[0];
    const drag = [...list].sort((a, b) => passageValue(a) - passageValue(b))[0];
    return { m, score, lift, drag, list };
  });
  const ranked = [...scored].sort((a, b) => b.score - a.score);
  const bestMonths = ranked.slice(0, 3).filter((x) => x.score > 0);
  const gentleMonths = ranked.slice(-2).filter((x) => x.score < 0);
  const eclipses = data.lun.filter((l) => l.eclipse);
  const shown = new Set<string>();

  const out: ReactNode[] = [
    <section key="year" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Your {win.year}</h2>
      <LeadYear list={data.slow} from={win.start} to={win.end} />
      <Stats
        items={[
          [data.slow.length, 'slow chapters'],
          [data.fastEvents.length, 'fast transits'],
          [data.lun.length, 'new and full Moons'],
          [data.retros.length, 'retrogrades'],
        ]}
      />
      {data.slow.length > 0 && <Gantt list={data.slow} from={win.start} to={win.end} fmt={fmt} />}
      <div className={f.twoCol}>
        <div>
          <p className={f.sub}>Your strongest months</p>
          <ul className={f.dayList}>
            {bestMonths.map((x) => (
              <li key={x.m.label}>
                <b>{x.m.name}</b>
                <span>{x.lift && <><TransitMarks mover={x.lift.mover} kind={x.lift.def.kind} color={x.lift.def.color} natal={x.lift.natal} /> {transitTitle(x.lift.mover, x.lift.def.kind, x.lift.natal)}</>}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={f.sub}>Months to go gently</p>
          <ul className={f.dayList}>
            {gentleMonths.map((x) => (
              <li key={x.m.label}>
                <b>{x.m.name}</b>
                <span>{x.drag && <><TransitMarks mover={x.drag.mover} kind={x.drag.def.kind} color={x.drag.def.color} natal={x.drag.natal} /> {transitTitle(x.drag.mover, x.drag.def.kind, x.drag.natal)}</>}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className={f.sub}>Key dates of the year</p>
      <KeyDates items={keyDates(data.slow, win.start, win.end, 8)} fmt={fmt} />
      {eclipses.length > 0 && (
        <>
          <p className={f.sub}>Eclipses of {win.year}</p>
          <ul className={f.rows}>
            {eclipses.map((l) => (
              <LunationRow key={l.date.getTime()} l={l} fmt={fmt} />
            ))}
          </ul>
        </>
      )}
    </section>,
  ];

  for (const { m, list } of scored) {
    const slowHere = data.slow.filter((p) => overlaps(p, m.start, m.end));
    const fresh = slowHere.filter((p) => !shown.has(passageKey(p)));
    const running = slowHere.filter((p) => shown.has(passageKey(p)));
    for (const p of fresh) shown.add(passageKey(p));
    const fast = data.fastEvents.filter((e) => e.at >= m.start && e.at < m.end);
    const lun = data.lun.filter((l) => l.date >= m.start && l.date < m.end);
    const st = data.stations.filter((x) => x.date >= m.start && x.date < m.end);
    const ing = data.ingress.filter((x) => x.date >= m.start && x.date < m.end);
    out.push(
      <section key={m.label} className={s.chapter}>
        <p className={s.kicker}>{next()}</p>
        <h2 className={s.h2}>{m.label}</h2>
        <p className={s.p}>{list.length ? SPAN_TONE[spanTone(list)] : CALM_MONTH}</p>
        {running.length > 0 && <p className={f.sub}>Chapters still running</p>}
        {running.map((p) => (
          <Continues key={passageKey(p)} p={p} from={m.start} to={m.end} fmt={fmt} />
        ))}
        {fresh.length > 0 && <p className={f.sub}>{m.start.getTime() === win.start.getTime() ? 'The chapters you start the year with' : 'New chapters this month'}</p>}
        {fresh.map((p) => (
          <PassageCard key={passageKey(p)} p={p} from={win.start} to={win.end} fmt={fmt} />
        ))}
        {(st.length > 0 || ing.length > 0) && <p className={f.sub}>In the sky</p>}
        {st.map((x) => (
          <StationLine key={`${x.body}-${x.date.getTime()}`} st={x} fmt={fmt} />
        ))}
        {ing.map((g) => (
          <IngressLine key={`${g.body}-${g.date.getTime()}`} g={g} fmt={fmt} />
        ))}
        {lun.length > 0 && <p className={f.sub}>New and full Moons</p>}
        <ul className={f.rows}>
          {lun.map((l) => (
            <LunationRow key={l.date.getTime()} l={l} fmt={fmt} />
          ))}
        </ul>
        {fast.length > 0 && <p className={f.sub}>Fast transits</p>}
        <ul className={f.rows}>
          {fast.map(({ p, at }) => (
            <FastRow key={`${passageKey(p)}-${at.getTime()}`} p={p} at={at} fmt={fmt} />
          ))}
        </ul>
      </section>,
    );
  }

  out.push(
    <section key="retro" className={s.chapter}>
      <p className={s.kicker}>{next()}</p>
      <h2 className={s.h2}>Retrogrades of {win.year}</h2>
      <Retros list={data.retros} fmt={fmt} />
    </section>,
  );
  return out;
}
