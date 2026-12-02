'use client';

import { useMemo } from 'react';
import ChartWheel from '@/components/ChartWheel';
import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { useChart } from '@/components/useChart';
import { formatDegree, positionsAt, type Chart, type PointKey } from '@/lib/astro/chart';
import { ELEMENT_COLORS, SIGNS, type BodyKey, type Element } from '@/lib/astro/constants';
import { ordinal, pointColor, pointName, pointPosition } from '@/lib/astro/interpretations';
import { localToUtc } from '@/lib/astro/time';
import type { BirthProfile } from '@/lib/profile';
import {
  ASPECT_WORD,
  CHILD_CHAPTER,
  CHILD_CLOSING,
  CHILD_CUSP,
  CHILD_HOUSE,
  CHILD_IN_SIGN,
  CHILD_NO_TIME,
  CHILD_OPENING,
  CHILD_ORDER,
  CHILD_TIPS,
  CHILD_TONE,
  RHYTHM_LIGHT,
  RHYTHM_STRONG,
  SATURN_NOTE,
  fillName,
  type ChildPoint,
} from '@/lib/reports/copy/child';
import type { DocProps } from './types';
import s from './doc.module.css';
import c from './child.module.css';

const cap = (t: string) => t[0].toUpperCase() + t.slice(1);

const birthLine = (p: BirthProfile) => {
  const [y, m, d] = p.date.split('-').map(Number);
  const dt = new Date(Date.UTC(2000, m - 1, d));
  dt.setUTCFullYear(y);
  return `${dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} · ${p.time ?? 'time unknown'} · ${p.city.name}, ${p.city.country}`;
};

type Body = Exclude<ChildPoint, 'asc'>;
type Cusp = { from: number; to: number };

/** Without a birth time, the signs each planet held at the first and last minute of the birth day, when they differ. */
function cuspsOfDay(p: BirthProfile): Partial<Record<Body, Cusp>> {
  if (p.time) return {};
  const start = positionsAt(localToUtc(p.date, '00:00', p.city.timeZone));
  const end = positionsAt(localToUtc(p.date, '23:59', p.city.timeZone));
  const out: Partial<Record<Body, Cusp>> = {};
  for (const k of CHILD_ORDER) {
    if (k === 'asc') continue;
    const a = start.find((x) => x.body === k)!;
    const b = end.find((x) => x.body === k)!;
    const from = Math.floor(a.lon / 30);
    const to = Math.floor(b.lon / 30);
    if (from !== to) out[k] = { from, to };
  }
  return out;
}

/** The Child Portrait: the chart read for the grown ups who care for a child. */
export default function ChildDoc({ a, full }: DocProps) {
  const chart = useChart(a);
  const cusps = useMemo(() => cuspsOfDay(a), [a]);
  if (!chart) return null;

  const n = a.name.trim().split(/\s+/)[0] || a.name;
  const f = (t: string) => fillName(t, n);
  const points = CHILD_ORDER.filter((k) => pointPosition(chart, k) !== null);
  const shown = full ? points : points.slice(0, 1);

  const els = Object.entries(chart.elements) as [Element, number][];
  const total = els.reduce((t, [, v]) => t + v, 0) || 1;
  const topEl = [...els].sort((x, y) => y[1] - x[1])[0][0];
  const lowEl = [...els].sort((x, y) => x[1] - y[1])[0];

  const childSet = new Set<PointKey>(CHILD_ORDER);
  const links = chart.aspects.filter((x) => childSet.has(x.a) && childSet.has(x.b)).slice(0, 7);

  return (
    <article className={s.doc}>
      <header className={s.cover}>
        <p className="nm-label">Child Portrait</p>
        <h1 className={s.coverName}>{a.name}</h1>
        <p className={s.coverMeta}>{birthLine(a)}</p>
        <div className={s.coverWheel}>
          <ChartWheel chart={chart} name={a.name} ground="light" />
        </div>
        <p className={s.lead}>A guide for the grown ups who love {n}: what helps {n} feel safe, learn, play and grow.</p>
      </header>

      <section className={s.chapter}>
        <p className={s.kicker}>Before you begin</p>
        <h2 className={s.h2}>A letter to {n}’s grown ups</h2>
        {CHILD_OPENING.map((t) => (
          <p key={t} className={s.p}>
            {f(t)}
          </p>
        ))}
        {!chart.timeKnown && <p className={c.note}>{f(CHILD_NO_TIME)}</p>}
        <h3 className={s.h3}>{n} at a glance</h3>
        <ul className={c.glance}>
          {points.map((k) => (
            <GlanceItem key={k} k={k} chart={chart} />
          ))}
        </ul>
      </section>

      {shown.map((k, i) => (
        <PointChapter key={k} k={k} index={i + 1} chart={chart} n={n} cusp={k === 'asc' ? undefined : cusps[k]} />
      ))}

      {!full && (
        <div className={s.locked} aria-hidden="true">
          {points.slice(1).map((k) => (
            <p key={k} className={s.lockedLine}>
              {CHILD_CHAPTER[k].title}: {pointName(k)} in {SIGNS[pointPosition(chart, k)!.sign].name}
            </p>
          ))}
          <p className={s.lockedLine}>{n}’s natural rhythm</p>
        </div>
      )}

      {full && links.length > 0 && (
        <section className={s.chapter}>
          <p className={s.kicker}>Chapter {points.length + 1}</p>
          <h2 className={s.h2}>Where the parts meet</h2>
          <p className={s.p}>
            The parts of a chart talk to each other. When two planets sit at certain angles, their stories mix. These are the strongest links in {n}’s chart, closest first.
          </p>
          <ul className={s.aspects}>
            {links.map((x) => {
              const ka = x.a as ChildPoint;
              const kb = x.b as ChildPoint;
              return (
                <li key={`${x.a}-${x.b}`}>
                  <p className={s.aspectName}>
                    <PointMark k={ka} size={20} />
                    <Glyph name={x.def.kind} size={14} color={x.def.color} weight={2} />
                    <PointMark k={kb} size={20} />
                    {pointName(ka)} {ASPECT_WORD[x.def.kind]} {pointName(kb)}
                  </p>
                  <p className={s.aspectText}>
                    This link ties {CHILD_CHAPTER[ka].phrase.replace('your child', n)} to {CHILD_CHAPTER[kb].phrase.replace('your child', n)}. {f(CHILD_TONE[x.def.tone])}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {full && (
        <section className={s.chapter}>
          <p className={s.kicker}>Chapter {points.length + (links.length > 0 ? 2 : 1)}</p>
          <h2 className={s.h2}>{n}’s natural rhythm</h2>
          <p className={s.p}>
            Each sign belongs to one of four elements. Counting where all ten of {n}’s planets fall{chart.asc !== null ? ', with the Sun, the Moon and the rising sign counted twice,' : ', with the Sun and the Moon counted twice,'} shows the pace that comes most naturally.
          </p>
          <div className={c.rhythm}>
            {els.map(([e, v]) => (
              <div key={e} className={c.rhythmRow}>
                <span className={c.rhythmName}>{cap(e)}</span>
                <span className={c.rhythmBar}>
                  <span style={{ width: `${(v / total) * 100}%`, background: ELEMENT_COLORS[e] }} />
                </span>
                <span className={c.rhythmNum}>{v}</span>
              </div>
            ))}
          </div>
          <h3 className={s.h3}>Mostly {topEl}</h3>
          <p className={s.p}>{f(RHYTHM_STRONG[topEl])}</p>
          {lowEl[1] <= 2 && lowEl[0] !== topEl && (
            <>
              <h3 className={s.h3}>Light on {lowEl[0]}</h3>
              <p className={s.p}>{f(RHYTHM_LIGHT[lowEl[0]])}</p>
            </>
          )}
        </section>
      )}

      {full && (
        <section className={s.chapter}>
          <p className={s.kicker}>Closing</p>
          <h2 className={s.h2}>Growing together</h2>
          {CHILD_CLOSING.map((t) => (
            <p key={t} className={s.p}>
              {f(t)}
            </p>
          ))}
          <p className={s.small}>
            Calculated with {chart.houseSystem === 'whole-sign' ? 'whole sign' : 'Placidus'} houses{chart.timeKnown ? '' : ' (left out without a birth time)'}. Text written by Astronomads for parents and caregivers.
          </p>
        </section>
      )}
    </article>
  );
}

function PointMark({ k, size }: { k: ChildPoint; size: number }) {
  if (k === 'asc') return <span className={c.ascMark}>AC</span>;
  return <Glyph3D name={k as BodyKey} size={size} color={pointColor(k)} ground="light" />;
}

function GlanceItem({ k, chart }: { k: ChildPoint; chart: Chart }) {
  const pos = pointPosition(chart, k)!;
  const sg = SIGNS[pos.sign];
  return (
    <li className={c.glanceItem}>
      <PointMark k={k} size={30} />
      <span className={c.glanceText}>
        <span className={c.glanceWhat}>{CHILD_CHAPTER[k].title}</span>
        <span className={c.glanceSign}>
          <Glyph name={sg.key as SignKey} size={16} color={ELEMENT_COLORS[sg.element]} weight={1.8} /> {pointName(k)} in {sg.name}
        </span>
      </span>
    </li>
  );
}

function PointChapter({ k, index, chart, n, cusp }: { k: ChildPoint; index: number; chart: Chart; n: string; cusp?: Cusp }) {
  const pos = pointPosition(chart, k)!;
  const sg = SIGNS[pos.sign];
  const meta = CHILD_CHAPTER[k];
  const other = cusp ? (cusp.from === pos.sign ? cusp.to : cusp.from) : null;
  const tips = CHILD_TIPS[k][sg.element];
  const house = k !== 'asc' && pos.house ? pos.house : null;

  return (
    <section className={s.chapter}>
      <p className={s.kicker}>Chapter {index}</p>
      <h2 className={s.h2}>{meta.title}</h2>
      <p className={s.role}>{meta.role}</p>
      <div className={s.point}>
        <h3 className={s.pointHead}>
          {k === 'asc' ? <span className={s.angleMark}>AC</span> : <Glyph3D name={k} size={44} color={pointColor(k)} ground="light" />}
          <span>
            <span className={s.pointTitle}>
              {k === 'asc' ? `${sg.name} rising` : `${pointName(k)} in ${sg.name}`}
            </span>
            <span className={s.pointMeta}>
              {formatDegree(pos.lon)} {sg.name}
              {house ? ` · ${ordinal(house)} house` : ''}
              {pos.retrograde ? ' · retrograde' : ''}
            </span>
          </span>
        </h3>
        <p className={s.p}>{CHILD_IN_SIGN[k][pos.sign]}</p>
        {house && (
          <p className={s.p}>
            In {n}’s chart, {pointName(k) === 'Sun' || pointName(k) === 'Moon' ? 'the ' : ''}
            {pointName(k)} sits in the {ordinal(house)} house, so this shows most in {CHILD_HOUSE[house - 1]}.
          </p>
        )}
        {k === 'saturn' && <p className={s.p}>{fillName(SATURN_NOTE, n)}</p>}
        {other !== null && (
          <>
            <p className={c.note}>
              {fillName(CHILD_CUSP, n)
                .replace('{p}', `${pointName(k) === 'Sun' || pointName(k) === 'Moon' ? 'the ' : ''}${pointName(k)}`)
                .replace('{a}', SIGNS[cusp!.from].name)
                .replace('{b}', SIGNS[cusp!.to].name)}
            </p>
            <h3 className={s.h3}>
              <Glyph name={SIGNS[other].key as SignKey} size={24} color={ELEMENT_COLORS[SIGNS[other].element]} weight={1.8} /> {pointName(k)} in {SIGNS[other].name}
            </h3>
            <p className={s.p}>{CHILD_IN_SIGN[k][other]}</p>
          </>
        )}
        <aside className={c.tips}>
          <p className={c.tipsHead}>For {n}’s grown ups</p>
          <ul className={c.tipList}>
            {tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
