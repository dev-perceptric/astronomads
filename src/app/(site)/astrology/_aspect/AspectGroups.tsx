import { Glyph, type SignKey } from '@/components/Glyph';
import { ELEMENT_COLORS, SIGNS } from '@/lib/astro/constants';
import type { AspMeta, HouseGroup, SignGroup } from '@/lib/aspects/meta';
import v from '../_placement/scenes.module.css';
import a from './aspect.module.css';

/*
 * The aspect read through the signs it links: one card per element, mode, axis, sign or house, each with a small
 * dial that lights up its signs (or houses) and draws the aspect's shape between them: a triangle for a trine,
 * a hexagon for a sextile, a cross for a square, a line across for an opposition, two dots for a conjunction.
 */
const C = 60;
const r1 = (n: number) => Math.round(n * 10) / 10;
const at = (deg: number, r: number): [number, number] => [r1(C - r * Math.cos((deg * Math.PI) / 180)), r1(C + r * Math.sin((deg * Math.PI) / 180))];
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

function sector(i: number, rIn: number, rOut: number) {
  const [ax, ay] = at(i * 30, rIn);
  const [bx, by] = at(i * 30, rOut);
  const [cx, cy] = at(i * 30 + 30, rOut);
  const [dx, dy] = at(i * 30 + 30, rIn);
  return `M${ax} ${ay} L${bx} ${by} A${rOut} ${rOut} 0 0 0 ${cx} ${cy} L${dx} ${dy} A${rIn} ${rIn} 0 0 1 ${ax} ${ay} Z`;
}

function MiniDial({ lit, m, houses = false }: { lit: number[]; m: AspMeta; houses?: boolean }) {
  const pts = lit.map((i) => at(i * 30 + 15, 33));
  const shape =
    m.key === 'conjunction' ? null : m.key === 'opposition' ? `M${pts[0][0]} ${pts[0][1]} L${pts[1][0]} ${pts[1][1]}` : `M${pts.map(([x, y]) => `${x} ${y}`).join(' L')} Z`;
  return (
    <svg viewBox="0 0 120 120" className={a.mini} aria-hidden="true">
      <circle cx={C} cy={C} r={56} className={a.miniRing} />
      <circle cx={C} cy={C} r={40} className={a.miniRing} />
      {Array.from({ length: 12 }, (_, i) => {
        const on = lit.includes(i);
        const fill = houses ? m.color : ELEMENT_COLORS[SIGNS[i].element];
        const [gx, gy] = at(i * 30 + 15, 48);
        return (
          <g key={i}>
            <path d={sector(i, 40, 56)} className={on ? a.miniOn : a.miniOff} style={on ? { fill: `color-mix(in oklch, ${fill}, transparent 72%)`, stroke: fill } : undefined} />
            {houses ? (
              <text x={gx} y={gy + 3} textAnchor="middle" className={on ? a.miniNumOn : a.miniNum}>
                {ROMAN[i]}
              </text>
            ) : (
              on && (
                <foreignObject x={gx - 7.5} y={gy - 7.5} width="15" height="15">
                  <Glyph name={SIGNS[i].key as SignKey} size={15} color={fill} weight={2.2} />
                </foreignObject>
              )
            )}
          </g>
        );
      })}
      {shape && <path d={shape} className={a.miniShape} style={{ stroke: m.color, strokeDasharray: m.key === 'sextile' ? '3 3' : undefined }} />}
      {m.key === 'conjunction' && (
        <>
          <circle cx={at(lit[0] * 30 + 11, 30)[0]} cy={at(lit[0] * 30 + 11, 30)[1]} r={3.6} style={{ fill: m.color }} />
          <circle cx={at(lit[0] * 30 + 19, 30)[0]} cy={at(lit[0] * 30 + 19, 30)[1]} r={3.6} style={{ fill: m.color }} />
        </>
      )}
      {pts.map(([x, y], i) => m.key !== 'conjunction' && <circle key={i} cx={x} cy={y} r={2.6} style={{ fill: m.color }} />)}
    </svg>
  );
}

export function SignGroups({ m, groups, texts }: { m: AspMeta; groups: SignGroup[]; texts: string[] }) {
  return (
    <div className={a.groups}>
      {groups.map((g, i) => (
        <article key={g.key} className={`${a.group} ${v.reveal}`} data-reveal style={{ transitionDelay: `${(i % 3) * 0.06}s` }}>
          <MiniDial lit={g.signs} m={m} />
          <div>
            <h3 className={a.groupTitle}>{g.title}</h3>
            <p className={a.groupText}>{texts[i]}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function HouseGroups({ m, groups, texts }: { m: AspMeta; groups: HouseGroup[]; texts: string[] }) {
  return (
    <div className={a.groups}>
      {groups.map((g, i) => (
        <article key={g.key} className={`${a.group} ${v.reveal}`} data-reveal style={{ transitionDelay: `${(i % 3) * 0.06}s` }}>
          <MiniDial lit={g.houses.map((h) => h - 1)} m={m} houses />
          <div>
            <h3 className={a.groupTitle}>{g.title}</h3>
            <p className={a.groupText}>{texts[i]}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/** The plain words that open each section; the paragraphs under it are the page's own copy. */
export const GROUP_LEAD: Record<string, string> = {
  conjunction: 'A conjunction sits in one sign, so that sign sets its tone and its pace.',
  trine: 'Trines link signs of the same element, so this trine takes on the color of fire, earth, air or water.',
  sextile: 'Sextiles link elements that feed each other: fire with air, and earth with water.',
  square: 'Squares link signs of the same modality. Cardinal signs start things, fixed signs hold on, and mutable signs adapt.',
  opposition: 'Oppositions link the two ends of an axis: two signs that face each other across the zodiac and pull in opposite directions.',
  'conjunction-house': 'The house shows where in life the two points do their work together.',
  'opposition-house': 'The house axis shows which two areas of life pull against each other.',
};
