'use client';

import { useMemo } from 'react';
import ChartWheel from '@/components/ChartWheel';
import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { useChart } from '@/components/useChart';
import { formatDegree, positionsAt, type Chart, type PointKey } from '@/lib/astro/chart';
import { ELEMENT_COLORS, SIGNS, norm, type AspectKind, type BodyKey, type NodeKey } from '@/lib/astro/constants';
import { IN_HOUSE, IN_SIGN, aspectReading, ordinal, pointColor, pointName, pointPosition } from '@/lib/astro/interpretations';
import { TRANSIT_SLOW } from '@/lib/astro/interpretations/transitsSlow';
import { exactHits } from '@/lib/astro/relate';
import { crossings, engineOf } from '@/lib/astro/timing';
import type { BirthProfile } from '@/lib/profile';
import { ENTERS, HOUSE_THEME, INTRO, JUPITER_HOUSE, MC_RULER_HOUSE, MC_SIGN, NO_TIME, SATURN_HOUSE, SECOND_SIGN, SETTINGS, SIXTH_SIGN, STEP_BY_ELEMENT, SUN_HOUSE, SUN_SIGN_WORK } from '@/lib/reports/copy/career';
import { SIGN_FACTS } from '@/lib/zodiac/signs';
import type { DocProps } from './types';
import s from './doc.module.css';
import c from './career.module.css';

const YEARS_AHEAD = 2;
const VERB: Record<AspectKind, string> = { conjunction: 'meets', sextile: 'sextile', square: 'square', trine: 'trine', opposition: 'opposite' };
const MOVERS = ['jupiter', 'saturn'] as const;
type Mover = (typeof MOVERS)[number];

const birthLine = (p: BirthProfile) => {
  const [y, m, d] = p.date.split('-').map(Number);
  const dt = new Date(Date.UTC(2000, m - 1, d));
  dt.setUTCFullYear(y);
  return `${dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} · ${p.time ?? 'time unknown'} · ${p.city.name}, ${p.city.country}`;
};

const signOfLon = (lon: number) => Math.floor(lon / 30) % 12;
const bodyPos = (chart: Chart, k: BodyKey) => chart.placements.find((p) => p.body === k)!;

const lonAt = (k: BodyKey, d: Date) => positionsAt(d).find((x) => x.body === k)!.lon;
const movingForward = (k: BodyKey, d: Date) => norm(lonAt(k, new Date(d.getTime() + 86400e3)) - lonAt(k, new Date(d.getTime() - 86400e3)) + 180) - 180 > 0;

/** One dated career event in the next two years: an exact aspect from Jupiter or Saturn, or one of them entering a work house. */
type TimelineItem = { key: string; dates: Date[]; mover: Mover; title: string; text: string; glyph?: { kind: AspectKind; color: string } };

function careerTimeline(chart: Chart, from: Date): TimelineItem[] {
  const to = new Date(from.getTime());
  to.setUTCFullYear(to.getUTCFullYear() + YEARS_AHEAD);
  const targets: { key: string; lon: number }[] = chart.mc !== null ? [{ key: 'mc', lon: chart.mc }] : [];
  for (const k of ['sun', 'saturn', ...(chart.mc === null ? (['jupiter'] as const) : [])] as BodyKey[]) targets.push({ key: k, lon: bodyPos(chart, k).lon });

  const items: TimelineItem[] = [];
  const groups = new Map<string, TimelineItem>();
  for (const h of exactHits([...MOVERS], targets, from, to)) {
    const mover = h.mover as Mover;
    const text = TRANSIT_SLOW[mover]?.[h.target]?.[h.def.tone];
    if (!text) continue;
    const key = `${mover}-${h.def.kind}-${h.target}`;
    const g = groups.get(key);
    if (g) g.dates.push(h.date);
    else {
      const item: TimelineItem = { key, dates: [h.date], mover, title: `${pointName(mover)} ${VERB[h.def.kind]} your ${pointName(h.target as PointKey)}`, text, glyph: { kind: h.def.kind, color: h.def.color } };
      groups.set(key, item);
      items.push(item);
    }
  }

  if (chart.houses) {
    for (const mover of MOVERS) {
      for (const house of [2, 6, 10] as const) {
        // Only forward crossings count as entering; a retrograde step back over the cusp only pauses the story.
        const dates = crossings(engineOf(mover), chart.houses[house - 1], from, to).filter((d) => movingForward(mover, d));
        if (!dates.length) continue;
        items.push({ key: `${mover}-enters-${house}`, dates, mover, title: house === 10 && chart.houseSystem === 'placidus' ? `${pointName(mover)} crosses your Midheaven` : `${pointName(mover)} enters your ${ordinal(house)} house`, text: ENTERS[mover][house] });
      }
    }
  }
  for (const it of items) it.dates.sort((a, b) => a.getTime() - b.getTime());
  return items.sort((a, b) => a.dates[0].getTime() - b.dates[0].getTime());
}

/** The Career and Calling report. Works with or without a birth time. */
export default function CareerDoc({ a, from, full }: DocProps) {
  const chart = useChart(a);
  const timeline = useMemo(() => (chart ? careerTimeline(chart, from) : []), [chart, from]);
  if (!chart) return null;

  const fmt = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: a.city.timeZone });
  const timed = chart.mc !== null && chart.houses !== null;
  const sun = bodyPos(chart, 'sun');
  const saturn = bodyPos(chart, 'saturn');
  const jupiter = bodyPos(chart, 'jupiter');
  const mars = bodyPos(chart, 'mars');

  const mcSign = chart.mc !== null ? signOfLon(chart.mc) : null;
  const ruler = mcSign !== null ? (SIGN_FACTS[mcSign].ruler.toLowerCase() as BodyKey) : null;
  const modern = mcSign !== null ? SIGN_FACTS[mcSign].modernRuler : undefined;
  const rulerPos = ruler ? bodyPos(chart, ruler) : null;
  const sixth = chart.houses ? signOfLon(chart.houses[5]) : null;
  const second = chart.houses ? signOfLon(chart.houses[1]) : null;
  const element = SIGNS[mcSign ?? sun.sign].element;

  const inHouse = (h: number) => [...chart.placements.filter((p) => p.house === h).map((p) => p.body as BodyKey | NodeKey), ...chart.nodes.filter((n) => n.house === h).map((n) => n.key)];
  const tenth = timed ? inHouse(10) : [];
  const sixthPlanets = timed ? inHouse(6) : [];
  const secondPlanets = timed ? inHouse(2) : [];
  const mcAspects = chart.aspects.filter((x) => x.a === 'mc' || x.b === 'mc');

  const signHead = (sign: number, label: string, size = 26) => (
    <h3 className={s.h3}>
      <Glyph name={SIGNS[sign].key as SignKey} size={size} color={ELEMENT_COLORS[SIGNS[sign].element]} weight={1.8} /> {label}
    </h3>
  );
  const planetHead = (k: BodyKey | NodeKey, label: string) => (
    <h3 className={s.h3}>
      <Glyph3D name={k} size={34} color={pointColor(k)} ground="light" /> {label}
    </h3>
  );
  const planetMeta = (k: BodyKey) => {
    const p = bodyPos(chart, k);
    return `${formatDegree(p.lon)} ${SIGNS[p.sign].name}${p.house ? ` · ${ordinal(p.house)} house` : ''}${p.retrograde ? ' · retrograde' : ''}`;
  };

  // Chapters, numbered in order as they appear.
  let n = 0;
  const kicker = () => <p className={s.kicker}>Chapter {++n}</p>;

  const glance: { label: string; glyph: React.ReactNode; value: string; note?: string }[] = timed
    ? [
        { label: 'Calling', glyph: <Glyph name={SIGNS[mcSign!].key as SignKey} size={20} color={ELEMENT_COLORS[SIGNS[mcSign!].element]} weight={1.8} />, value: `${SIGNS[mcSign!].name} Midheaven`, note: formatDegree(chart.mc!) },
        { label: 'Midheaven ruler', glyph: <Glyph3D name={ruler!} size={22} color={pointColor(ruler!)} ground="light" />, value: pointName(ruler!), note: `${SIGNS[rulerPos!.sign].name}, ${ordinal(rulerPos!.house!)} house` },
        { label: 'Daily work', glyph: <Glyph name={SIGNS[sixth!].key as SignKey} size={20} color={ELEMENT_COLORS[SIGNS[sixth!].element]} weight={1.8} />, value: SIGNS[sixth!].name, note: '6th house cusp' },
        { label: 'Money', glyph: <Glyph name={SIGNS[second!].key as SignKey} size={20} color={ELEMENT_COLORS[SIGNS[second!].element]} weight={1.8} />, value: SIGNS[second!].name, note: '2nd house cusp' },
        { label: 'Where you shine', glyph: <Glyph3D name="sun" size={22} color={pointColor('sun')} ground="light" />, value: `${ordinal(sun.house!)} house`, note: HOUSE_THEME[sun.house! - 1] },
        { label: 'Where you build', glyph: <Glyph3D name="saturn" size={22} color={pointColor('saturn')} ground="light" />, value: `${ordinal(saturn.house!)} house`, note: HOUSE_THEME[saturn.house! - 1] },
        { label: 'Where you grow', glyph: <Glyph3D name="jupiter" size={22} color={pointColor('jupiter')} ground="light" />, value: `${ordinal(jupiter.house!)} house`, note: HOUSE_THEME[jupiter.house! - 1] },
        { label: 'Drive', glyph: <Glyph3D name="mars" size={22} color={pointColor('mars')} ground="light" />, value: `Mars in ${SIGNS[mars.sign].name}`, note: `${ordinal(mars.house!)} house` },
      ]
    : (['sun', 'saturn', 'jupiter', 'mars'] as BodyKey[]).map((k) => {
        const p = bodyPos(chart, k);
        return { label: k === 'sun' ? 'Calling' : k === 'saturn' ? 'Where you build' : k === 'jupiter' ? 'Where you grow' : 'Drive', glyph: <Glyph3D name={k} size={22} color={pointColor(k)} ground="light" />, value: `${pointName(k)} in ${SIGNS[p.sign].name}`, note: formatDegree(p.lon) };
      });

  const steps: string[] = [STEP_BY_ELEMENT[element]];
  steps.push(
    saturn.house
      ? `Choose one skill tied to your ${ordinal(saturn.house)} house of ${HOUSE_THEME[saturn.house - 1]} and practice it a little every day for three months. Saturn pays back slow, steady work in that part of life.`
      : `Choose one skill you want to own in five years and practice it a little every day for three months. Saturn in ${SIGNS[saturn.sign].name} pays back slow, steady work.`,
  );
  steps.push(
    jupiter.house
      ? `Say yes to chances that come through ${HOUSE_THEME[jupiter.house - 1]}. Your Jupiter in the ${ordinal(jupiter.house)} house marks where luck tends to find you.`
      : `Say yes to chances that feel generous and wide. Jupiter in ${SIGNS[jupiter.sign].name} shows the kind of growth that comes easily to you.`,
  );
  if (second !== null) steps.push(`Set up one money habit that suits your ${SIGNS[second].name} 2nd house, and check it at the end of every month.`);
  const nextBig = timeline.find((t) => t.mover === 'jupiter') ?? timeline[0];
  if (nextBig) steps.push(`Mark ${fmt(nextBig.dates[0])} in your calendar: ${nextBig.title}. Plan your next move around it.`);
  if (!timed) steps.push('Find your birth time on a birth certificate or ask a relative, then order the full report to see your Midheaven and work houses.');

  return (
    <article className={s.doc}>
      <header className={s.cover}>
        <p className="nm-label">Career and Calling</p>
        <h1 className={s.coverName}>{a.name}</h1>
        <p className={s.coverMeta}>{birthLine(a)}</p>
        <p className={s.lead}>
          {timed
            ? `${SIGNS[mcSign!].name} Midheaven, ruled by ${pointName(ruler!)} in your ${ordinal(rulerPos!.house!)} house.`
            : `Sun in ${SIGNS[sun.sign].name}, Saturn in ${SIGNS[saturn.sign].name}, Jupiter in ${SIGNS[jupiter.sign].name}.`}
        </p>
        <div className={s.coverWheel}>
          <ChartWheel chart={chart} name={a.name} ground="light" />
        </div>
      </header>

      <section className={s.chapter}>
        <p className={s.kicker}>At a glance</p>
        <h2 className={s.h2}>Your work chart</h2>
        <p className={s.p}>{INTRO}</p>
        {!timed && <p className={c.note}>{NO_TIME}</p>}
        <ul className={c.glance}>
          {glance.map((g) => (
            <li key={g.label}>
              <span className={c.glanceLabel}>{g.label}</span>
              <span className={c.glanceValue}>
                {g.glyph} {g.value}
              </span>
              {g.note && <span className={c.glanceNote}>{g.note}</span>}
            </li>
          ))}
        </ul>
      </section>

      <section className={s.chapter}>
        {kicker()}
        <h2 className={s.h2}>Your calling</h2>
        {timed ? (
          <>
            {signHead(mcSign!, `Midheaven in ${SIGNS[mcSign!].name}`)}
            <p className={c.meta}>{formatDegree(chart.mc!)} {SIGNS[mcSign!].name} · the top of your chart</p>
            <p className={s.p}>{MC_SIGN[mcSign!]}</p>
            {planetHead(ruler!, `Your Midheaven ruler: ${pointName(ruler!)}`)}
            <p className={c.meta}>{planetMeta(ruler!)}</p>
            <p className={s.p}>
              The planet that rules the sign on your Midheaven shows where your career energy actually goes. This report uses the traditional rulers, so {SIGNS[mcSign!].name} is ruled by {pointName(ruler!)}
              {modern ? `. Modern astrologers also look to ${modern}, which adds its own color` : ''}.
            </p>
            <p className={s.p}>{MC_RULER_HOUSE[rulerPos!.house! - 1]}</p>
          </>
        ) : (
          <>
            {signHead(sun.sign, `Sun in ${SIGNS[sun.sign].name}`)}
            <p className={c.meta}>{planetMeta('sun')}</p>
            <p className={s.p}>{SUN_SIGN_WORK[sun.sign]}</p>
          </>
        )}
        <h3 className={s.h3}>Your best settings</h3>
        <p className={s.p}>{SETTINGS[element]}</p>
      </section>

      {!full && (
        <div className={s.locked} aria-hidden="true">
          {['How you work', 'Money', 'Where you build and where you grow', 'Career timing'].map((t) => (
            <p key={t} className={s.lockedLine}>
              {t}
            </p>
          ))}
        </div>
      )}

      {full && (
        <>
          <section className={s.chapter}>
            {kicker()}
            <h2 className={s.h2}>How you work</h2>
            {sixth !== null && (
              <>
                {signHead(sixth, `${SIGNS[sixth].name} on your 6th house`)}
                <p className={s.p}>{SIXTH_SIGN[sixth]}</p>
              </>
            )}
            {sixthPlanets.map((k) => (
              <div key={k} className={s.block}>
                {planetHead(k, `${pointName(k)} in your 6th house`)}
                <p className={s.p}>{IN_HOUSE[k][5]}</p>
              </div>
            ))}
            {sun.house && (
              <>
                {planetHead('sun', `Sun in your ${ordinal(sun.house)} house`)}
                <p className={s.p}>{SUN_HOUSE[sun.house - 1]}</p>
              </>
            )}
            {planetHead('mars', `Your drive: Mars in ${SIGNS[mars.sign].name}`)}
            <p className={c.meta}>{planetMeta('mars')}</p>
            <p className={s.p}>{IN_SIGN.mars[mars.sign]}</p>
          </section>

          {timed && second !== null && (
            <section className={s.chapter}>
              {kicker()}
              <h2 className={s.h2}>Money</h2>
              {signHead(second, `${SIGNS[second].name} on your 2nd house`)}
              <p className={s.p}>{SECOND_SIGN[second]}</p>
              {secondPlanets.map((k) => (
                <div key={k} className={s.block}>
                  {planetHead(k, `${pointName(k)} in your 2nd house`)}
                  <p className={s.p}>{IN_HOUSE[k][1]}</p>
                </div>
              ))}
            </section>
          )}

          <section className={s.chapter}>
            {kicker()}
            <h2 className={s.h2}>Where you build and where you grow</h2>
            {planetHead('saturn', saturn.house ? `Saturn in your ${ordinal(saturn.house)} house` : `Saturn in ${SIGNS[saturn.sign].name}`)}
            <p className={c.meta}>{planetMeta('saturn')}</p>
            <p className={s.p}>{saturn.house ? SATURN_HOUSE[saturn.house - 1] : IN_SIGN.saturn[saturn.sign]}</p>
            {planetHead('jupiter', jupiter.house ? `Jupiter in your ${ordinal(jupiter.house)} house` : `Jupiter in ${SIGNS[jupiter.sign].name}`)}
            <p className={c.meta}>{planetMeta('jupiter')}</p>
            <p className={s.p}>{jupiter.house ? JUPITER_HOUSE[jupiter.house - 1] : IN_SIGN.jupiter[jupiter.sign]}</p>
          </section>

          {tenth.length > 0 && (
            <section className={s.chapter}>
              {kicker()}
              <h2 className={s.h2}>Planets in your 10th house</h2>
              <p className={s.p}>The 10th house is the top of your chart, the part of life that the world sees. A planet here adds its own voice to your career story.</p>
              {tenth.map((k) => (
                <div key={k} className={s.block}>
                  {planetHead(k, `${pointName(k)} in your 10th house`)}
                  <p className={s.p}>{IN_HOUSE[k][9]}</p>
                </div>
              ))}
            </section>
          )}

          {timed && (
            <section className={s.chapter}>
              {kicker()}
              <h2 className={s.h2}>Aspects to your Midheaven</h2>
              {mcAspects.length > 0 ? (
                <ul className={s.aspects}>
                  {mcAspects.map((x) => {
                    const other = x.a === 'mc' ? x.b : x.a;
                    return (
                      <li key={`${x.a}-${x.b}`}>
                        <p className={s.aspectName}>
                          <Glyph name={x.def.kind} size={14} color={x.def.color} weight={2} /> {pointName(other)} {x.def.kind} Midheaven
                          <span className={c.glanceNote}>orb {x.orb.toFixed(1)}°</span>
                        </p>
                        <p className={s.aspectText}>{aspectReading(x)}</p>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className={s.p}>No planet sits in a close aspect to your Midheaven, so your calling speaks mostly through its sign and its ruler, read above.</p>
              )}
            </section>
          )}

          <section className={s.chapter}>
            {kicker()}
            <h2 className={s.h2}>Career timing</h2>
            <p className={s.p}>
              The slow planets set the big chapters of a working life. Here is every exact contact Jupiter and Saturn make to your {timed ? 'Midheaven, Sun and Saturn' : 'Sun, Saturn and Jupiter'}
              {timed ? ', and each time they enter your houses of money, daily work and career,' : ''} from {fmt(from)} for the next {YEARS_AHEAD} years. A planet that turns retrograde can touch the same point more than once.
            </p>
            {timeline.length > 0 ? (
              <ul className={c.timeline}>
                {timeline.map((t) => (
                  <li key={t.key}>
                    <span className={c.when}>
                      {t.dates.map((d) => (
                        <span key={d.getTime()} style={{ display: 'block' }}>
                          {fmt(d)}
                        </span>
                      ))}
                    </span>
                    <div>
                      <p className={c.what}>
                        <Glyph3D name={t.mover} size={26} color={pointColor(t.mover)} ground="light" />
                        {t.glyph && <Glyph name={t.glyph.kind} size={14} color={t.glyph.color} weight={2} />}
                        {t.title}
                      </p>
                      <p className={c.why}>{t.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={s.p}>Jupiter and Saturn make no exact contact to these points in this window, which makes it a time to build on what you already have.</p>
            )}
          </section>

          <section className={s.chapter}>
            <p className={s.kicker}>Closing</p>
            <h2 className={s.h2}>Your next steps</h2>
            <p className={s.p}>A chart shows the shape of your gifts. What you build with them is up to you. Here are a few steps drawn from your own chart to start with this season.</p>
            <ol className={c.steps}>
              {steps.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
            <p className={s.small}>
              {timed ? `Calculated with ${chart.houseSystem === 'whole-sign' ? 'whole sign' : 'Placidus'} houses and traditional rulers.` : 'Calculated for noon, since the birth time is unknown.'} Text written by Astronomads.
            </p>
          </section>
        </>
      )}
    </article>
  );
}
