#!/usr/bin/env node
/**
 * Adds monthly US Google search volume to docs/content-keywords.csv from DataForSEO
 * (Google Ads search volume, live; 1,000 keywords per request). Needs DATAFORSEO_LOGIN and
 * DATAFORSEO_PASSWORD, or a proxy that signs requests to api.dataforseo.com.
 *   node scripts/keyword-volumes.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../docs/content-keywords.csv', import.meta.url);
const [head, ...lines] = readFileSync(file, 'utf8').trim().split('\n');
const parse = (line) => line.match(/("([^"]|"")*"|[^,]*)(,|$)/g).slice(0, -1).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, '').replace(/""/g, '"'));
const cols = head.split(',').slice(0, 4);
const rows = lines.map((l) => Object.fromEntries(parse(l).slice(0, 4).map((v, i) => [cols[i], v])));

const auth = 'Basic ' + Buffer.from(`${process.env.DATAFORSEO_LOGIN || 'x'}:${process.env.DATAFORSEO_PASSWORD || 'x'}`).toString('base64');
const volumes = new Map();
let cost = 0;
const unique = [...new Set(rows.map((r) => r.keyword))];
for (let i = 0; i < unique.length; i += 1000) {
  const batch = unique.slice(i, i + 1000);
  const res = await fetch('https://api.dataforseo.com/v3/keywords_data/google_ads/search_volume/live', {
    method: 'POST',
    headers: { authorization: auth, 'content-type': 'application/json' },
    body: JSON.stringify([{ keywords: batch, location_code: 2840, language_code: 'en' }]),
  });
  const data = await res.json();
  cost += data.cost ?? 0;
  const task = data.tasks?.[0];
  if (!task || task.status_code !== 20000) throw new Error(`DataForSEO: ${task?.status_message ?? res.status}`);
  for (const r of task.result ?? []) volumes.set(r.keyword, { volume: r.search_volume ?? 0, cpc: r.cpc ?? '', competition: r.competition ?? '' });
  console.log(`batch ${i / 1000 + 1}: ${task.result?.length ?? 0} results`);
}

const esc = (v) => (/[,"]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const out = rows
  .map((r) => ({ ...r, ...(volumes.get(r.keyword) ?? { volume: 0, cpc: '', competition: '' }) }))
  .sort((a, b) => b.volume - a.volume);
writeFileSync(file, ['group,keyword,url,template,us_monthly_searches,cpc_usd,competition', ...out.map((r) => [r.group, r.keyword, r.url, r.template, r.volume, r.cpc, r.competition].map(esc).join(','))].join('\n') + '\n');
console.log(`done, cost $${cost.toFixed(4)}`);
