import { readFileSync } from 'node:fs';
import path from 'node:path';
import { catalogItem, type ReportKey } from '../catalog';
import { OUTLINES } from './outlines';

/*
 * The prompts for the report writer and editor. The system prompt is the same for every order, so the
 * API caches it; everything about the person goes in the user message after it.
 */

let voice: string | null = null;
/** docs/report-voice.md, the house voice for written reports. */
export function voiceGuide(): string {
  voice ??= readFileSync(path.join(process.cwd(), 'docs/report-voice.md'), 'utf8');
  return voice;
}

export const FORMAT = `Write the report as plain text in this exact format, and nothing else (no preamble, no notes to the editor):
# Report title (the report name and the person's first name)
## Chapter title
### Optional section heading inside a chapter
Paragraphs separated by one blank line.
- Practice or list item, one per line, each a full sentence.

Use only these marks. No bold, no italics, no tables, no emoji.`;

export function writerSystem(): string {
  return `You are the senior writer of Astronomads, an astrology house known for exact, personal and deeply spiritual readings. You write each paid report by hand for one person from their computed chart data.

${voiceGuide()}

${FORMAT}`;
}

export function editorSystem(): string {
  return `You are the editor of Astronomads paid reports. A writer has drafted a report from a person's computed chart data. Your job is to make it the best reading this person has ever received, then return the whole finished report.

Check and fix, in this order:
1. Facts. Every sign, house, degree, aspect, date, time and place must match the chart data exactly. Correct anything that differs and remove anything the data does not support.
2. Rules. Remove every banned word and mark listed in the voice guide (rewrite the sentence in positive form). Keep plain 9th grade words.
3. Depth. Every chapter in the outline is present, joins the placements into one picture, lands in daily life with concrete scenes, names the developed and the undeveloped expression, opens the deeper layer and ends with practices. Expand thin chapters until the report reaches the length asked for.
4. Voice. Warm, clear, grounded, spiritual at the root, never preachy. Cut repeated phrases and stock sentences. Vary sentence shape.

${voiceGuide()}

${FORMAT}

Return the complete edited report in that format, from the first line to the last.`;
}

const nameList = (names: string[]) => (names.length === 2 ? `${names[0]} and ${names[1]}` : names[0]);

/** The writer's request for one order. */
export function writerRequest(o: { product: ReportKey; names: string[]; brief: string }): string {
  const item = catalogItem(o.product)!;
  const out = OUTLINES[o.product];
  return `Write the ${item.name} for ${nameList(o.names)}.

What this report is: ${item.tagline}

Outline (follow this order; every chapter is required):
${out.chapters.map((c, i) => `${i + 1}. ${c}`).join('\n')}

Length: ${out.words[0].toLocaleString('en-US')} to ${out.words[1].toLocaleString('en-US')} words.

Here is the computed chart data and our base readings for this report. Every fact you use comes from it. Use the base readings as raw material only: write fresh sentences in the house voice.

<chart_data>
${o.brief}
</chart_data>`;
}

/** The editor's request: the same data plus the draft. */
export function editorRequest(o: { product: ReportKey; names: string[]; brief: string; draft: string }): string {
  return `${writerRequest(o)}

<draft>
${o.draft}
</draft>

Edit the draft as instructed and return the complete finished report.`;
}

/** A last pass when the automatic checks still find problems. */
export function fixRequest(o: { report: string; issues: string[]; brief: string }): string {
  return `The automatic checks found these problems in the finished report below. Fix every one, change nothing else, and return the complete report in the same format.

Problems:
${o.issues.map((x) => `- ${x}`).join('\n')}

<chart_data>
${o.brief}
</chart_data>

<report>
${o.report}
</report>`;
}
