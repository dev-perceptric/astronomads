'use client';

import { useMemo } from 'react';
import { Glyph } from '@/components/Glyph';
import { useChart } from '@/components/useChart';
import { SIGNS } from '@/lib/astro/constants';
import { ordinal, pointColor, pointName } from '@/lib/astro/interpretations';
import { HOUSE_REALM, MOON_DAYS } from '@/lib/astro/readings';
import { localToUtc } from '@/lib/astro/time';
import { DURATION, type Transit } from '@/lib/astro/transits';
import type { BirthProfile } from '@/lib/profile';
import { HOROSCOPE, MOON_PHASE_DAY, NO_TIME } from '@/lib/reports/copy/forecast';
import { FAST, SLOW, fastOfDay, lunations, moonDay, passages, passesIn, retroTouches, strongestOfDay } from './forecastMath';
import { ASPECT_WORD, FastRow, PassageCard, SignMark, TransitMarks, fill, makeFmt, transitReading, transitTitle } from './forecastParts';
import type { DocProps } from './types';
import f from './forecast.module.css';
import s from './doc.module.css';

const first = (n: string) => n.split(' ')[0];
const birthLine = (p: BirthProfile) => {
  const [y, m, d] = p.date.split('-').map(Number);
  const dt = new Date(Date.UTC(2000, m - 1, d));
  dt.setUTCFullYear(y);
  return `${dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} · ${p.time ?? 'time unknown'} · ${p.city.name}, ${p.city.country}`;
};

/** The Personal Horoscope: one week from `from`, day by day, written like a weekly letter. */
export default function HoroscopeDoc({ a, from, full }: DocProps) {
  const chart = useChart(a);
  const fmt = useMemo(() => makeFmt(a.city.timeZone), [a.city.timeZone]);
  const fromMs = from.getTime();

  const week = useMemo(() => {
    if (!chart) return null;
    const [y, m, d] = fmt.key(new Date(fromMs)).split('-').map(Number);
    const local = (i: number) => {
      const dt = new Date(Date.UTC(y, m - 1, d + i, 12));
      return dt.toISOString().slice(0, 10);
    };
    const start = localToUtc(local(0), '00:00', fmt.timeZone);
    const end = localToUtc(local(7), '00:00', fmt.timeZone);
    // The day's strongest fast transit, moving on to the next one when yesterday already had it.
    let prev = '';
    const days = Array.from({ length: 7 }, (_, i) => {
      const noon = new Date(Date.UTC(y, m - 1, d + i, 12));
      const list = fastOfDay(chart, noon);
      const id = (t: Transit) => `${t.transit}-${t.def.kind}-${t.natal}`;
      const strong = list.find((t) => id(t) !== prev) ?? list[0] ?? strongestOfDay(chart, noon);
      prev = strong ? id(strong) : '';
      return { noon, moon: moonDay(chart, noon), strong };
    });
    const slow = passages(chart, SLOW, start, end).sort((x, z) => z.weight - x.weight);
    const fast = passages(chart, FAST, start, end)
      .map((p) => ({ p, at: passesIn(p, start, end)[0] }))
      .filter((e) => e.at)
      .sort((x, z) => x.at.getTime() - z.at.getTime());
    const lun = lunations(chart, start, end);
    const stations = retroTouches(chart, start, end).flatMap((r) => [r.start, r.end].filter((st) => st.date >= start && st.date < end).map((st) => ({ ...st, body: r.body })));
    return { start, end, days, slow, fast, lun, stations };
  }, [chart, fmt, fromMs]);

  if (!chart || !week) return null;
  const lastDay = new Date(week.end.getTime() - 60e3);
  const background = week.slow[0];
  const others = week.slow.slice(1, 4);
  const days = full ? week.days : week.days.slice(0, 2);

  return (
    <article className={s.doc}>
      <header className={s.cover}>
        <p className="nm-label">Personal Horoscope</p>
        <h1 className={s.coverName}>Your week</h1>
        <p className={s.coverMeta}>
          {a.name} · {birthLine(a)}
        </p>
        <dl className={f.mail}>
          <dt>From</dt>
          <dd>Astronomads</dd>
          <dt>To</dt>
          <dd>{first(a.name)}</dd>
          <dt>Subject</dt>
          <dd>
            Your week, {fmt.range(week.start, lastDay)}
          </dd>
        </dl>
      </header>

      <section className={s.chapter}>
        <p className={s.kicker}>This week</p>
        <h2 className={s.h2}>{fill(HOROSCOPE.greeting, { name: first(a.name) })}</h2>
        {!chart.timeKnown && <p className={f.note}>{NO_TIME}</p>}
        <p className={s.p}>{fill(HOROSCOPE.intro, { start: fmt.weekday(week.start), end: fmt.weekday(lastDay) })}</p>
        {(week.fast.length > 0 || week.lun.length > 0 || week.stations.length > 0) && (
          <>
            <p className={f.sub}>Dates to know</p>
            <ul className={f.timeline}>
              {[
                ...week.lun.map((l) => ({
                  at: l.date,
                  key: `l${l.date.getTime()}`,
                  body: (
                    <>
                      <Glyph name="moon" size={16} color={pointColor('moon')} weight={1.8} /> {l.kind === 'new' ? 'New Moon' : 'Full Moon'} in {SIGNS[l.sign].name}
                      {l.house ? `, your ${ordinal(l.house)} house` : ''}
                    </>
                  ),
                })),
                ...week.stations.map((st) => ({
                  at: st.date,
                  key: `s${st.body}${st.date.getTime()}`,
                  body: (
                    <>
                      <Glyph name={st.body} size={16} color={pointColor(st.body)} weight={1.8} /> {pointName(st.body)} turns {st.kind}
                    </>
                  ),
                })),
                ...week.fast.map(({ p, at }) => ({
                  at,
                  key: `f${p.mover}${p.natal}${p.def.kind}${at.getTime()}`,
                  body: (
                    <>
                      <TransitMarks mover={p.mover} kind={p.def.kind} color={p.def.color} natal={p.natal} /> {transitTitle(p.mover, p.def.kind, p.natal)}
                    </>
                  ),
                })),
              ]
                .sort((x, z) => x.at.getTime() - z.at.getTime())
                .map((line) => (
                  <li key={line.key}>
                    <b>
                      {fmt.wk(line.at)} {fmt.day(line.at)}
                    </b>
                    <span>{line.body}</span>
                  </li>
                ))}
            </ul>
          </>
        )}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>In the background</p>
        <h2 className={s.h2}>{HOROSCOPE.background}</h2>
        {background ? <PassageCard p={background} from={week.start} to={week.end} fmt={fmt} /> : <p className={s.p}>{HOROSCOPE.calmBackground}</p>}
        {others.length > 0 && (
          <>
            <p className={f.sub}>Also running</p>
            {others.map((p) => (
              <p key={`${p.mover}-${p.natal}-${p.def.kind}`} className={f.continues}>
                <TransitMarks mover={p.mover} kind={p.def.kind} color={p.def.color} natal={p.natal} /> {transitTitle(p.mover, p.def.kind, p.natal)}
                <span>in orb {fmt.range(p.start, p.end)}</span>
              </p>
            ))}
          </>
        )}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Day by day</p>
        <h2 className={s.h2}>Your seven days</h2>
        {days.map(({ noon, moon, strong }) => {
          const md = MOON_DAYS[moon.sign];
          const contact = moon.contacts[0];
          const dayFast = week.fast.filter((e) => fmt.key(e.at) === fmt.key(noon));
          return (
            <div key={noon.getTime()} className={f.day}>
              <p className={f.dayHead}>
                <span className={f.dayName}>{fmt.weekday(noon)}</span>
                <span className={f.dayMoon}>
                  <Glyph name="moon" size={14} color={pointColor('moon')} weight={1.8} /> Moon in {SIGNS[moon.sign].name} <SignMark sign={moon.sign} size={14} /> · {moon.phase}, {Math.round(moon.illumination * 100)}% lit
                </span>
              </p>
              {moon.entersAt && moon.enters !== null && (
                <p className={f.rowMeta}>
                  The Moon enters {SIGNS[moon.enters].name} at {fmt.time(moon.entersAt)}.
                </p>
              )}
              <p className={f.dayLine}>
                {MOON_PHASE_DAY[moon.phase]} {md.line}
              </p>
              <p className={f.leanLabel}>Lean into</p>
              <ul className={f.lean}>
                {md.leanInto.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className={f.leanLabel}>Let go of</p>
              <ul className={`${f.lean} ${f.leanOff}`}>
                {md.letGo.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <p className={f.sub}>What the Moon stirs</p>
              {contact ? (
                <>
                  <p className={f.rowTitle}>
                    <TransitMarks mover="moon" kind={contact.def.kind} color={contact.def.color} natal={contact.natal} />
                    The Moon {ASPECT_WORD[contact.def.kind]} your {pointName(contact.natal)}
                  </p>
                  <p className={f.rowText}>{transitReading('moon', contact.natal, contact.def.tone)}</p>
                </>
              ) : moon.house ? (
                <p className={f.rowText}>
                  The Moon moves through your {ordinal(moon.house)} house today, the part of your chart for {HOUSE_REALM[moon.house - 1]}. Give that area a little of your attention.
                </p>
              ) : (
                <p className={f.rowText}>The Moon makes no close contact to your chart today, so its sign sets the mood.</p>
              )}

              <p className={f.sub}>The day’s strongest transit</p>
              {strong ? (
                <div>
                  <p className={f.rowTitle}>
                    <TransitMarks mover={strong.transit} kind={strong.def.kind} color={strong.def.color} natal={strong.natal} />
                    {transitTitle(strong.transit, strong.def.kind, strong.natal)}
                  </p>
                  <p className={f.rowMeta}>
                    {strong.applying ? 'Building' : 'Fading'} · {strong.orb.toFixed(1)}° from exact · lasts {DURATION[strong.transit]}
                  </p>
                  <p className={f.rowText}>{transitReading(strong.transit, strong.natal, strong.def.tone)}</p>
                </div>
              ) : (
                <p className={f.rowText}>{HOROSCOPE.calmDay}</p>
              )}
              {dayFast.length > 0 && (
                <ul className={f.rows}>
                  {dayFast
                    .filter((e) => !(strong && e.p.mover === strong.transit && e.p.natal === strong.natal && e.p.def.kind === strong.def.kind))
                    .map(({ p, at }) => (
                      <FastRow key={`${p.mover}-${p.natal}-${at.getTime()}`} p={p} at={at} fmt={fmt} />
                    ))}
                </ul>
              )}
            </div>
          );
        })}
      </section>

      {!full && (
        <div className={s.locked} aria-hidden="true">
          {week.days.slice(2, 5).map(({ noon }) => (
            <p key={noon.getTime()} className={s.lockedLine}>
              {fmt.weekday(noon)}
            </p>
          ))}
        </div>
      )}

      {full && (
        <section className={s.chapter}>
          <p className={s.p}>{HOROSCOPE.signoff}</p>
          <p className={s.p}>{HOROSCOPE.team}</p>
          <p className={s.small}>
            Week of {fmt.long(week.start)}. Moon signs and phases are given for midday, and times in the time zone of {a.city.name}. Calculated from the true positions of the planets. Text written by Astronomads.
          </p>
        </section>
      )}
    </article>
  );
}
