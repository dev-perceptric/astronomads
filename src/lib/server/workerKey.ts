import { createHash } from 'node:crypto';

/**
 * The secret the report worker uses to read /brief and to be poked at /api/reports/work. WORKER_KEY when
 * set; otherwise made from a secret the server already has (the database password), so it never needs its
 * own setting. Null when there is nothing to make it from.
 */
export function workerKey(): string | null {
  if (process.env.WORKER_KEY) return process.env.WORKER_KEY;
  const base = process.env.DB_PASSWORD || process.env.DATABASE_URL || process.env.SMTP_PASS;
  return base ? createHash('sha256').update(`astronomads-report-worker:${base}`).digest('hex') : null;
}
