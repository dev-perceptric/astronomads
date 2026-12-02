import type { Metadata } from 'next';
import Link from 'next/link';
import { Glyph } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { ASPECT_COPY } from '@/lib/aspects/copy';
import { ASPS, aspPoint, aspectSlug, aspectTitle, pairs, type AspKind } from '@/lib/aspects/meta';
import Hero from '../../_market/Hero';
import s from '../../tools/hub.module.css';
import a from '../_aspect/aspect.module.css';

const title = 'Astrology Aspects: Natal and Synastry Meanings';
const description = 'What every aspect means between every pair of planets and points, in one birth chart and between two people: conjunct, sextile, square, trine, opposite, quintile and bi-quintile.';

export const metadata: Metadata = { title: { absolute: `${title} · Astronomads` }, description, alternates: { canonical: '/astrology/aspects' }, openGraph: { title, description, url: '/astrology/aspects' } };

function Grid({ kind }: { kind: AspKind }) {
  return (
    <div className={a.gridWrap}>
      <table className={a.grid}>
        <thead>
          <tr>
            <th scope="col">Pair</th>
            {ASPS.map((x) => (
              <th key={x.key} scope="col">
                {x.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pairs(kind).map(([p, q]) => (
            <tr key={`${p}-${q}`}>
              <th scope="row">
                <span className={a.pairName}>
                  <Glyph3D name={p} size={18} color={aspPoint(p).color} /> {aspPoint(p).name} and <Glyph3D name={q} size={18} color={aspPoint(q).color} /> {aspPoint(q).name}
                </span>
              </th>
              {ASPS.map((x) => {
                const slug = aspectSlug(kind, p, x.key, q);
                const glyph = <Glyph name={x.glyph} size={18} color={x.color} weight={1.8} />;
                return (
                  <td key={x.key}>
                    {ASPECT_COPY[slug] ? (
                      <Link href={`/astrology/${slug}`} aria-label={aspectTitle(kind, p, x.key, q)} title={aspectTitle(kind, p, x.key, q)}>
                        {glyph}
                      </Link>
                    ) : (
                      <span className={a.cell} title={`${aspectTitle(kind, p, x.key, q)}: soon`}>
                        {glyph}
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AspectsHub() {
  return (
    <>
      <Hero label="Astrology" title="Aspects" lead="How two planets talk to each other: in your own birth chart, and between your chart and someone else's." />
      <section id="natal" className={`nm-section nm-marble ${s.group}`}>
        <p className="nm-label">01 · Natal</p>
        <h2 className="nm-title">Aspects in one birth chart</h2>
        <Grid kind="natal" />
      </section>
      <section id="synastry" className={`nm-section nm-void ${s.group}`}>
        <p className="nm-label">02 · Synastry</p>
        <h2 className="nm-title">Aspects between two charts</h2>
        <Grid kind="synastry" />
      </section>
    </>
  );
}
