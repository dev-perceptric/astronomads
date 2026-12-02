'use client';

import { REPORT_DOCS } from '@/app/(site)/reports/_doc/samples';
import type { ReportKey } from '@/lib/reports/catalog';
import type { BirthProfile } from '@/lib/profile';
import NatalFacts from './NatalFacts';

/** The computed report for the writer to read: every fact and base reading, drawn in full. */
export default function BriefDoc({ product, people, from }: { product: ReportKey; people: BirthProfile[]; from: string }) {
  return (
    <>
      {people.map((p) => (
        <NatalFacts key={p.name} person={p} />
      ))}
      {REPORT_DOCS[product]({ a: people[0], b: people[1], from: new Date(from), full: true })}
    </>
  );
}
