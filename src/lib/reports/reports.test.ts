import { readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { CATALOG, salePrice } from './catalog';
import { PRODUCTS } from './products';

const breaksRules = (t: string) => /[—–]|\bquietly\b|\bstrain(s|ed|ing)?\b|\bnot\b|n't\b|\bcannot\b|\bat (its|their) best\b/i.test(t);
const strings = (v: unknown): string[] => (typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);

describe('report store', () => {
  it('lists every report once, and only sells the ones checkout knows', () => {
    expect(new Set(CATALOG.map((c) => c.key)).size).toBe(CATALOG.length);
    for (const c of CATALOG) {
      if (c.live) expect(PRODUCTS[c.key as keyof typeof PRODUCTS], c.key).toBeDefined();
      for (const t of [c.name, c.tagline, ...c.includes]) expect(breaksRules(t), `${c.key}: ${t}`).toBe(false);
      expect(salePrice(c)).toBeLessThanOrEqual(c.amount);
    }
  });

  it('writes the report readings by the copy rules', async () => {
    const dir = path.join(__dirname, 'copy');
    let files: string[] = [];
    try {
      files = readdirSync(dir).filter((f) => f.endsWith('.ts'));
    } catch {
      return;
    }
    for (const f of files) {
      const mod = (await import(`./copy/${f.replace(/\.ts$/, '')}`)) as Record<string, unknown>;
      for (const t of strings(mod)) expect(breaksRules(t), `${f}: ${t}`).toBe(false);
    }
  });
});
