'use client';

import { useMemo } from 'react';
import ChartWheel from '@/components/ChartWheel';
import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { useChart } from '@/components/useChart';
import { chartAt, formatDegree, houseOf, type Aspect, type PointKey } from '@/lib/astro/chart';
import { ELEMENT_COLORS, SIGNS, type BodyKey } from '@/lib/astro/constants';
import { IN_HOUSE, aspectReading, isAngle, ordinal, pointColor, pointName } from '@/lib/astro/interpretations';
import { SOLAR_RETURN_ASC, SOLAR_RETURN_MOON_SIGN, SOLAR_RETURN_SUN_HOUSE } from '@/lib/astro/interpretations/returns';
import { utcOffsetLabel } from '@/lib/astro/time';
import { solarReturn } from '@/lib/astro/timing';
import type { BirthProfile } from '@/lib/profile';
import { SR_ANGULAR, SR_ASC_IN_NATAL, SR_ASPECTS, SR_CLOSING, SR_INTRO, SR_MC_IN_NATAL, SR_NO_ANGULAR, SR_NO_TIME, SR_PLACE, SR_RULER_HOUSE } from '@/lib/reports/copy/solarReturn';
import { SIGN_FACTS } from '@/lib/zodiac/signs';
import type { DocProps } from './types';
import s from './doc.module.css';
import x from './solarLove.module.css';

const first = (n: string) => n.split(' ')[0];
const SLOW_SET: PointKey[] = ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'nnode', 'snode'];

const birthLine = (p: BirthProfile) => {
  const [y, m, d] = p.date.split('-').map(Number);
  const dt = new Date(Date.UTC(2000, m - 1, d));
  dt.setUTCFullYear(y);
  return `${dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} · ${p.time ?? 'time unknown'} · ${p.city.name}, ${p.city.country}`;
};

function SignName({ sign, size = 18 }: { sign: number; size?: number }) {
  const sg = SIGNS[sign];
  return (
    <span className={x.cell}>
      <Glyph name={sg.key as SignKey} size={size} color={ELEMENT_COLORS[sg.element]} weight={1.8} /> {sg.name}
    </span>
  );
}

function Mark({ k, size = 30 }: { k: PointKey; size?: number }) {
  if (isAngle(k)) return <Glyph name={k} size={size * 0.7} color="var(--foreground)" weight={1.8} />;
  return <Glyph3D name={k as BodyKey} size={size} color={pointColor(k)} ground="light" />;
}

/** Solar Return: the chart of the birthday on or after `from`, cast for the birth city. */
export default function SolarReturnDoc({ a, from }: DocProps) {
  const natal = useChart(a);
  const sunLon = natal?.placements.find((p) => p.body === 'sun')!.lon ?? null;

  const moment = useMemo(() => {
    if (!natal || sunLon === null) return null;
    const y = from.getUTCFullYear();
    const thisYear = solarReturn(sunLon, natal.utc, y);
    return thisYear && thisYear.getTime() >= from.getTime() ? thisYear : solarReturn(sunLon, natal.utc, y + 1);
  }, [natal, sunLon, from]);
  const sr = useMemo(() => (moment ? chartAt(moment, a.city.lat, a.city.lon, true) : null), [moment, a.city.lat, a.city.lon]);
  if (!natal || !moment || !sr || sr.asc === null || sr.mc === null || sunLon === null) return null;

  const tz = a.city.timeZone;
  const name = first(a.name);
  const year = Number(moment.toLocaleDateString('en-GB', { year: 'numeric', timeZone: tz }));
  const when = moment.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: tz });
  const clock = moment.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz });
  const ascSign = Math.floor(sr.asc / 30);
  const mcSign = Math.floor(sr.mc / 30);
  const sun = sr.placements.find((p) => p.body === 'sun')!;
  const moon = sr.placements.find((p) => p.body === 'moon')!;
  const ruler = SIGN_FACTS[ascSign].ruler.toLowerCase() as BodyKey;
  const rulerP = sr.placements.find((p) => p.body === ruler)!;
  const angular = sr.placements.filter((p) => p.house && [1, 4, 7, 10].includes(p.house) && p.body !== 'sun' && p.body !== 'moon');
  // The strongest aspects: tightest first, leaving out slow planets talking only to each other.
  const strong = sr.aspects.filter((asp: Aspect) => !(SLOW_SET.includes(asp.a) && SLOW_SET.includes(asp.b))).slice(0, 9);
  const natalAscHouse = natal.houses ? houseOf(sr.asc, natal.houses) : null;
  const natalMcHouse = natal.houses ? houseOf(sr.mc, natal.houses) : null;
  const next = new Date(moment.getTime() + 365.2422 * 86400e3);

  return (
    <article className={s.doc}>
      <header className={s.cover}>
        <p className="nm-label">Solar Return {year}</p>
        <h1 className={s.coverName}>{a.name}</h1>
        <p className={s.coverMeta}>Born {birthLine(a)}</p>
        <p className={s.lead}>
          Your year from {when} to the next birthday, with {SIGNS[ascSign].name} rising.
        </p>
        <div className={s.coverWheel}>
          <ChartWheel chart={sr} name={`Solar return ${year}`} ground="light" />
        </div>
        <div className={x.facts}>
          <div className={x.fact}>
            <span className={x.factLabel}>Rising sign</span>
            <span className={x.factValue}>
              <SignName sign={ascSign} />
            </span>
          </div>
          <div className={x.fact}>
            <span className={x.factLabel}>Sun</span>
            <span className={x.factValue}>{ordinal(sun.house!)} house</span>
          </div>
          <div className={x.fact}>
            <span className={x.factLabel}>Moon</span>
            <span className={x.factValue}>
              <SignName sign={moon.sign} />
            </span>
          </div>
          <div className={x.fact}>
            <span className={x.factLabel}>Ruler of the year</span>
            <span className={x.factValue}>
              <Mark k={ruler} size={24} /> {pointName(ruler)}
            </span>
          </div>
        </div>
      </header>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 1</p>
        <h2 className={s.h2}>The moment and the wheel</h2>
        {SR_INTRO.map((t, i) => (
          <p key={i} className={s.p}>
            {t}
          </p>
        ))}
        <p className={s.p}>
          For you, {name}, the Sun comes back to {formatDegree(sunLon)} {SIGNS[sun.sign].name} on {when} at {clock} in {a.city.name} ({utcOffsetLabel(moment, tz)}). The chart on the cover is cast for that minute. It sets the tone until about {next.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: tz })}.
        </p>
        <p className={x.note}>{SR_PLACE}</p>
        {!a.time && <p className={x.note}>{SR_NO_TIME}</p>}
        <div className={x.tableWrap}>
          <table className={x.table}>
            <thead>
              <tr>
                <th>Point</th>
                <th>Sign</th>
                <th>Degree</th>
                <th>Return house</th>
                {natal.houses && <th>Your birth house</th>}
              </tr>
            </thead>
            <tbody>
              {sr.placements.map((p) => (
                <tr key={p.body}>
                  <td>
                    <span className={x.cell}>
                      <Mark k={p.body} size={22} /> {pointName(p.body)} {p.retrograde && <span className={x.retro}>R</span>}
                    </span>
                  </td>
                  <td>
                    <SignName sign={p.sign} size={15} />
                  </td>
                  <td className={x.mono}>{formatDegree(p.lon)}</td>
                  <td className={x.mono}>{ordinal(p.house!)}</td>
                  {natal.houses && <td className={x.mono}>{ordinal(houseOf(p.lon, natal.houses))}</td>}
                </tr>
              ))}
              {(['asc', 'mc'] as const).map((k) => {
                const lon = k === 'asc' ? sr.asc! : sr.mc!;
                return (
                  <tr key={k}>
                    <td>
                      <span className={x.cell}>
                        <Mark k={k} size={22} /> {pointName(k)}
                      </span>
                    </td>
                    <td>
                      <SignName sign={Math.floor(lon / 30)} size={15} />
                    </td>
                    <td className={x.mono}>{formatDegree(lon)}</td>
                    <td className={x.mono}>{k === 'asc' ? '1st' : '10th'}</td>
                    {natal.houses && <td className={x.mono}>{ordinal(houseOf(lon, natal.houses))}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 2</p>
        <h2 className={s.h2}>The face of your year</h2>
        <h3 className={s.h3}>
          <SignName sign={ascSign} size={26} /> rising
        </h3>
        <p className={s.role}>
          Return Ascendant at {formatDegree(sr.asc)} {SIGNS[ascSign].name}
        </p>
        <p className={s.p}>{SOLAR_RETURN_ASC[ascSign]}</p>
        <h3 className={s.h3}>
          <Mark k={ruler} size={36} /> The ruler of your year: {pointName(ruler)}
        </h3>
        <p className={s.role}>
          {pointName(ruler)} rules {SIGNS[ascSign].name} and sits in {SIGNS[rulerP.sign].name}, in the {ordinal(rulerP.house!)} house of the return
        </p>
        <p className={s.p}>{SR_RULER_HOUSE[rulerP.house! - 1]}</p>
        <h3 className={s.h3}>
          Midheaven in <SignName sign={mcSign} size={26} />
        </h3>
        <p className={s.p}>
          The top of the return chart sits in {SIGNS[mcSign].name}. It colors your goals and your public life this year, much as {SIGNS[ascSign].name} colors how the year feels day to day.
        </p>
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 3</p>
        <h2 className={s.h2}>Where your energy goes</h2>
        <h3 className={s.h3}>
          <Mark k="sun" size={36} /> Sun in the {ordinal(sun.house!)} house
        </h3>
        <p className={s.role}>
          {formatDegree(sun.lon)} {SIGNS[sun.sign].name}, the same degree as at your birth
        </p>
        <p className={s.p}>{SOLAR_RETURN_SUN_HOUSE[sun.house! - 1]}</p>
        <p className={s.p}>{IN_HOUSE.sun[sun.house! - 1]}</p>
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 4</p>
        <h2 className={s.h2}>How the year feels</h2>
        <h3 className={s.h3}>
          <Mark k="moon" size={36} /> Moon in {SIGNS[moon.sign].name}
        </h3>
        <p className={s.role}>
          {formatDegree(moon.lon)} {SIGNS[moon.sign].name}, in the {ordinal(moon.house!)} house of the return
        </p>
        <p className={s.p}>{SOLAR_RETURN_MOON_SIGN[moon.sign]}</p>
        <h3 className={s.h3}>Moon in the {ordinal(moon.house!)} house</h3>
        <p className={s.p}>{IN_HOUSE.moon[moon.house! - 1]}</p>
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 5</p>
        <h2 className={s.h2}>Planets on the angles</h2>
        <p className={s.p}>{angular.length ? SR_ANGULAR : SR_NO_ANGULAR}</p>
        {angular.map((p) => (
          <div key={p.body} className={s.block}>
            <h3 className={s.h3}>
              <Mark k={p.body} size={36} /> {pointName(p.body)} in the {ordinal(p.house!)} house
            </h3>
            <p className={s.role}>
              {formatDegree(p.lon)} {SIGNS[p.sign].name}
              {p.retrograde ? ' · retrograde' : ''}
            </p>
            <p className={s.p}>{IN_HOUSE[p.body][p.house! - 1]}</p>
          </div>
        ))}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 6</p>
        <h2 className={s.h2}>The strongest aspects of the year</h2>
        <p className={s.p}>{SR_ASPECTS}</p>
        <ul className={s.aspects}>
          {strong.map((asp) => (
            <li key={`${asp.a}-${asp.b}`}>
              <p className={s.aspectName}>
                <Mark k={asp.a} size={26} />
                <Glyph name={asp.def.kind} size={14} color={asp.def.color} weight={2} />
                <Mark k={asp.b} size={26} /> {pointName(asp.a)} {asp.def.kind} {pointName(asp.b)}
                <span className={x.hitDate}>orb {asp.orb.toFixed(1)}°</span>
              </p>
              <p className={s.aspectText}>{aspectReading(asp)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 7</p>
        <h2 className={s.h2}>Where the year lands in your birth chart</h2>
        {natalAscHouse && natalMcHouse ? (
          <>
            <p className={s.p}>
              Lay the return chart over your birth chart and its angles fall into your own houses. That shows which part of your life the year starts from and where its goals point.
            </p>
            <h3 className={s.h3}>Return Ascendant in your {ordinal(natalAscHouse)} house</h3>
            <p className={s.p}>{SR_ASC_IN_NATAL[natalAscHouse - 1]}</p>
            <h3 className={s.h3}>Return Midheaven in your {ordinal(natalMcHouse)} house</h3>
            <p className={s.p}>{SR_MC_IN_NATAL[natalMcHouse - 1]}</p>
          </>
        ) : (
          <p className={s.p}>This chapter needs your birth houses, which come from your birth time. Add the time and the report shows which of your houses the return Ascendant and Midheaven fall in.</p>
        )}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Closing</p>
        <h2 className={s.h2}>Living your solar year</h2>
        {SR_CLOSING.map((t, i) => (
          <p key={i} className={s.p}>
            {t}
          </p>
        ))}
        <p className={s.small}>Cast for {a.city.name} with Placidus houses and the true lunar node. Text written by Astronomads.</p>
      </section>
    </article>
  );
}
