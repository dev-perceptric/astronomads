/** A row of moon phases between two leafed lines: the break between two night sections. */
export default function MoonDivider() {
  const phase = (k: number) => {
    // k from -3 (thin waxing crescent) through 0 (full) to 3 (thin waning crescent)
    const r = k === 0 ? 15 : 10.5 - Math.abs(k) * 0.8;
    if (k === 0) return <circle r={r} />;
    const w = Math.round(r * [0, 0.45, 0.05, 0.6][Math.abs(k)] * 10) / 10;
    const lit = k < 0 ? 1 : 0;
    const bulge = Math.abs(k) === 1 ? lit : 1 - lit;
    return <path d={`M0 ${-r}A${r} ${r} 0 0 ${lit} 0 ${r}A${w} ${r} 0 0 ${bulge} 0 ${-r}Z`} />;
  };
  return (
    <div className="nm-divider" aria-hidden="true">
      <span className="nm-divider-line" />
      <svg viewBox="-170 -30 340 60" width="340" height="60">
        {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
          <g key={k} transform={`translate(${k * 45} 0)`}>
            <g className="nm-divider-moon" style={{ ['--i' as string]: k + 3 }}>
              {phase(k)}
              {k === 0 && <circle r="21" fill="none" stroke="currentColor" strokeDasharray="0.1 5.500" strokeWidth="1.800" strokeLinecap="round" />}
            </g>
          </g>
        ))}
      </svg>
      <span className="nm-divider-line" />
    </div>
  );
}
