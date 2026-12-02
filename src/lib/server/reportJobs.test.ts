import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CATALOG } from '@/lib/reports/catalog';
import { OUTLINES } from '@/lib/reports/writer/outlines';

/*
 * The life of a written report, with the database, the Claude API, Stripe and mail faked: an order is paid,
 * the brief is read, the writer and editor batches run, the checks find a problem, a fix runs, and the
 * report is delivered. Also the rush path near the deadline.
 */

type Job = Record<string, string | number | null>;
const jobs = new Map<string, Job>();

vi.mock('./db', () => ({
  dbConfigured: () => true,
  query: vi.fn(async (sql: string, params: unknown[] = []) => {
    if (sql.startsWith('INSERT IGNORE INTO report_jobs')) {
      const [token, due] = params as string[];
      if (jobs.has(token)) return { affectedRows: 0 };
      jobs.set(token, { order_token: token, status: 'queued', batch_id: null, brief: null, draft: null, report: null, issues: null, attempts: 0, tokens_in: 0, tokens_out: 0, due_at: due, delivered_at: null });
      return { affectedRows: 1 };
    }
    if (sql.startsWith('SELECT status, due_at, report FROM report_jobs')) return [...jobs.values()].filter((j) => j.order_token === params[0]);
    if (sql.startsWith('SELECT order_token')) return [...jobs.values()].filter((j) => ['queued', 'drafting', 'editing', 'fixing'].includes(String(j.status)));
    if (sql.startsWith('UPDATE report_jobs SET')) {
      const sets = sql.slice('UPDATE report_jobs SET '.length, sql.indexOf(' WHERE')).split(', ');
      const token = params[params.length - 1] as string;
      const j = jobs.get(token)!;
      sets.forEach((s, i) => {
        const [k, expr] = s.split(' = ');
        j[k] = expr.includes('+') ? Number(j[k]) + Number(params[i]) : (params[i] as string | number | null);
      });
      return { affectedRows: 1 };
    }
    throw new Error(`unexpected sql ${sql}`);
  }),
}));

const order = {
  token: 'tok_aaaaaaaaaaaaaaaaaaaaaaaa',
  product: 'year' as const,
  people: [{ name: 'Maya Rivers', date: '1994-03-14', time: '08:20', city: { id: 2267057, name: 'Lisbon', region: 'Lisbon', country: 'Portugal', lat: 38.7251, lon: -9.1498, timeZone: 'Europe/Lisbon', population: 1 } }],
  email: 'buyer@example.com',
  status: 'paid' as const,
  params: {},
  createdAt: '2026-12-02 10:00:00',
  paidAt: '2026-12-02 10:00:00',
};
vi.mock('./orders', () => ({
  loadOrder: vi.fn(async () => ({ order, justPaid: false })),
  pendingTokens: vi.fn(async () => []),
  reportFrom: () => new Date('2026-12-02T10:00:00Z'),
}));

const mail = { received: 0, ready: 0, support: 0 };
vi.mock('./mail', () => ({
  mailConfigured: () => true,
  supportInbox: () => 'support@example.com',
  sendOrderReceived: vi.fn(async () => void mail.received++),
  sendReportReady: vi.fn(async () => void mail.ready++),
  trySend: vi.fn(async () => void mail.support++),
}));

/** A report that passes every check: all chapters, long enough, clean words, facts from the brief. */
const good = () => {
  const o = OUTLINES.year;
  const para = 'Saturn in Pisces asks you to rest in the stillness under every busy day. Breathe once before you answer a hard message, and let the answer come from that calm place inside you.';
  const per = Math.ceil(o.words[0] / o.chapters.length / para.split(' ').length) + 1;
  return `# 12 Month Forecast for Maya\n\n${o.chapters.map((c) => `## ${c}\n\n${Array(per).fill(para).join('\n\n')}\n\n- Take one slow walk this week.`).join('\n\n')}`;
};
const BRIEF = `<html><article><h2>Birth chart</h2><p>Saturn in Pisces, 5°19′ Pisces, 12th house. Sun in Pisces. Exact on 14 January 2027.</p>${'<p>More chart data to read with care and attention.</p>'.repeat(40)}</article></html>`;

const writer = { batches: new Map<string, { id: string; user: string }[]>(), n: 0, direct: 0, draftsUser: [] as string[] };
let replies: ((user: string) => string)[] = [];
vi.mock('./reportWriter', () => ({
  writerConfigured: () => true,
  submitBatch: vi.fn(async (reqs: { id: string; user: string }[]) => {
    const id = `batch_${++writer.n}`;
    writer.batches.set(id, reqs);
    return id;
  }),
  batchResults: vi.fn(async (id: string) => {
    const reqs = writer.batches.get(id)!;
    return new Map(reqs.map((r) => [r.id, { ok: true, text: replies.shift()!(r.user), tokensIn: 1000, tokensOut: 2000 }]));
  }),
  writeNow: vi.fn(async (r: { user: string }) => {
    writer.direct++;
    return { ok: true, text: replies.shift()!(r.user), tokensIn: 1000, tokensOut: 2000 };
  }),
}));

describe('written reports', () => {
  let jobsMod: typeof import('./reportJobs');
  beforeEach(async () => {
    jobs.clear();
    Object.assign(mail, { received: 0, ready: 0, support: 0 });
    writer.batches.clear();
    writer.direct = 0;
    process.env.WORKER_KEY = 'wk';
    process.env.SITE_URL = 'https://astro.test';
    globalThis.fetch = vi.fn(async (u: RequestInfo | URL, init?: RequestInit) => {
      expect(String(u)).toBe(`https://astro.test/brief?order=${order.token}`);
      expect((init?.headers as Record<string, string>)['x-worker-key']).toBe('wk');
      return new Response(BRIEF);
    }) as typeof fetch;
    jobsMod = await import('./reportJobs');
  });

  it('writes, edits, fixes and delivers a report through batches', async () => {
    replies = [
      () => good(), // the writer's draft
      () => good().replace('Breathe once', 'Do not wait. Breathe once'), // the editor slips in a banned word
      (user) => {
        expect(user).toContain('Banned word');
        return good(); // the fix
      },
    ];
    await jobsMod.startJob(order as never);
    await jobsMod.runReportWorker();
    expect(mail.received).toBe(1);
    const job = jobs.get(order.token)!;
    expect(job.status).toBe('drafting');
    expect(String(job.brief)).toContain('Saturn in Pisces');
    // The writer's request carries the outline and the chart data.
    const first = [...writer.batches.values()][0][0];
    expect(first.user).toContain('12 Month Forecast');
    expect(first.user).toContain('<chart_data>');

    await jobsMod.runReportWorker(); // draft in, editor batch out
    expect(jobs.get(order.token)!.status).toBe('editing');
    await jobsMod.runReportWorker(); // edit in, checks fail, fix batch out
    expect(jobs.get(order.token)!.status).toBe('fixing');
    await jobsMod.runReportWorker(); // fix in, delivered
    const done = jobs.get(order.token)!;
    expect(done.status).toBe('ready');
    expect(mail.ready).toBe(1);
    expect(done.tokens_out).toBe(6000);
    const shown = await jobsMod.jobFor(order.token);
    expect(shown?.status).toBe('ready');
    expect(shown?.report?.chapters.length).toBe(OUTLINES.year.chapters.length);
  });

  it('writes straight through when the deadline is close', async () => {
    replies = [() => good(), () => good()];
    await jobsMod.startJob(order as never);
    jobs.get(order.token)!.due_at = new Date(Date.now() + 2 * 3600_000).toISOString().slice(0, 19).replace('T', ' ');
    await jobsMod.runReportWorker();
    expect(writer.direct).toBe(2);
    expect(jobs.get(order.token)!.status).toBe('ready');
    expect(mail.ready).toBe(1);
  });

  it('hands a report to a person when the checks keep failing', async () => {
    const bad = () => good().replace('Breathe once', 'Do not wait. Breathe once');
    replies = [() => good(), bad, bad, bad];
    await jobsMod.startJob(order as never);
    jobs.get(order.token)!.due_at = new Date(Date.now() + 3600_000).toISOString().slice(0, 19).replace('T', ' ');
    await jobsMod.runReportWorker();
    expect(jobs.get(order.token)!.status).toBe('review');
    expect(mail.support).toBe(1);
    expect(mail.ready).toBe(0);
  });

  it('has an outline for every report', () => {
    for (const c of CATALOG) expect(OUTLINES[c.key].chapters.length, c.key).toBeGreaterThan(2);
  });
});
