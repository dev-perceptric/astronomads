'use client';

import { useEffect, useState } from 'react';
import { SIGNS, type BodyKey } from '@/lib/astro/constants';
import { eclipticLongitude } from '@/lib/astro/chart';
import { nextIngress } from '@/lib/astro/ingress';
import { ENGINE } from '@/lib/placements/facts';
import s from './placement.module.css';

const LIMIT: Partial<Record<BodyKey, number>> = { jupiter: 4500, saturn: 11000, uranus: 31000, neptune: 61000, pluto: 92000 };
const fmt = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** When the body is next in the sign, worked out in the browser so the dates are always current. */
export default function NextVisits({ body, sign, bodyName }: { body: BodyKey; sign: number; bodyName: string }) {
  const [rows, setRows] = useState<{ start: Date; end: Date | null }[] | null>(null);
  const [now, setNow] = useState(false);
  useEffect(() => {
    const engine = ENGINE[body];
    const t = new Date();
    const inNow = Math.floor(eclipticLongitude(engine, t) / 30) === sign;
    setNow(inNow);
    const out: { start: Date; end: Date | null }[] = [];
    let from = t;
    const count = body === 'moon' ? 4 : body === 'sun' ? 2 : 2;
    for (let i = 0; i < count; i++) {
      const start = nextIngress(engine, sign, from, LIMIT[body] ?? 900);
      if (!start) break;
      const end = nextIngress(engine, (sign + 1) % 12, start, LIMIT[body] ?? 900);
      out.push({ start, end });
      from = new Date((end ?? start).getTime() + 3600e3);
    }
    setRows(out);
  }, [body, sign]);
  if (!rows) return null;
  return (
    <>
      {now && <p className={s.dignity}>The {bodyName} is in {SIGNS[sign].name} right now.</p>}
      {rows.length ? (
        <ul className={s.visits}>
          {rows.map((r) => (
            <li key={r.start.toISOString()}>
              <strong>{fmt(r.start)}</strong>
              {r.end ? `until ${fmt(r.end)}` : 'and staying a long while'}
            </li>
          ))}
        </ul>
      ) : (
        <p className={s.dignity}>The {bodyName} reaches {SIGNS[sign].name} again more than a lifetime from now.</p>
      )}
    </>
  );
}
