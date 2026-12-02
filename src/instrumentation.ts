/**
 * Runs once when the server starts. Starts the report worker on a timer, so paid reports are written and
 * delivered without an outside cron job. Only on the Node server, only when the writer and database are set up.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;
  if (!process.env.ANTHROPIC_API_KEY || !process.env.WORKER_KEY) return;
  const { runReportWorker } = await import('./lib/server/reportJobs');
  const every = Number(process.env.REPORT_WORKER_MINUTES || 5) * 60_000;
  setTimeout(() => void runReportWorker(), 30_000);
  setInterval(() => void runReportWorker(), every).unref();
}
