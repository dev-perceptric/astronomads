'use client';

import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { formatDegree } from '@/lib/astro/chart';
import { ELEMENT_COLORS, SIGNS, type AspectKind, type BodyKey } from '@/lib/astro/constants';
import { ordinal, pointColor, pointName } from '@/lib/astro/interpretations';
import type { Harmony } from '@/lib/astro/interpretations/angleAspects';
import { PROG_MOON_PHASE, PROG_MOON_SIGN, PROG_SUN_SIGN } from '@/lib/astro/interpretations/cycles';
import { RETRO, type RetroPlanet } from '@/lib/astro/interpretations/returns';
import { TRANSIT_FAST } from '@/lib/astro/interpretations/transitsFast';
import { TRANSIT_SLOW } from '@/lib/astro/interpretations/transitsSlow';
import { POINT_THEME } from '@/lib/astro/readings';
import { localToUtc } from '@/lib/astro/time';
import type { Transit } from '@/lib/astro/transits';
import { PHASES } from '@/lib/astro/timing';
import {
  ECLIPSE_NOTE,
  FULL_MOON_HOUSE,
  FULL_MOON_SIGN,
  LUNATION_TOUCH,
  NEW_MOON_HOUSE,
  NEW_MOON_SIGN,
  PASS_COUNT,
  PROG_INTRO,
  RETRO_TOUCH,
  TONE_LABEL,
  TRANSIT_HOUSE,
} from '@/lib/reports/copy/forecast';
import { DAY, type DayScore, type Lunation, type NatalKey, type Passage, type ProgressedSpan, type RetroTouch } from './forecastMath';
import f from './forecast.module.css';
import s from './doc.module.css';

/* ---------- Words and dates ---------- */

export const ASPECT_WORD: Record<AspectKind, string> = { conjunction: 'conjunct', sextile: 'sextile', square: 'square', trine: 'trine', opposition: 'opposite' };

type Table = Record<string, Record<string, Record<Harmony, string>>>;
const TRANSIT_ALL: Table = { ...(TRANSIT_FAST as Table), ...(TRANSIT_SLOW as Table) };
/** The reading for a planet in the sky making an aspect to a natal point. */
export const transitReading = (mover: BodyKey, natal: NatalKey, tone: Harmony) => TRANSIT_ALL[mover]?.[natal]?.[tone] ?? '';
export const transitTitle = (mover: BodyKey, kind: AspectKind, natal: NatalKey) => `${pointName(mover)} ${ASPECT_WORD[kind]} your ${pointName(natal)}`;

export const joinList = (items: string[]) => (items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);
export const sentences = (text: string, n: number) => (text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text]).slice(0, n).join('').trim();
export const fill = (t: string, v: Record<string, string>) => t.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '');

export function lasting(ms: number): string {
  const d = ms / DAY;
  if (d < 1.5) return 'about a day';
  if (d < 11) return `about ${Math.round(d)} days`;
  if (d < 45) return `about ${Math.round(d / 7)} weeks`;
  const m = Math.round(d / 30.44);
  if (m < 18) return m === 1 ? 'about a month' : `about ${m} months`;
  return `about ${(d / 365.25).toFixed(1).replace(/\.0$/, '')} years`;
}

export type Fmt = ReturnType<typeof makeFmt>;

/** Date formats in the birth place's time zone. */
export function makeFmt(timeZone: string) {
  const make = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone, ...o });
  const day = make({ day: 'numeric', month: 'short' });
  const date = make({ day: 'numeric', month: 'short', year: 'numeric' });
  const long = make({ day: 'numeric', month: 'long', year: 'numeric' });
  const weekday = make({ weekday: 'long', day: 'numeric', month: 'long' });
  const wk = make({ weekday: 'short' });
  const time = make({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const month = make({ month: 'long', year: 'numeric' });
  const monthName = make({ month: 'long' });
  const monthShort = make({ month: 'short' });
  const key = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
  return {
    timeZone,
    day: (d: Date) => day.format(d),
    date: (d: Date) => date.format(d),
    long: (d: Date) => long.format(d),
    weekday: (d: Date) => weekday.format(d),
    wk: (d: Date) => wk.format(d),
    time: (d: Date) => time.format(d),
    month: (d: Date) => month.format(d),
    monthName: (d: Date) => monthName.format(d),
    monthShort: (d: Date) => monthShort.format(d),
    /** YYYY-MM-DD in the birth place's time zone */
    key: (d: Date) => key.format(d),
    /** "3 to 9 Jan 2027" or "28 Dec to 3 Jan 2027" */
    range: (a: Date, b: Date) => {
      const sameYear = date.format(a).slice(-4) === date.format(b).slice(-4);
      return `${sameYear ? day.format(a) : date.format(a)} to ${date.format(b)}`;
    },
  };
}

/** Local month spans between two moments, clipped to them. */
export function monthsIn(start: Date, end: Date, fmt: Fmt): { start: Date; end: Date; label: string; name: string }[] {
  const out: { start: Date; end: Date; label: string; name: string }[] = [];
  let [y, m] = fmt.key(start).split('-').map(Number);
  for (let guard = 0; guard < 40; guard++) {
    const a = localToUtc(`${y}-${String(m).padStart(2, '0')}-01`, '00:00', fmt.timeZone);
    const ny = m === 12 ? y + 1 : y;
    const nm = m === 12 ? 1 : m + 1;
    const b = localToUtc(`${ny}-${String(nm).padStart(2, '0')}-01`, '00:00', fmt.timeZone);
    if (a >= end) break;
    const mid = new Date(Math.max(a.getTime(), start.getTime()) + 3600e3);
    out.push({ start: a < start ? start : a, end: b > end ? end : b, label: fmt.month(mid), name: fmt.monthName(mid) });
    y = ny;
    m = nm;
  }
  return out;
}

/* ---------- Small marks ---------- */

/** A natal point's symbol: the planet glyph, or AC and MC in a ring. */
export function NatalMark({ k, size = 18 }: { k: NatalKey; size?: number }) {
  if (k === 'asc' || k === 'mc') return <span className={f.angle} style={{ width: size + 8, height: size + 8 }}>{k === 'asc' ? 'AC' : 'MC'}</span>;
  return <Glyph name={k} size={size} color={pointColor(k)} weight={1.8} />;
}

export function SignMark({ sign, size = 16 }: { sign: number; size?: number }) {
  const sg = SIGNS[sign];
  return <Glyph name={sg.key as SignKey} size={size} color={ELEMENT_COLORS[sg.element]} weight={1.8} />;
}

/** "Venus △ Sun" in symbols, for compact rows. */
export function TransitMarks({ mover, kind, color, natal }: { mover: BodyKey; kind: AspectKind; color: string; natal: NatalKey }) {
  return (
    <>
      <Glyph name={mover} size={18} color={pointColor(mover)} weight={1.8} />
      <Glyph name={kind} size={13} color={color} weight={2} />
      <NatalMark k={natal} size={16} />
    </>
  );
}

/* ---------- Time bars ---------- */

const pct = (t: number, from: Date, to: Date) => Math.min(100, Math.max(0, ((t - from.getTime()) / (to.getTime() - from.getTime())) * 100));

function TimeBar({ p, from, to }: { p: Passage; from: Date; to: Date }) {
  const a = pct(p.start.getTime(), from, to);
  const b = pct(p.end.getTime(), from, to);
  return (
    <div className={f.bar} aria-hidden="true">
      <span className={f.barSpan} style={{ left: `${a}%`, width: `${Math.max(1, b - a)}%`, background: p.def.color }} />
      {p.passes
        .filter((d) => d >= from && d <= to)
        .map((d) => (
          <span key={d.getTime()} className={f.barTick} style={{ left: `${pct(d.getTime(), from, to)}%`, background: p.def.color }} />
        ))}
    </div>
  );
}

/** Every slow chapter on one chart: a row each, months across the top. */
export function Gantt({ list, from, to, fmt }: { list: Passage[]; from: Date; to: Date; fmt: Fmt }) {
  const months = monthsIn(from, to, fmt);
  const every = months.length > 15 ? 3 : 1;
  return (
    <div className={f.gantt} role="img" aria-label="Timeline of the slow planet chapters">
      <div className={f.ganttHead}>
        <span />
        <div className={f.ganttMonths}>
          {months.map((m, i) => (
            <span key={m.label} style={{ flexGrow: m.end.getTime() - m.start.getTime() }}>
              {i % every === 0 ? fmt.monthShort(new Date(m.start.getTime() + 3600e3)) : ''}
            </span>
          ))}
        </div>
      </div>
      {list.map((p) => {
        const a = pct(p.start.getTime(), from, to);
        const b = pct(p.end.getTime(), from, to);
        return (
          <div key={`${p.mover}-${p.natal}-${p.def.kind}-${p.passes[0].getTime()}`} className={f.ganttRow}>
            <span className={f.ganttLabel}>
              <TransitMarks mover={p.mover} kind={p.def.kind} color={p.def.color} natal={p.natal} />
              <span>
                {pointName(p.mover)} {ASPECT_WORD[p.def.kind]} {p.natal === 'asc' ? 'AC' : p.natal === 'mc' ? 'MC' : pointName(p.natal)}
              </span>
            </span>
            <span className={f.ganttTrack}>
              <span className={f.ganttSpan} style={{ left: `${a}%`, width: `${Math.max(0.8, b - a)}%`, background: p.def.color }} />
              {p.passes
                .filter((d) => d >= from && d <= to)
                .map((d) => (
                  <span key={d.getTime()} className={f.ganttTick} style={{ left: `${pct(d.getTime(), from, to)}%`, background: p.def.color }} />
                ))}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- A slow chapter ---------- */

export function PassageCard({ p, from, to, fmt, detail = true }: { p: Passage; from: Date; to: Date; fmt: Fmt; detail?: boolean }) {
  const reading = transitReading(p.mover, p.natal, p.def.tone);
  const count = p.passes.length === 1 ? PASS_COUNT.one : p.passes.length === 3 ? PASS_COUNT.three : PASS_COUNT.many;
  return (
    <div className={f.chapterCard}>
      <h3 className={f.cardHead}>
        <span className={f.cardGlyphs}>
          <Glyph3D name={p.mover} size={42} color={pointColor(p.mover)} ground="light" />
          <Glyph name={p.def.kind} size={16} color={p.def.color} weight={2} />
          <NatalMark k={p.natal} size={22} />
        </span>
        <span>
          <span className={f.cardTitle}>{transitTitle(p.mover, p.def.kind, p.natal)}</span>
          <span className={f.cardMeta}>
            In orb {fmt.range(p.start, p.end)} · {lasting(p.end.getTime() - p.start.getTime())}
          </span>
        </span>
      </h3>
      <TimeBar p={p} from={from} to={to} />
      <span className={f.tone} style={{ color: p.def.color }}>
        {TONE_LABEL[p.def.tone]}
      </span>
      <ul className={f.passes}>
        {p.passes.map((d, i) => (
          <li key={d.getTime()}>
            <span>{p.passes.length > 1 ? `Exact pass ${i + 1}` : 'Exact'}</span>
            <b>{fmt.date(d)}</b>
            {(d < from || d >= to) && <span className={s.small}>(outside this forecast)</span>}
          </li>
        ))}
      </ul>
      <p className={s.p}>{reading}</p>
      {detail && (
        <>
          <p className={s.p}>{count}</p>
          {p.house && <p className={s.p}>{TRANSIT_HOUSE[p.house - 1]}</p>}
        </>
      )}
    </div>
  );
}

/* ---------- Dated rows ---------- */

/** A fast transit: its exact moment, how long it lasts and its reading. */
export function FastRow({ p, at, fmt, text = true }: { p: Passage; at: Date; fmt: Fmt; text?: boolean }) {
  const again = p.passes.filter((d) => d.getTime() !== at.getTime());
  return (
    <li className={f.row}>
      <span className={f.rowDate}>
        {fmt.day(at)}
        <small>
          {fmt.wk(at)} {fmt.time(at)}
        </small>
      </span>
      <div>
        <p className={f.rowTitle}>
          <TransitMarks mover={p.mover} kind={p.def.kind} color={p.def.color} natal={p.natal} />
          {transitTitle(p.mover, p.def.kind, p.natal)}
        </p>
        <p className={f.rowMeta}>
          {TONE_LABEL[p.def.tone]} · in orb {fmt.range(p.start, p.end)}, {lasting(p.end.getTime() - p.start.getTime())}
          {again.length > 0 && ` · exact again ${joinList(again.map((d) => fmt.day(d)))}`}
        </p>
        {text && <p className={f.rowText}>{transitReading(p.mover, p.natal, p.def.tone)}</p>}
      </div>
    </li>
  );
}

export function LunationRow({ l, fmt }: { l: Lunation; fmt: Fmt }) {
  const sg = SIGNS[l.sign];
  const touch = l.touches[0];
  return (
    <li className={f.row}>
      <span className={f.rowDate}>
        {fmt.day(l.date)}
        <small>
          {fmt.wk(l.date)} {fmt.time(l.date)}
        </small>
      </span>
      <div>
        <p className={f.rowTitle}>
          <Glyph name="moon" size={18} color={pointColor('moon')} weight={1.8} />
          {l.kind === 'new' ? 'New Moon' : 'Full Moon'} in {sg.name} <SignMark sign={l.sign} />
        </p>
        <p className={f.rowMeta}>
          {formatDegree(l.lon)} {sg.name}
          {l.house ? ` · your ${ordinal(l.house)} house` : ''}
          {l.eclipse ? ` · ${l.eclipse}` : ''}
        </p>
        <p className={f.rowText}>{(l.kind === 'new' ? NEW_MOON_SIGN : FULL_MOON_SIGN)[l.sign]}</p>
        {l.house && <p className={f.rowText}>{(l.kind === 'new' ? NEW_MOON_HOUSE : FULL_MOON_HOUSE)[l.house - 1]}</p>}
        {touch && <p className={f.rowText}>{fill(LUNATION_TOUCH, { point: pointName(touch.key), theme: POINT_THEME[touch.key] })}</p>}
        {l.eclipse && <p className={f.rowText}>{ECLIPSE_NOTE}</p>}
      </div>
    </li>
  );
}

const dayReason = (t: Transit | null) =>
  t ? (
    <>
      <TransitMarks mover={t.transit} kind={t.def.kind} color={t.def.color} natal={t.natal} /> {transitTitle(t.transit, t.def.kind, t.natal)}
    </>
  ) : null;

/** A short list of days with the transit behind each. */
export function DayList({ days, good, fmt }: { days: DayScore[]; good: boolean; fmt: Fmt }) {
  return (
    <ul className={f.dayList}>
      {days.map((d) => (
        <li key={d.date.getTime()}>
          <b>
            {fmt.wk(d.date)} {fmt.day(d.date)}
          </b>
          <span>{dayReason(good ? d.lift : d.drag)}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Retrogrades ---------- */

export function RetroBlock({ r, fmt, short = false }: { r: RetroTouch; fmt: Fmt; short?: boolean }) {
  const info = RETRO[r.body as RetroPlanet];
  const pts = r.points.map((k) => pointName(k));
  const them = r.points.map((k) => `your ${POINT_THEME[k]}`);
  return (
    <div className={f.chapterCard}>
      <h3 className={f.cardHead}>
        <Glyph3D name={r.body} size={40} color={pointColor(r.body)} ground="light" />
        <span>
          <span className={f.cardTitle}>{pointName(r.body)} retrograde</span>
          <span className={f.cardMeta}>
            {fmt.range(r.start.date, r.end.date)} · from {formatDegree(r.start.lon)} {SIGNS[Math.floor(r.start.lon / 30)].name} back to {formatDegree(r.end.lon)} {SIGNS[Math.floor(r.end.lon / 30)].name}
          </span>
        </span>
      </h3>
      <ul className={f.passes}>
        {r.preShadow && (
          <li>
            <span>Shadow begins</span> <b>{fmt.date(r.preShadow)}</b>
          </li>
        )}
        <li>
          <span>Turns retrograde</span> <b>{fmt.date(r.start.date)}</b>
        </li>
        <li>
          <span>Turns direct</span> <b>{fmt.date(r.end.date)}</b>
        </li>
        {r.postShadow && (
          <li>
            <span>Shadow ends</span> <b>{fmt.date(r.postShadow)}</b>
          </li>
        )}
      </ul>
      <p className={s.p}>{sentences(info.now, short ? 2 : 3)}</p>
      <p className={s.p}>
        {pts.length ? fill(RETRO_TOUCH.points, { planet: pointName(r.body), points: joinList(pts), them: joinList(them) }) : RETRO_TOUCH.none}{' '}
        {r.houses.length > 0 && fill(RETRO_TOUCH.houses, { houses: `${joinList(r.houses.map(ordinal))} ${r.houses.length > 1 ? 'houses' : 'house'}` })}
      </p>
      {!short && (
        <ul className={f.lean}>
          {info.tips.slice(0, 2).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- Progressions ---------- */

export function ProgressedBlock({ prog, fmt, withSun }: { prog: ProgressedSpan; fmt: Fmt; withSun: boolean }) {
  const phase = PROG_MOON_PHASE[prog.phase];
  return (
    <>
      <p className={s.p}>{PROG_INTRO}</p>
      <h3 className={s.h3}>
        <Glyph3D name="moon" size={34} color={pointColor('moon')} ground="light" /> Progressed Moon in {SIGNS[prog.moonSign].name} <SignMark sign={prog.moonSign} size={22} />
      </h3>
      <p className={f.rowMeta}>
        {formatDegree(prog.moonLon)} {SIGNS[prog.moonSign].name}
        {prog.moonChanges.map((c) => ` · enters ${SIGNS[c.sign].name} on ${fmt.date(c.date)}`).join('')}
      </p>
      <p className={s.p}>{PROG_MOON_SIGN[prog.moonSign]}</p>
      {prog.moonChanges.map((c) => (
        <div key={c.date.getTime()}>
          <h3 className={s.h3}>
            From {fmt.date(c.date)}: Moon in {SIGNS[c.sign].name} <SignMark sign={c.sign} size={22} />
          </h3>
          <p className={s.p}>{PROG_MOON_SIGN[c.sign]}</p>
        </div>
      ))}
      <h3 className={s.h3}>Your progressed lunation: {PHASES[prog.phase]}</h3>
      <p className={f.rowMeta}>
        This phase runs from {fmt.date(prog.phaseStart)} to {fmt.date(prog.phaseEnd)}
        {prog.phaseChanges.map((c) => ` · ${PHASES[c.phase]} phase from ${fmt.date(c.date)}`).join('')}
      </p>
      <p className={s.p}>{phase.text}</p>
      {withSun && (
        <>
          <h3 className={s.h3}>
            <Glyph3D name="sun" size={34} color={pointColor('sun')} ground="light" /> Progressed Sun in {SIGNS[prog.sunSign].name} <SignMark sign={prog.sunSign} size={22} />
          </h3>
          <p className={f.rowMeta}>
            {formatDegree(prog.sunLon)} {SIGNS[prog.sunSign].name}
            {prog.sunChanges.map((c) => ` · enters ${SIGNS[c.sign].name} on ${fmt.date(c.date)}`).join('')}
          </p>
          <p className={s.p}>{PROG_SUN_SIGN[prog.sunSign]}</p>
          {prog.sunChanges.map((c) => (
            <p key={c.date.getTime()} className={s.p}>
              {PROG_SUN_SIGN[c.sign]}
            </p>
          ))}
        </>
      )}
    </>
  );
}
