const PARTS: [number, string][] = [[50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];

/** 1 to 89 as a Roman numeral, for section and step numbers. */
export function roman(n: number): string {
  let out = '';
  for (const [v, s] of PARTS)
    while (n >= v) {
      out += s;
      n -= v;
    }
  return out;
}
