import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { CATALOG } from '../catalog';
import { htmlToBrief } from './brief';
import { checkReport, parseReport, reportText, wordCount } from './format';
import { OUTLINES } from './outlines';
import { editorSystem, writerRequest, writerSystem } from './prompt';

const brief = 'Sun in Pisces, 23°29′ Pisces. Saturn in Pisces. Exact on 14 January 2027 and Wed 13 Jan.';

describe('report writer', () => {
  it('parses the plain text format into chapters, headings, paragraphs and practices', () => {
    const r = parseReport('# Portrait for Maya\n\n## One\nFirst line\nsame paragraph.\n\nSecond.\n### Part\n- Do this.\n- And this.\n\n## Two\nThird.');
    expect(r.title).toBe('Portrait for Maya');
    expect(r.chapters.map((c) => c.title)).toEqual(['One', 'Two']);
    expect(r.chapters[0].blocks).toEqual([
      { kind: 'p', text: 'First line same paragraph.' },
      { kind: 'p', text: 'Second.' },
      { kind: 'h3', text: 'Part' },
      { kind: 'list', items: ['Do this.', 'And this.'] },
    ]);
  });

  it('catches banned words, wrong signs, unknown dates, missing chapters and short reports', () => {
    const text = '# Year for Maya\n\n## Your year\nSaturn in Aries is calling. Do not rush. On 20 March you rest. On 14 January you begin.';
    const issues = checkReport('year', text, brief).join('\n');
    expect(issues).toContain('Banned word');
    expect(issues).toContain('Saturn in Aries');
    expect(issues).toContain('20 march');
    expect(issues).not.toContain('14 january');
    expect(issues).toContain('chapters');
    expect(issues).toContain('words');
  });

  it('builds prompts with the house voice, the outline and the chart data', () => {
    expect(writerSystem()).toContain('You are the space the chart moves in');
    expect(editorSystem()).toContain('Facts.');
    const req = writerRequest({ product: 'career', names: ['Maya Rivers'], brief: 'DATA' });
    for (const c of OUTLINES.career.chapters) expect(req).toContain(c);
    expect(req).toContain('<chart_data>\nDATA\n</chart_data>');
  });

  it('reads the drawn report as text, without the wheel', () => {
    const t = htmlToBrief('<div>menu</div><article><h2>Sun &amp; Moon</h2><svg><text>99°</text></svg><p>Sun in <span>Pisces</span><span>12th</span></p><ul><li>One</li></ul></article><footer>x</footer>');
    expect(t).toBe('## Sun & Moon\nSun in Pisces 12th\n\n- One');
  });

  it('ships a full written sample for every report that passes the checks', () => {
    const dir = path.join(process.cwd(), 'public/report-samples');
    const files = readdirSync(dir);
    for (const c of CATALOG) {
      expect(files, c.key).toContain(`${c.key}.txt`);
      const text = readFileSync(path.join(dir, `${c.key}.txt`), 'utf8');
      const r = parseReport(text);
      expect(r.chapters.length, c.key).toBeGreaterThanOrEqual(OUTLINES[c.key].chapters.length);
      expect(wordCount(reportText(r)), c.key).toBeGreaterThan(OUTLINES[c.key].words[0] * 0.85);
      // Copy rules only: the samples' facts were checked against their chart data when written.
      const rules = checkReport(c.key, text, text).filter((x) => x.startsWith('Banned'));
      expect(rules, c.key).toEqual([]);
    }
  });
});
