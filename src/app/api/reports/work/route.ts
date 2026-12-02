import type { NextRequest } from 'next/server';
import { dbConfigured } from '@/lib/server/db';
import { fail, json } from '@/lib/server/http';
import { runReportWorker } from '@/lib/server/reportJobs';
import { writerConfigured } from '@/lib/server/reportWriter';
import { workerKey } from '@/lib/server/workerKey';

/**
 * Runs one pass of the report worker. The server already runs it every few minutes (instrumentation.ts);
 * this lets an outside cron job poke it too. Needs the worker key (workerKey()) in the x-worker-key header.
 */
export async function POST(req: NextRequest) {
  const key = workerKey();
  if (!key || req.headers.get('x-worker-key') !== key) return fail('Not found.', 404);
  if (!dbConfigured() || !writerConfigured()) return fail('Report writing is not set up on this server.', 503);
  // The pass can take minutes; answer now and let it run.
  void runReportWorker();
  return json({ started: true }, 202);
}
