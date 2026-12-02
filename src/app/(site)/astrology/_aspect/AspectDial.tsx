import { Glyph, type SignKey } from '@/components/Glyph';
import { Glyph3D } from '@/components/Glyph3D';
import { ELEMENT_COLORS, SIGNS } from '@/lib/astro/constants';
import { aspMeta, aspPoint, type AspKind, type AspName, type AspPoint } from '@/lib/aspects/meta';
import a from './aspect.module.css';

/*
 * The aspect drawn on a zodiac dial: the first point sits still, the second glides round to the aspect's angle,
 * then the aspect line draws between them in the aspect's color, with the orb as a soft band. Synastry puts the
 * two people on two rings (you inside, them outside). Never pages shade the only zone the second point can reach.
 * Plain SVG and CSS; motion stops under prefers-reduced-motion.
 */
const C = 180;
const r1 = (n: number) => Math.round(n * 10) / 10;
// Chart style: 0° at the left, angles run counterclockwise.
const at = (deg: number, r: number): [number, number] => [r1(C - r * Math.cos((deg * Math.PI) / 180)), r1(C + r * Math.sin((deg * Math.PI) / 180))];
const arcPath = (r: number, from: number, to: number) => {
  const [x1, y1] = at(from, r);
  const [x2, y2] = at(to, r);
  return `M${x1} ${y1} A${r} ${r} 0 ${Math.abs(to - from) > 180 ? 1 : 0} 0 ${x2} ${y2}`;
};
const band = (r: number, w: number, from: number, to: number) => {
  const [ax, ay] = at(from, r - w);
  const [bx, by] = at(from, r + w);
  const [cx, cy] = at(to, r + w);
  const [dx, dy] = at(to, r - w);
  const big = Math.abs(to - from) > 180 ? 1 : 0;
  return `M${ax} ${ay} L${bx} ${by} A${r + w} ${r + w} 0 ${big} 0 ${cx} ${cy} L${dx} ${dy} A${r - w} ${r - w} 0 ${big} 1 ${ax} ${ay} Z`;
};

export default function AspectDial({ kind, a: pa, b: pb, aspect, variant = 'hero', widest }: { kind: AspKind | 'never'; a: AspPoint; b: AspPoint; aspect: AspName; variant?: 'hero' | 'detail'; widest?: [number, number] }) {
  const m = aspMeta(aspect);
  const A = aspPoint(pa);
  const B = aspPoint(pb);
  const synastry = kind === 'synastry';
  const never = kind === 'never';
  // Where the second point sits on a never page: inside its reach (the middle of a range, like the Ascendant and Midheaven).
  const restAt = widest && widest[0] > 0 ? (widest[0] + widest[1]) / 2 : Math.min(widest?.[1] ?? 20, 40) * 0.6;
  const thA = 150;
  // A conjunction is drawn a few degrees apart so both symbols show.
  const shown = m.angle === 0 ? (synastry ? 13 : 7) : m.angle;
  const thB = thA + shown;
  const rA = synastry ? 80 : 100;
  const rB = synastry ? 108 : 100;
  const rest = at(thA + restAt, rB);
  // Bands (the orb, or the reachable zone) run just outside the planets, inside the sign ring.
  const rBand = 127;
  const [ax, ay] = at(thA, rA);
  const [bx, by] = at(thB, rB);
  const g = variant === 'hero' ? 40 : 34;
  const label = `${A.name} ${m.word} ${B.name}${synastry ? ' between two charts' : ''}: ${m.angle}°`;
  return (
    <figure className={`${a.dial} ${variant === 'hero' ? a.dialHero : a.dialDetail}`} style={{ ['--asp' as string]: m.color, ['--turn' as string]: `${shown}deg` }} role="img" aria-label={label}>
      <svg viewBox="0 0 360 360" aria-hidden="true">
        <circle cx={C} cy={C} r={166} className={a.frame} />
        <circle cx={C} cy={C} r={161} className={a.frame} />
        <circle cx={C} cy={C} r={134} className={a.frame} />
        {Array.from({ length: 72 }, (_, i) => {
          const [x1, y1] = at(i * 5, 161);
          const [x2, y2] = at(i * 5, i % 6 === 0 ? 150 : 156);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={a.tick} />;
        })}
        {SIGNS.map((s, i) => {
          const [x, y] = at(i * 30 + 15, 147.5);
          return (
            <foreignObject key={s.key} x={x - 8} y={y - 8} width="16" height="16" className={a.sign}>
              <Glyph name={s.key as SignKey} size={16} color={ELEMENT_COLORS[s.element]} weight={1.8} />
            </foreignObject>
          );
        })}
        {synastry && (
          <>
            <circle cx={C} cy={C} r={rA} className={a.ring} />
            <circle cx={C} cy={C} r={rB} className={a.ring} />
            <text x={C} y={C - rA + 14} textAnchor="middle" className={a.who}>
              You
            </text>
            <text x={C} y={C - rB + 14} textAnchor="middle" className={a.who}>
              Them
            </text>
          </>
        )}
        {never && widest && (
          <>
            {/* The only part of the circle the second point can reach */}
            {widest[0] === 0 ? (
              <path d={band(rBand, 4.5, thA - widest[1], thA + widest[1])} className={a.zone} />
            ) : (
              <>
                <path d={band(rBand, 4.5, thA + widest[0], thA + widest[1])} className={a.zone} />
                <path d={band(rBand, 4.5, thA - widest[1], thA - widest[0])} className={a.zone} />
              </>
            )}
            <text x={C - 46} y={C + 54} textAnchor="middle" className={a.zoneText}>
              <tspan x={C - 46}>{widest[0] === 0 ? `${B.name} stays within` : 'They stay between'}</tspan>
              <tspan x={C - 46} dy="15">
                {widest[0] === 0 ? `${Math.round(widest[1])}° of the ${A.name}` : `${widest[0]}° and ${widest[1]}° apart`}
              </tspan>
            </text>
          </>
        )}
        {!never && !synastry && <path d={band(rBand, 4.5, thB - m.orb, thB + m.orb)} className={a.orb} />}
        {variant === 'detail' && !never && (
          <>
            <path d={arcPath(54, thA, thB)} className={a.angleArc} />
            <text x={at(thA + shown / 2, 72)[0]} y={at(thA + shown / 2, 72)[1] + 4} textAnchor="middle" className={a.angleText}>
              {m.angle}°
            </text>
            <text x={at(thB + m.orb + 9, rBand)[0]} y={at(thB + m.orb + 9, rBand)[1] + 4} textAnchor="middle" className={a.orbText}>
              orb {m.orb}°
            </text>
          </>
        )}
        {/* The aspect line: drawn once the second point arrives */}
        {never ? (
          <>
            <line x1={ax} y1={ay} x2={bx} y2={by} pathLength={1} className={`${a.chord} ${a.chordNever}`} />
            <circle cx={bx} cy={by} r={g / 2 + 4} className={a.ghost} />
            <path d={`M${bx - 9} ${by - 9} L${bx + 9} ${by + 9} M${bx + 9} ${by - 9} L${bx - 9} ${by + 9}`} className={a.cross} />
          </>
        ) : (
          <line x1={ax} y1={ay} x2={bx} y2={by} pathLength={1} className={`${a.chord} ${aspect === 'sextile' ? a.chordDashed : ''}`} />
        )}
        <circle cx={C} cy={C} r={27} className={a.hub} />
        <foreignObject x={C - 17} y={C - 17} width="34" height="34">
          <Glyph name={m.glyph} size={34} color={m.color} weight={1.9} />
        </foreignObject>
        <g>
          <circle cx={ax} cy={ay} r={g / 2 + 5} className={a.disc} />
          <foreignObject x={ax - g / 2} y={ay - g / 2} width={g} height={g}>
            <Glyph3D name={pa} size={g} color={A.color} ground="dark" />
          </foreignObject>
        </g>
        {!never && (
          <g className={a.travel}>
            <circle cx={bx} cy={by} r={g / 2 + 5} className={a.disc} />
            <g className={a.upright} style={{ transformOrigin: `${bx}px ${by}px` }}>
              <foreignObject x={bx - g / 2} y={by - g / 2} width={g} height={g}>
                <Glyph3D name={pb} size={g} color={B.color} ground="dark" />
              </foreignObject>
            </g>
          </g>
        )}
        {never && (
          <g>
            <circle cx={rest[0]} cy={rest[1]} r={g / 2 + 5} className={a.disc} />
            <foreignObject x={rest[0] - g / 2} y={rest[1] - g / 2} width={g} height={g}>
              <Glyph3D name={pb} size={g} color={B.color} ground="dark" />
            </foreignObject>
          </g>
        )}
      </svg>
    </figure>
  );
}
