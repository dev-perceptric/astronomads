/**
 * Runs once when the server starts. On the Node server it starts the report worker on a timer, so paid
 * reports are written and delivered without an outside cron job. The import sits inside the runtime check
 * so the database code never reaches the edge bundle.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./instrumentation-node');
  }
}
