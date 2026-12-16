// A smooth curve through a few keyed values that never overshoots them (monotone cubic, Fritsch-Carlson), so a camera
// that only moves forward between keys never drifts back, and it keeps its speed through each key (no stop and start).

export type CurveKey = readonly [at: number, value: number];

const HERMITE_LIMIT = 3;

/** Slopes at each key that keep the curve between neighbouring keys' values. */
function slopesOf(keys: readonly CurveKey[]): number[] {
  const secants = keys.slice(1).map(([at, value], index) => (value - keys[index][1]) / (at - keys[index][0]));
  const slopes = keys.map((_, index) => {
    if (index === 0) return secants[0];
    if (index === keys.length - 1) return secants[secants.length - 1];
    const [before, after] = [secants[index - 1], secants[index]];
    return before * after <= 0 ? 0 : (before + after) / 2;
  });
  secants.forEach((secant, index) => {
    if (secant === 0) {
      slopes[index] = 0;
      slopes[index + 1] = 0;
      return;
    }
    const a = slopes[index] / secant;
    const b = slopes[index + 1] / secant;
    const size = Math.hypot(a, b);
    if (size > HERMITE_LIMIT) {
      slopes[index] = (HERMITE_LIMIT * a * secant) / size;
      slopes[index + 1] = (HERMITE_LIMIT * b * secant) / size;
    }
  });
  return slopes;
}

/** The curve's value at `at`; keys must be in order of `at`. Held flat beyond the first and last key. */
export function monotoneCurve(keys: readonly CurveKey[], at: number): number {
  if (at <= keys[0][0]) return keys[0][1];
  const last = keys.length - 1;
  if (at >= keys[last][0]) return keys[last][1];
  const slopes = slopesOf(keys);
  const index = keys.findIndex(([when], i) => i < last && at < keys[i + 1][0] && at >= when);
  const [[fromAt, from], [toAt, to]] = [keys[index], keys[index + 1]];
  const span = toAt - fromAt;
  const t = (at - fromAt) / span;
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    (2 * t3 - 3 * t2 + 1) * from +
    (t3 - 2 * t2 + t) * span * slopes[index] +
    (-2 * t3 + 3 * t2) * to +
    (t3 - t2) * span * slopes[index + 1]
  );
}
