import type { ReportKey } from '../catalog';
import { OUTLINES } from './outlines';

/** A written report, parsed from the writer's plain text. */
export type Block = { kind: 'p'; text: string } | { kind: 'h3'; text: string } | { kind: 'list'; items: string[] };
export type WrittenReport = { title: string; chapters: { title: string; blocks: Block[] }[] };

export function parseReport(text: string): WrittenReport {
  const report: WrittenReport = { title: '', chapters: [] };
  let chapter: WrittenReport['chapters'][number] | null = null;
  const ensure = () => {
    if (!chapter) {
      chapter = { title: '', blocks: [] };
      report.chapters.push(chapter);
    }
    return chapter;
  };
  let para: string[] = [];
  const flush = () => {
    if (para.length) ensure().blocks.push({ kind: 'p', text: para.join(' ') });
    para = [];
  };
  for (const raw of text.replace(/\r/g, '').split('\n')) {
    const line = raw.trim();
    if (!line) {
      flush();
      continue;
    }
    if (line.startsWith('# ') && !report.title) {
      flush();
      report.title = line.slice(2).trim();
    } else if (line.startsWith('## ')) {
      flush();
      chapter = { title: line.slice(3).trim(), blocks: [] };
      report.chapters.push(chapter);
    } else if (line.startsWith('### ')) {
      flush();
      ensure().blocks.push({ kind: 'h3', text: line.slice(4).trim() });
    } else if (/^[-*] /.test(line)) {
      flush();
      const c = ensure();
      const last = c.blocks[c.blocks.length - 1];
      const item = line.slice(2).trim();
      if (last?.kind === 'list') last.items.push(item);
      else c.blocks.push({ kind: 'list', items: [item] });
    } else para.push(line.replace(/^#+\s*/, ''));
  }
  flush();
  return report;
}

export const reportText = (r: WrittenReport) => [r.title, ...r.chapters.flatMap((c) => [c.title, ...c.blocks.flatMap((b) => (b.kind === 'list' ? b.items : [b.text]))])].join('\n');
export const wordCount = (t: string) => t.split(/\s+/).filter(Boolean).length;

const BANNED = /[—–]|\bquietly\b|\bstrain(s|ed|ing)?\b|\bnot\b|n['’]t\b|\bcannot\b|\bat (its|their) best\b/i;
const POINTS = 'Sun|Moon|Mercury|Venus|Mars|Jupiter|Saturn|Uranus|Neptune|Pluto|Chiron|North Node|South Node|Ascendant|Midheaven';
const SIGNS = 'Aries|Taurus|Gemini|Cancer|Leo|Virgo|Libra|Scorpio|Sagittarius|Capricorn|Aquarius|Pisces';
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

const pairs = (t: string) => {
  const out = new Map<string, Set<string>>();
  for (const m of t.matchAll(new RegExp(`\\b(${POINTS}) in (${SIGNS})\\b`, 'g'))) {
    if (!out.has(m[1])) out.set(m[1], new Set());
    out.get(m[1])!.add(m[2]);
  }
  return out;
};

/** Day and month pairs written in a text, such as "14 January" or "Wed 13 Jan". */
const dates = (t: string) => {
  const out = new Set<string>();
  for (const m of t.matchAll(/\b(\d{1,2})(?:st|nd|rd|th)? (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\b/gi)) out.add(`${Number(m[1])}-${MONTHS.findIndex((x) => x.startsWith(m[2].toLowerCase().slice(0, 3)))}`);
  for (const m of t.matchAll(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]* (\d{1,2})(?:st|nd|rd|th)?\b/gi)) out.add(`${Number(m[2])}-${MONTHS.findIndex((x) => x.startsWith(m[1].toLowerCase().slice(0, 3)))}`);
  return out;
};

/**
 * The automatic checks on a finished report: the copy rules, every chapter present, the length, and that
 * each "planet in sign" and each date it names appears in the chart data. Returns the problems found.
 */
export function checkReport(product: ReportKey, text: string, brief: string): string[] {
  const issues: string[] = [];
  const r = parseReport(text);
  const body = reportText(r);
  const outline = OUTLINES[product];
  if (!r.title) issues.push('The report has no title line starting with "# ".');
  if (r.chapters.filter((c) => c.title).length < outline.chapters.length) issues.push(`The report has ${r.chapters.length} chapters; the outline asks for ${outline.chapters.length}. Add the missing chapters: ${outline.chapters.join('; ')}.`);
  const words = wordCount(body);
  if (words < outline.words[0] * 0.85) issues.push(`The report runs ${words} words; it needs at least ${outline.words[0]}. Deepen the thinnest chapters.`);
  for (const line of body.split('\n'))
    for (const s of line.split(/(?<=[.!?])\s+/))
      if (BANNED.test(s)) {
        issues.push(`Banned word or mark in: "${s.slice(0, 220)}"`);
        if (issues.length > 60) return issues;
      }
  // A pair is known when the data says "Mars in Leo", or names the planet and the sign on one line (tables).
  const known = pairs(brief);
  for (const line of brief.split('\n')) {
    const pts = line.match(new RegExp(`\\b(${POINTS})\\b`, 'g'));
    const sgs = line.match(new RegExp(`\\b(${SIGNS})\\b`, 'g'));
    if (pts && sgs) for (const p of pts) for (const s of sgs) (known.get(p) ?? known.set(p, new Set()).get(p)!).add(s);
  }
  for (const [point, signs] of pairs(body)) {
    const ok = known.get(point);
    if (ok) for (const s of signs) if (!ok.has(s)) issues.push(`The report says "${point} in ${s}", but the chart data has ${point} in ${[...ok].join(' or ')}.`);
  }
  const knownDates = dates(brief);
  for (const d of dates(body))
    if (!knownDates.has(d)) {
      const [day, m] = d.split('-').map(Number);
      issues.push(`The report names the date ${day} ${MONTHS[m]}, which the chart data never gives. Use only dates from the data.`);
    }
  return issues;
}
