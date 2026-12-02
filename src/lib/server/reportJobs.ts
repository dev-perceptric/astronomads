import type { BirthProfile } from '@/lib/profile';
import { PRODUCTS, DELIVERY_HOURS, type ProductKey } from '@/lib/reports/products';
import { htmlToBrief } from '@/lib/reports/writer/brief';
import { checkReport, parseReport, type WrittenReport } from '@/lib/reports/writer/format';
import { editorRequest, editorSystem, fixRequest, writerRequest, writerSystem } from '@/lib/reports/writer/prompt';
import { dbConfigured, query } from './db';
import { siteUrl } from './google';
import { mailConfigured, sendOrderReceived, sendReportReady, supportInbox, trySend } from './mail';
import { loadOrder, pendingTokens, reportFrom, type Order } from './orders';
import { workerKey } from './workerKey';
import { batchResults, submitBatch, writeNow, writerConfigured, type WriteRequest, type WriteResult } from './reportWriter';

/*
 * The life of a written report, one row in report_jobs per paid order:
 *   queued   -> the chart data is read from /brief and the writer's request joins a batch
 *   drafting -> the writer's batch is running
 *   editing  -> the editor's batch is running (the draft and the chart data go in)
 *   fixing   -> the automatic checks found problems; a fix request is running
 *   ready    -> delivered: the reader is emailed
 *   review   -> the checks still fail after the fixes, or the API keeps failing: a person looks at it
 * The worker runs every few minutes (see instrumentation.ts) and can be poked at /api/reports/work.
 * Close to the deadline, steps run right away instead of in a batch.
 */
export type JobStatus = 'queued' | 'drafting' | 'editing' | 'fixing' | 'ready' | 'review';
type JobRow = { order_token: string; status: JobStatus; batch_id: string | null; brief: string | null; draft: string | null; report: string | null; issues: string | null; attempts: number; due_at: string; delivered_at: string | null };

/** Hours before the deadline when the worker stops batching and writes directly. */
const RUSH_HOURS = 10;
const MAX_FIXES = 2;
const MAX_TRIES = 3;

const asDate = (s: string) => new Date(`${s.replace(' ', 'T')}Z`);
const dueText = (d: Date) => d.toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'UTC', timeZoneName: 'short' });
const link = (token: string) => `${siteUrl()}/reports/view?order=${token}`;
const people = (o: Order): BirthProfile[] => o.people.map((p) => ({ name: p.name, date: p.date, time: p.time, city: p.city }));

/** The order as the brief page draws it. */
export async function orderForBrief(token: string): Promise<{ product: ProductKey; people: BirthProfile[]; from: string } | null> {
  const loaded = await loadOrder(token);
  if (!loaded || loaded.order.status !== 'paid') return null;
  const o = loaded.order;
  return { product: o.product, people: people(o), from: reportFrom(o).toISOString() };
}

/** The public state of an order's written reading, for the report page. */
export async function jobFor(token: string): Promise<{ status: 'writing' | 'ready'; dueAt: string; report: WrittenReport | null } | null> {
  const rows = await query<JobRow[]>('SELECT status, due_at, report FROM report_jobs WHERE order_token = ?', [token]);
  const j = rows[0];
  if (!j) return null;
  return j.status === 'ready' && j.report ? { status: 'ready', dueAt: j.due_at, report: parseReport(j.report) } : { status: 'writing', dueAt: j.due_at, report: null };
}

/** Called when a payment is first seen: opens the job and sends the "we are writing it" email. */
export async function startJob(order: Order): Promise<void> {
  const due = new Date(Date.now() + DELIVERY_HOURS * 3600_000);
  const res = await query<{ affectedRows: number }>('INSERT IGNORE INTO report_jobs (order_token, due_at) VALUES (?, ?)', [order.token, due.toISOString().slice(0, 19).replace('T', ' ')]);
  if (res.affectedRows > 0 && order.email && mailConfigured()) {
    sendOrderReceived(order.email, PRODUCTS[order.product].name, link(order.token), dueText(due)).catch((e) => console.error('[reports] receipt email failed', e));
  }
  if (writerConfigured()) void runReportWorker();
}

const names = (o: Order) => o.people.map((p) => p.name);

async function readBrief(token: string): Promise<string> {
  const res = await fetch(`${siteUrl()}/brief?order=${encodeURIComponent(token)}`, { headers: { 'x-worker-key': workerKey() ?? '' }, cache: 'no-store' });
  if (!res.ok) throw new Error(`brief ${res.status}`);
  const brief = htmlToBrief(await res.text());
  if (brief.length < 500) throw new Error('brief too short');
  return brief;
}

type Step = { job: JobRow; order: Order; req: WriteRequest; next: JobStatus };

function stepFor(job: JobRow, order: Order, status: JobStatus): Step {
  const base = { product: order.product, names: names(order), brief: job.brief! };
  const id = `${status[0]}${job.attempts}-${job.order_token}`.slice(0, 64);
  if (status === 'drafting') return { job, order, next: status, req: { id, system: writerSystem(), user: writerRequest(base) } };
  if (status === 'editing') return { job, order, next: status, req: { id, system: editorSystem(), user: editorRequest({ ...base, draft: job.draft! }) } };
  return { job, order, next: status, req: { id, system: editorSystem(), user: fixRequest({ report: job.report!, issues: JSON.parse(job.issues ?? '[]') as string[], brief: job.brief! }) } };
}

async function save(token: string, fields: Partial<Record<keyof JobRow | 'tokens_in' | 'tokens_out', string | number | null>>, add?: { tokensIn: number; tokensOut: number }) {
  const keys = Object.keys(fields);
  const sets = keys.map((k) => `${k} = ?`);
  if (add) sets.push('tokens_in = tokens_in + ?', 'tokens_out = tokens_out + ?');
  await query(`UPDATE report_jobs SET ${sets.join(', ')} WHERE order_token = ?`, [...keys.map((k) => fields[k as keyof typeof fields]), ...(add ? [add.tokensIn, add.tokensOut] : []), token]);
}

async function deliver(job: JobRow, order: Order, report: string) {
  await save(job.order_token, { status: 'ready', report, batch_id: null, delivered_at: new Date().toISOString().slice(0, 19).replace('T', ' ') });
  if (order.email && mailConfigured()) await sendReportReady(order.email, PRODUCTS[order.product].name, link(order.token)).catch((e) => console.error('[reports] ready email failed', e));
}

async function toReview(job: JobRow, order: Order, why: string) {
  await save(job.order_token, { status: 'review', batch_id: null, issues: JSON.stringify([why]) });
  await trySend({ to: supportInbox(), subject: `Report needs a look: ${PRODUCTS[order.product].name}`, text: `The written ${PRODUCTS[order.product].name} for order ${order.token} needs a person to check it before it is due at ${job.due_at} UTC.\n\nWhy: ${why}\n\nOrder page: ${link(order.token)}` });
}

/** Applies one finished step and says what should run next, if anything. */
async function apply(step: Step, result: WriteResult): Promise<Step | null> {
  const { job, order } = step;
  if (!result.ok) {
    if (result.retry && job.attempts + 1 < MAX_TRIES) {
      await save(job.order_token, { attempts: job.attempts + 1, batch_id: null });
      return stepFor({ ...job, attempts: job.attempts + 1 }, order, step.next);
    }
    await toReview(job, order, `The writer failed: ${result.error}`);
    return null;
  }
  const add = { tokensIn: result.tokensIn, tokensOut: result.tokensOut };
  if (step.next === 'drafting') {
    await save(job.order_token, { draft: result.text, status: 'editing', batch_id: null, attempts: 0 }, add);
    return stepFor({ ...job, draft: result.text, attempts: 0 }, order, 'editing');
  }
  const issues = checkReport(order.product, result.text, job.brief!);
  if (!issues.length) {
    await save(job.order_token, {}, add);
    await deliver(job, order, result.text);
    return null;
  }
  const fixes = step.next === 'fixing' ? job.attempts + 1 : 0;
  if (fixes >= MAX_FIXES) {
    await save(job.order_token, { report: result.text }, add);
    await toReview({ ...job, report: result.text }, order, issues.slice(0, 10).join(' | '));
    return null;
  }
  await save(job.order_token, { report: result.text, issues: JSON.stringify(issues), status: 'fixing', batch_id: null, attempts: fixes }, add);
  return stepFor({ ...job, report: result.text, issues: JSON.stringify(issues), attempts: fixes }, order, 'fixing');
}

const g = globalThis as unknown as { astroReportWorker?: Promise<void> | null };

/** One pass of the worker. Only one pass runs at a time in a server. */
export function runReportWorker(): Promise<void> {
  if (!g.astroReportWorker)
    g.astroReportWorker = workerPass()
      .catch((e) => console.error('[reports] worker', e))
      .finally(() => {
        g.astroReportWorker = null;
      });
  return g.astroReportWorker;
}

async function workerPass(): Promise<void> {
  if (!writerConfigured() || !dbConfigured()) return;
  // Payments made while the buyer closed the tab: Stripe says paid, so open the job.
  for (const token of await pendingTokens()) {
    const l = await loadOrder(token).catch(() => null);
    if (l?.justPaid) await startJob(l.order);
  }
  const jobs = await query<JobRow[]>("SELECT order_token, status, batch_id, brief, draft, report, issues, attempts, due_at, delivered_at FROM report_jobs WHERE status IN ('queued', 'drafting', 'editing', 'fixing') ORDER BY due_at LIMIT 200");
  const now = Date.now();
  const batch: Step[] = [];
  const rush: Step[] = [];
  const queue = (s: Step) => ((asDate(s.job.due_at).getTime() - now) / 3600_000 < RUSH_HOURS ? rush : batch).push(s);

  // Group running batches so each is read once.
  const running = new Map<string, JobRow[]>();
  for (const job of jobs) {
    const loaded = await loadOrder(job.order_token).catch(() => null);
    if (!loaded) continue;
    const order = loaded.order;
    if (job.status === 'queued') {
      try {
        const brief = await readBrief(job.order_token);
        await save(job.order_token, { brief, status: 'drafting' });
        queue(stepFor({ ...job, brief }, order, 'drafting'));
      } catch (e) {
        console.error('[reports] brief', job.order_token, e);
      }
      continue;
    }
    if (job.batch_id) {
      if (!running.has(job.batch_id)) running.set(job.batch_id, []);
      running.get(job.batch_id)!.push(job);
    } else queue(stepFor(job, order, job.status));
  }

  for (const [batchId, list] of running) {
    const results = await batchResults(batchId).catch((e) => {
      console.error('[reports] batch read', batchId, e);
      return null;
    });
    for (const job of list) {
      const order = (await loadOrder(job.order_token))!.order;
      const step = stepFor(job, order, job.status);
      if (!results) {
        // Still running: if the deadline is close, write this one directly instead.
        if ((asDate(job.due_at).getTime() - now) / 3600_000 < RUSH_HOURS / 2) rush.push(step);
        continue;
      }
      const next = await apply(step, results.get(step.req.id) ?? { ok: false, error: 'missing from batch', retry: true });
      if (next) queue(next);
    }
  }

  if (batch.length) {
    try {
      const id = await submitBatch(batch.map((s) => s.req));
      for (const s of batch) await save(s.job.order_token, { batch_id: id, status: s.next });
    } catch (e) {
      console.error('[reports] batch submit', e);
      rush.push(...batch.filter((s) => (asDate(s.job.due_at).getTime() - now) / 3600_000 < RUSH_HOURS));
    }
  }

  // Direct writing for anything near its deadline, one step after another until done.
  for (const first of rush) {
    let s: Step | null = first;
    while (s) s = await apply(s, await writeNow(s.req));
  }
}
