'use client';

import { useChart } from '@/components/useChart';
import { formatDegree, type PointKey } from '@/lib/astro/chart';
import { SIGNS } from '@/lib/astro/constants';
import { ordinal, pointName, pointPosition, readingOrder } from '@/lib/astro/interpretations';
import type { BirthProfile } from '@/lib/profile';

/** The person's birth chart as plain facts, put in front of every brief so the writer never guesses a natal position. */
export default function NatalFacts({ person }: { person: BirthProfile }) {
  const chart = useChart(person);
  if (!chart) return null;
  const points = readingOrder(chart);
  return (
    <article>
      <h2>Birth chart of {person.name}</h2>
      <p>
        Born {person.date} at {person.time ?? 'an unknown time'} in {person.city.name}, {person.city.country} ({person.city.timeZone}).
        {chart.timeKnown ? ' Placidus houses.' : ' Birth time unknown: no houses, Ascendant or Midheaven, and the Moon may be off by a few degrees.'}
      </p>
      <h3>Positions</h3>
      <ul>
        {points.map((k: PointKey) => {
          const p = pointPosition(chart, k)!;
          return (
            <li key={k}>
              {pointName(k)} in {SIGNS[p.sign].name}, {formatDegree(p.lon)} {SIGNS[p.sign].name}
              {p.house && k !== 'asc' && k !== 'mc' ? `, ${ordinal(p.house)} house` : ''}
              {p.retrograde ? ', retrograde' : ''}
            </li>
          );
        })}
      </ul>
      {chart.houses && (
        <>
          <h3>House cusps</h3>
          <ul>
            {chart.houses.map((c, i) => (
              <li key={i}>
                {ordinal(i + 1)} house cusp: {formatDegree(c)} {SIGNS[Math.floor(c / 30)].name}
              </li>
            ))}
          </ul>
        </>
      )}
      <h3>Aspects in the birth chart</h3>
      <ul>
        {chart.aspects.map((a) => (
          <li key={`${a.a}-${a.b}`}>
            {pointName(a.a)} {a.def.kind} {pointName(a.b)}, orb {a.orb.toFixed(1)}°
          </li>
        ))}
      </ul>
    </article>
  );
}
