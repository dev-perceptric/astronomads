import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { CATALOG, SAMPLE_A, SAMPLE_B, SAMPLE_CHILD, SAMPLE_FROM, type ReportKey } from '@/lib/reports/catalog';
import { orderForBrief } from '@/lib/server/reportJobs';
import { workerKey } from '@/lib/server/workerKey';
import BriefDoc from './BriefDoc';

/*
 * The chart data a written report is made from, drawn on the server so the report worker can read it as
 * text. Real orders need the worker key in the x-worker-key header; ?sample=<report> shows the made up
 * sample people and is open, like the sample pages.
 */
export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Chart data', robots: { index: false, follow: false } };

export default async function BriefPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const sample = CATALOG.find((c) => c.key === sp.sample);
  if (sample) {
    const people = sample.people === 2 ? [SAMPLE_A, SAMPLE_B] : [sample.key === 'child' ? SAMPLE_CHILD : SAMPLE_A];
    return <BriefDoc product={sample.key} people={people} from={SAMPLE_FROM.toISOString()} />;
  }
  const key = (await headers()).get('x-worker-key');
  const secret = workerKey();
  if (!secret || key !== secret || !sp.order) notFound();
  const o = await orderForBrief(sp.order);
  if (!o) notFound();
  return <BriefDoc product={o.product as ReportKey} people={o.people} from={o.from} />;
}
