'use client';

import Link from 'next/link';
import { useChart } from '@/components/useChart';
import { SIGNS, type BodyKey } from '@/lib/astro/constants';
import { signForDay } from '@/lib/astro/timing';
import { ENGINE } from '@/lib/placements/facts';
import { PersonBar, usePerson } from '../../tools/_tool/parts';
import s from './placement.module.css';

/** "Is your Moon in Scorpio?" worked out from the reader's saved or entered birth details. */
export default function Checker({ body, sign, bodyName, written }: { body: BodyKey; sign: number; bodyName: string; written: boolean[] }) {
  const { profile, isExample, choose } = usePerson();
  const chart = useChart(profile);
  if (!profile || !chart) return <p className={s.promoText}>Loading your chart…</p>;
  const p = chart.placements.find((x) => x.body === body)!;
  const day = chart.timeKnown ? null : signForDay(ENGINE[body], profile.date, profile.city.timeZone);
  const unsure = day && !day.certain ? day : null;
  const first = profile.name.split(' ')[0];
  const here = unsure ? unsure.from === sign || unsure.to === sign : p.sign === sign;
  return (
    <div className={s.check}>
      <PersonBar profile={profile} isExample={isExample} choose={choose} label="Whose chart?" />
      <p className={s.answer}>
        {unsure
          ? `${first}'s ${bodyName} is in ${SIGNS[unsure.from].name} or ${SIGNS[unsure.to].name}`
          : `${first}'s ${bodyName} is in ${SIGNS[p.sign].name}${here ? '.' : ''}`}
      </p>
      <p className={s.promoText}>
        {unsure
          ? `The ${bodyName} changed sign on that day. Add a birth time to know for sure.`
          : here
            ? `This page is about ${isExample ? 'this' : 'your'} placement.`
            : written[p.sign]
              ? <>Read <Link href={`/astrology/${body}-in-${SIGNS[p.sign].key}`}>{bodyName} in {SIGNS[p.sign].name}</Link> instead, or see the whole chart.</>
              : `${bodyName} in ${SIGNS[p.sign].name} has its own page soon. Until then, see the whole chart.`}
      </p>
      <div className={s.promoRow}>
        <Link href="/chart" className="nm-btn nm-btn-primary">
          See the whole chart
        </Link>
      </div>
    </div>
  );
}
