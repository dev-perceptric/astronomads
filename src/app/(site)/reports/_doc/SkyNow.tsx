'use client';

import * as Astronomy from 'astronomy-engine';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import ChartWheel from '@/components/ChartWheel';
import { Glyph, type SignKey } from '@/components/Glyph';
import { chartAt, formatDegree, moonPhase, positionsAt, trueNode, type Chart } from '@/lib/astro/chart';
import { ELEMENT_COLORS, SIGNS, bodyByKey, type BodyKey } from '@/lib/astro/constants';
import { meanLilith } from '@/lib/astro/lilith';
import st from './store.module.css';

export type FamousPick = { name: string; occupation: string; date: string; sun: number; moon: number };

type Row = { key: string; name: string; lon: number; retro: boolean };
type Sky = { at: Date; chart: Chart; rows: Row[]; phase: { name: string; illumination: number; angle: number }; next: { kind: string; date: Date }[]; pick: FamousPick };

const when = (d: Date) => `${d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' })}, ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })} UTC`;
const longDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(2000, m - 1, d));
  dt.setUTCFullYear(y);
  return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
};

/** The sidebar of the store: the sky right now, the Moon's phase and a famous chart. Worked out in the browser. */
export default function SkyNow({ famous }: { famous: FamousPick[] }) {
  const [sky, setSky] = useState<Sky | null>(null);

  useEffect(() => {
    const at = new Date();
    const pos = positionsAt(at);
    const rows: Row[] = pos.map((p) => ({ key: p.body, name: bodyByKey(p.body as BodyKey).name, lon: p.lon, retro: p.retrograde }));
    rows.push({ key: 'nnode', name: 'North Node', lon: trueNode(at), retro: true });
    rows.push({ key: 'lilith', name: 'Lilith', lon: meanLilith(at), retro: false });
    const next = [0, 90, 180, 270]
      .map((deg) => ({ deg, t: Astronomy.SearchMoonPhase(deg, at, 40) }))
      .filter((x) => x.t)
      .map((x) => ({ kind: ['New Moon', 'First Quarter', 'Full Moon', 'Last Quarter'][x.deg / 90], date: x.t!.date }))
      .sort((a, b) => a.date.getTime() - b.date.getTime())
      .slice(0, 2);
    setSky({ at, chart: chartAt(at, 51.4779, 0, false), rows, phase: moonPhase(at), next, pick: famous[Math.floor(Math.random() * famous.length)] });
  }, [famous]);

  if (!sky) return <div className={st.sideCard} aria-busy="true" style={{ minHeight: 420 }} />;
  const lit = sky.phase.illumination;
  const waxing = sky.phase.angle < 180;
  const sunSign = Math.floor(sky.pick.sun / 30);
  const moonSign = Math.floor(sky.pick.moon / 30);

  return (
    <>
      <div className={st.sideCard}>
        <p className="nm-label">The sky now</p>
        <p className={st.sideWhen}>{when(sky.at)}</p>
        <div className={st.sideWheel}>
          <ChartWheel chart={sky.chart} name="The sky now" ground="light" />
        </div>
        <table className={st.sky}>
          <tbody>
            {sky.rows.map((r) => {
              const sg = SIGNS[Math.floor(r.lon / 30)];
              return (
                <tr key={r.key}>
                  <th scope="row">{r.name}</th>
                  <td className={st.deg}>
                    {formatDegree(r.lon)}
                    {r.retro && r.key !== 'nnode' && <span className={st.retro}>R</span>}
                  </td>
                  <td>
                    <Glyph name={sg.key as SignKey} size={14} color={ELEMENT_COLORS[sg.element]} weight={2} /> {sg.name}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <Link href="/today" className="nm-btn">
          Your sky today
        </Link>
      </div>
      <div className={st.sideCard}>
        <p className="nm-label">Moon phase</p>
        <div className={st.moonRow}>
          <svg viewBox="-20 -20 40 40" width="56" height="56" aria-hidden="true" className={st.moonDisc}>
            <circle r="18" className={st.moonDark} />
            <path className={st.moonLit} d={moonPath(lit, waxing)} />
          </svg>
          <div>
            <p className={st.moonName}>{sky.phase.name}</p>
            <p className={st.moonLine}>{Math.round(lit * 100)}% lit, {waxing ? 'growing' : 'shrinking'}</p>
          </div>
        </div>
        <ul className={st.moonNext}>
          {sky.next.map((n) => (
            <li key={n.kind}>
              <span>{n.kind}</span> {when(n.date)}
            </li>
          ))}
        </ul>
      </div>
      <div className={st.sideCard}>
        <p className="nm-label">A famous chart</p>
        <p className={st.famousName}>{sky.pick.name}</p>
        <p className={st.famousLine}>
          {sky.pick.occupation}, born {longDate(sky.pick.date)}
        </p>
        <p className={st.famousSigns}>
          <span>
            <Glyph name="sun" size={16} color="var(--p-sun)" weight={2} /> Sun in {SIGNS[sunSign].name}
          </span>
          <span>
            <Glyph name="moon" size={16} color="var(--p-moon)" weight={2} /> Moon in {SIGNS[moonSign].name}
          </span>
        </p>
        <Link href="/tools/celebrity-match" className="nm-btn">
          Find your famous match
        </Link>
      </div>
    </>
  );
}

/** The lit part of the Moon as an SVG path, radius 18. */
function moonPath(lit: number, waxing: boolean): string {
  const r = 18;
  const x = r * Math.abs(1 - 2 * lit);
  const outer = waxing ? 1 : 0;
  const inner = lit > 0.5 ? outer : 1 - outer;
  return `M 0 ${-r} A ${r} ${r} 0 0 ${outer} 0 ${r} A ${x} ${r} 0 0 ${inner} 0 ${-r} Z`;
}
