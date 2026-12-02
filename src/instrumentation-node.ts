import { runReportWorker } from './lib/server/reportJobs';

/** Starts the report worker on a timer (Node server only; see instrumentation.ts). */
if (process.env.ANTHROPIC_API_KEY) {
  const every = Number(process.env.REPORT_WORKER_MINUTES || 5) * 60_000;
  setTimeout(() => void runReportWorker(), 30_000);
  setInterval(() => void runReportWorker(), every).unref();
}
