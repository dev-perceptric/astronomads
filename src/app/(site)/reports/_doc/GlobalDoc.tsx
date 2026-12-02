'use client';

import { useMemo } from 'react';
import ChartWheel from '@/components/ChartWheel';
import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { useChart } from '@/components/useChart';
import { formatDegree, type Chart } from '@/lib/astro/chart';
import { ELEMENT_COLORS, SIGNS, bodyByKey, type BodyKey } from '@/lib/astro/constants';
import { IN_SIGN, POINT_INFO, ordinal, pointName } from '@/lib/astro/interpretations';
import { BIG3_MATCH, COUPLE_YEAR, OVERLAY, type Big3Pair, type CouplePoint, type OverlayPlanet, type SlowPlanet } from '@/lib/astro/interpretations/pairs';
import { REL_IN_HOUSE, REL_IN_SIGN, REL_POINT, type RelPoint } from '@/lib/astro/interpretations/relationship';
import { SYNASTRY, THEME_TEXT } from '@/lib/astro/interpretations/synastry';
import { TRANSIT_SLOW } from '@/lib/astro/interpretations/transitsSlow';
import { SLOW, composite, exactHits, overlays, type SkyHit } from '@/lib/astro/relate';
import { THEMES, synastry } from '@/lib/astro/synastry';
import type { BirthProfile } from '@/lib/profile';
import { GLOBAL_BIG3, GLOBAL_CLOSING, GLOBAL_COMPOSITE, GLOBAL_COMPOSITE_NO_TIME, GLOBAL_CONTACTS, GLOBAL_INTRO, GLOBAL_LOVE, GLOBAL_OVERLAYS, GLOBAL_OVERLAYS_MISSING, GLOBAL_PORTRAITS, GLOBAL_SCORES, GLOBAL_YEAR, GLOBAL_YEAR_EMPTY } from '@/lib/reports/copy/global';
import { relation } from '@/lib/zodiac/signs';
import type { DocProps } from './types';
import s from './doc.module.css';
import x from './solarLove.module.css';

type Pt = 'sun' | 'moon' | 'asc';
const PTS: Pt[] = ['sun', 'moon', 'asc'];
const PT_NAME: Record<Pt, string> = { sun: 'Sun', moon: 'Moon', asc: 'rising' };
const POINT_LABEL: Record<string, string> = { sun: 'Sun', moon: 'Moon', venus: 'Venus', asc: 'Ascendant' };
const OVERLAY_BODIES: OverlayPlanet[] = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'];
const REL_POINTS: RelPoint[] = ['sun', 'moon', 'mercury', 'venus', 'mars', 'asc'];
const REL_HOUSE_POINTS = ['sun', 'moon', 'venus', 'mars'] as const;
const LOVE_POINTS: BodyKey[] = ['mercury', 'venus', 'mars'];

const first = (n: string) => n.split(' ')[0];
const band = (n: number) => (n < 45 ? 'low' : n < 70 ? 'mid' : 'high');
const keyOf = (p: Pt, q: Pt) => [p, q].sort((m, n) => PTS.indexOf(m) - PTS.indexOf(n)).join('-') as Big3Pair;
const signs = (c: Chart): Partial<Record<Pt, number>> => ({
  sun: c.placements.find((p) => p.body === 'sun')!.sign,
  moon: c.placements.find((p) => p.body === 'moon')!.sign,
  ...(c.asc !== null ? { asc: Math.floor(c.asc / 30) } : {}),
});
const lonOf = (c: Chart, k: BodyKey) => c.placements.find((p) => p.body === k)!.lon;
const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const birthLine = (p: BirthProfile) => {
  const [y, m, d] = p.date.split('-').map(Number);
  const dt = new Date(Date.UTC(2000, m - 1, d));
  dt.setUTCFullYear(y);
  return `${dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} · ${p.time ?? 'time unknown'} · ${p.city.name}`;
};

function SignName({ sign, size = 18 }: { sign: number; size?: number }) {
  const sg = SIGNS[sign];
  return (
    <span className={x.cell}>
      <Glyph name={sg.key as SignKey} size={size} color={ELEMENT_COLORS[sg.element]} weight={1.8} /> {sg.name}
    </span>
  );
}

function Planet({ k, size = 30 }: { k: BodyKey | 'asc'; size?: number }) {
  if (k === 'asc') return <Glyph name="asc" size={size * 0.7} color="var(--foreground)" weight={1.8} />;
  return <Glyph3D name={k} size={size} color={bodyByKey(k).color} ground="light" />;
}

/** One slow planet chapter: the same planet, aspect and point, with every exact date it repeats. */
type YearChapter = { mover: BodyKey; target: string; def: SkyHit['def']; dates: Date[] };

/** Complete Compatibility: both portraits, every contact, overlays both ways, the composite chart and the year ahead. */
export default function GlobalDoc({ a, b, from }: DocProps) {
  const ca = useChart(a);
  const cb = useChart(b ?? null);
  const r = useMemo(() => (ca && cb ? synastry(ca, cb) : null), [ca, cb]);
  const comp = useMemo(() => (ca && cb && b ? composite(ca, cb, a.city.lat, b.city.lat) : null), [ca, cb, a.city.lat, b]);
  const year = useMemo<YearChapter[] | null>(() => {
    if (!ca || !cb || !comp) return null;
    const to = new Date(from.getTime() + 365 * 86400e3);
    const us = [...(['sun', 'moon', 'venus'] as const).map((k) => ({ key: `us:${k}`, lon: lonOf(comp, k) })), ...(comp.asc !== null ? [{ key: 'us:asc', lon: comp.asc }] : [])];
    const own = (who: 'a' | 'b', c: Chart) => [...(['sun', 'moon', 'venus'] as const).map((k) => ({ key: `${who}:${k}`, lon: lonOf(c, k) })), ...(c.asc !== null ? [{ key: `${who}:asc`, lon: c.asc }] : [])];
    const hits = exactHits(SLOW, [...us, ...own('a', ca), ...own('b', cb)], from, to);
    const map = new Map<string, YearChapter>();
    for (const h of hits) {
      const k = `${h.mover}|${h.target}|${h.def.kind}`;
      const ch = map.get(k);
      if (ch) ch.dates.push(h.date);
      else map.set(k, { mover: h.mover, target: h.target, def: h.def, dates: [h.date] });
    }
    return [...map.values()].sort((p, q) => p.dates[0].getTime() - q.dates[0].getTime());
  }, [ca, cb, comp, from]);
  if (!b || !ca || !cb || !r || !comp || !year) return null;

  const na = first(a.name);
  const nb = first(b.name);
  const sa = signs(ca);
  const sb = signs(cb);
  const rows = PTS.flatMap((p) => PTS.map((q) => ({ p, q }))).filter(({ p, q }) => sa[p] !== undefined && sb[q] !== undefined);
  const people: [BirthProfile, Chart][] = [
    [a, ca],
    [b, cb],
  ];
  const overlaySets: { guest: string; host: string; list: { body: BodyKey; house: number }[]; hostHasTime: boolean }[] = [
    { guest: nb, host: na, list: overlays(cb, ca), hostHasTime: ca.houses !== null },
    { guest: na, host: nb, list: overlays(ca, cb), hostHasTime: cb.houses !== null },
  ];
  const usChapters = year.filter((c) => c.target.startsWith('us:'));
  const ownChapters = year.filter((c) => !c.target.startsWith('us:'));
  const targetLabel = (t: string) => {
    const [w, pt] = t.split(':');
    return w === 'us' ? `your relationship’s ${POINT_LABEL[pt]}` : `${w === 'a' ? na : nb}’s ${POINT_LABEL[pt]}`;
  };

  return (
    <article className={s.doc}>
      <header className={s.cover}>
        <p className="nm-label">Complete Compatibility</p>
        <h1 className={s.coverName}>
          {na} <span className={s.amp}>&amp;</span> {nb}
        </h1>
        <p className={s.coverMeta}>{birthLine(a)}</p>
        <p className={s.coverMeta}>{birthLine(b)}</p>
        <p className={s.lead}>
          {SIGNS[sa.sun!].name} Sun and {SIGNS[sb.sun!].name} Sun · overall {r.overall} of 100
        </p>
        <div className={s.coverWheel}>
          <ChartWheel chart={ca} name={`${na} and ${nb}`} ground="light" partner={cb.placements.map((p) => ({ body: p.body, lon: p.lon }))} cross={r.contacts} />
        </div>
        <p className={s.small}>
          {na}’s chart on the outside, {nb}’s planets on the inner ring, the contacts between you in the center.
        </p>
      </header>

      <section className={s.chapter}>
        <p className={s.kicker}>Introduction</p>
        <h2 className={s.h2}>Two charts and a third</h2>
        {GLOBAL_INTRO.map((t, i) => (
          <p key={i} className={s.p}>
            {t}
          </p>
        ))}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 1</p>
        <h2 className={s.h2}>Each of you alone</h2>
        <p className={s.p}>{GLOBAL_PORTRAITS}</p>
        {people.map(([p, c]) => (
          <div key={p.name}>
            <p className={x.person}>{p.name}</p>
            {(['sun', 'moon', 'asc'] as const)
              .filter((k) => k !== 'asc' || c.asc !== null)
              .map((k) => {
                const sign = k === 'asc' ? Math.floor(c.asc! / 30) : c.placements.find((q) => q.body === k)!.sign;
                return (
                  <div key={k} className={s.block}>
                    <h3 className={s.h3}>
                      <Planet k={k} size={34} /> {pointName(k)} in {SIGNS[sign].name}
                    </h3>
                    <p className={s.role}>{POINT_INFO[k].role}</p>
                    <p className={s.p}>{IN_SIGN[k][sign]}</p>
                  </div>
                );
              })}
            {c.asc === null && <p className={x.note}>{first(p.name)}’s birth time is unknown, so the rising sign is left out.</p>}
          </div>
        ))}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 2</p>
        <h2 className={s.h2}>How your big threes meet</h2>
        <p className={s.p}>{GLOBAL_BIG3}</p>
        <div className={x.tableWrap}>
          <table className={`${x.table} ${x.matrix}`}>
            <thead>
              <tr>
                <th />
                {PTS.filter((q) => sb[q] !== undefined).map((q) => (
                  <th key={q}>
                    {nb}’s {PT_NAME[q]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PTS.filter((p) => sa[p] !== undefined).map((p) => (
                <tr key={p}>
                  <td>
                    <span className={x.cell}>
                      {na}’s {PT_NAME[p]}: <SignName sign={sa[p]!} size={14} />
                    </span>
                  </td>
                  {PTS.filter((q) => sb[q] !== undefined).map((q) => {
                    const rel = relation(sa[p]!, sb[q]!);
                    return (
                      <td key={q} data-tone={rel.tone}>
                        <strong>{rel.label}</strong>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className={s.aspects}>
          {rows.map(({ p, q }) => {
            const rel = relation(sa[p]!, sb[q]!);
            return (
              <li key={`${p}${q}`}>
                <p className={s.aspectName}>
                  {na}’s {PT_NAME[p]} in <SignName sign={sa[p]!} size={16} /> and {nb}’s {PT_NAME[q]} in <SignName sign={sb[q]!} size={16} />
                </p>
                <p className={s.role}>{rel.label}</p>
                <p className={s.aspectText}>{BIG3_MATCH[keyOf(p, q)][rel.kind]}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 3</p>
        <h2 className={s.h2}>Five scores</h2>
        <p className={s.p}>{GLOBAL_SCORES}</p>
        {THEMES.map((t) => (
          <div key={t} className={s.block}>
            <h3 className={s.h3}>
              {THEME_TEXT[t].title} <span className={s.score}>{r.scores[t]}</span>
            </h3>
            <div className={s.bar}>
              <span style={{ width: `${r.scores[t]}%` }} />
            </div>
            <p className={s.p}>{THEME_TEXT[t][band(r.scores[t])]}</p>
          </div>
        ))}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 4</p>
        <h2 className={s.h2}>Every contact between your charts</h2>
        <p className={s.p}>
          {GLOBAL_CONTACTS} Your charts make {r.contacts.length} contacts.
        </p>
        <ul className={s.aspects}>
          {r.contacts.map((c, i) => (
            <li key={i}>
              <p className={s.aspectName}>
                <Planet k={c.a} size={28} />
                <Glyph name={c.def.kind} size={14} color={c.def.color} weight={2} />
                <Planet k={c.b} size={28} /> {na}’s {pointName(c.a)} {c.def.kind} {nb}’s {pointName(c.b)}
                <span className={x.hitDate}>orb {c.orb.toFixed(1)}°</span>
              </p>
              <p className={s.aspectText}>{SYNASTRY[c.key]?.[c.def.tone]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 5</p>
        <h2 className={s.h2}>How each of you loves and talks</h2>
        <p className={s.p}>{GLOBAL_LOVE}</p>
        {people.map(([p, c]) => (
          <div key={p.name}>
            <p className={x.person}>{p.name}</p>
            {LOVE_POINTS.map((k) => {
              const pl = c.placements.find((q) => q.body === k)!;
              return (
                <div key={k} className={s.block}>
                  <h3 className={s.h3}>
                    <Planet k={k} size={34} /> {pointName(k)} in {SIGNS[pl.sign].name}
                  </h3>
                  <p className={s.p}>{IN_SIGN[k][pl.sign]}</p>
                </div>
              );
            })}
          </div>
        ))}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 6</p>
        <h2 className={s.h2}>Where you land in each other’s lives</h2>
        <p className={s.p}>{GLOBAL_OVERLAYS}</p>
        {overlaySets.map((set) => (
          <div key={set.guest}>
            <p className={x.person}>
              {set.guest}’s planets in {set.host}’s houses
            </p>
            {set.hostHasTime ? (
              <ul className={s.aspects}>
                {set.list
                  .filter((o) => OVERLAY_BODIES.includes(o.body as OverlayPlanet))
                  .map((o) => (
                    <li key={o.body}>
                      <p className={s.aspectName}>
                        <Planet k={o.body} size={28} /> {set.guest}’s {pointName(o.body)} in {set.host}’s {ordinal(o.house)} house
                      </p>
                      <p className={s.aspectText}>
                        For {set.host}: {OVERLAY[o.body as OverlayPlanet][o.house - 1]}
                      </p>
                    </li>
                  ))}
              </ul>
            ) : (
              <p className={x.note}>{GLOBAL_OVERLAYS_MISSING}</p>
            )}
          </div>
        ))}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 7</p>
        <h2 className={s.h2}>The chart of the two of you</h2>
        {GLOBAL_COMPOSITE.map((t, i) => (
          <p key={i} className={s.p}>
            {t}
          </p>
        ))}
        {comp.asc === null && <p className={x.note}>{GLOBAL_COMPOSITE_NO_TIME}</p>}
        <div className={s.coverWheel} style={{ margin: '8px auto 20px' }}>
          <ChartWheel chart={comp} name={`${na} and ${nb}, composite`} ground="light" />
        </div>
        {REL_POINTS.filter((k) => k !== 'asc' || comp.asc !== null).map((k) => {
          const lon = k === 'asc' ? comp.asc! : lonOf(comp, k);
          const sign = Math.floor(lon / 30);
          const house = k === 'asc' ? null : comp.placements.find((p) => p.body === k)!.house;
          const houseText = house && (REL_HOUSE_POINTS as readonly string[]).includes(k) ? REL_IN_HOUSE[k as (typeof REL_HOUSE_POINTS)[number]][house - 1] : null;
          return (
            <div key={k} className={s.point}>
              <h3 className={s.pointHead}>
                <Planet k={k} size={44} />
                <span>
                  <span className={s.pointTitle}>
                    The relationship’s {k === 'asc' ? 'rising sign' : pointName(k)} in {SIGNS[sign].name}
                  </span>
                  <span className={s.pointMeta}>
                    {formatDegree(lon)} {SIGNS[sign].name}
                    {house ? ` · ${ordinal(house)} house` : ''}
                  </span>
                </span>
              </h3>
              <p className={s.p}>{REL_POINT[k]}</p>
              <p className={s.p}>{REL_IN_SIGN[k][sign]}</p>
              {houseText && <p className={s.p}>{houseText}</p>}
            </div>
          );
        })}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Chapter 8</p>
        <h2 className={s.h2}>Your year ahead together</h2>
        <p className={s.p}>{GLOBAL_YEAR}</p>
        {year.length === 0 && <p className={s.p}>{GLOBAL_YEAR_EMPTY}</p>}
        {usChapters.length > 0 && (
          <>
            <h3 className={s.h3}>The bond itself</h3>
            <ul className={s.aspects}>
              {usChapters.map((c, i) => {
                const pt = c.target.split(':')[1] as CouplePoint;
                return (
                  <li key={i}>
                    <p className={s.aspectName}>
                      <Planet k={c.mover} size={28} /> <Glyph name={c.def.kind} size={14} color={c.def.color} weight={2} /> {pointName(c.mover)} {c.def.kind} {targetLabel(c.target)}
                    </p>
                    <p className={x.hitDate}>Exact {c.dates.map(day).join(' · ')}</p>
                    <p className={s.aspectText}>{COUPLE_YEAR[c.mover as SlowPlanet][pt][c.def.tone]}</p>
                  </li>
                );
              })}
            </ul>
          </>
        )}
        {ownChapters.length > 0 && (
          <>
            <h3 className={s.h3}>Each of you</h3>
            <ul className={s.aspects}>
              {ownChapters.map((c, i) => {
                const [w, pt] = c.target.split(':');
                const text = TRANSIT_SLOW[c.mover as SlowPlanet][pt]?.[c.def.tone];
                return (
                  <li key={i}>
                    <p className={s.aspectName}>
                      <Planet k={c.mover} size={28} /> <Glyph name={c.def.kind} size={14} color={c.def.color} weight={2} /> {pointName(c.mover)} {c.def.kind} {targetLabel(c.target)}
                    </p>
                    <p className={x.hitDate}>Exact {c.dates.map(day).join(' · ')}</p>
                    {text && (
                      <p className={s.aspectText}>
                        For {w === 'a' ? na : nb}: {text}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>

      <section className={s.chapter}>
        <p className={s.kicker}>Closing</p>
        <h2 className={s.h2}>Using this report together</h2>
        {GLOBAL_CLOSING.map((t, i) => (
          <p key={i} className={s.p}>
            {t}
          </p>
        ))}
        <p className={s.small}>
          Scores built from {r.contacts.length} contacts. Composite chart from midpoints, with Placidus houses at the average latitude. Text written by Astronomads.
        </p>
      </section>
    </article>
  );
}
