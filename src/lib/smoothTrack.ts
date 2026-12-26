// A value along keyed points [time, value] on a smooth curve through every key (Catmull-Rom: no stop at each key, as a
// straight line between keys or easing at both ends would give), held at its first and last keys. Pure.

type Key = readonly [time: number, value: number];


// The curve's slope at key `index`: from its neighbours (flat at the ends).
function slope(keys: readonly Key[], index: number): number {
  const before = keys[Math.max(index - 1, 0)];
  const after = keys[Math.min(index + 1, keys.length - 1)];
  if (!before || !after || after[0] === before[0]) return 0;
  return (after[1] - before[1]) / (after[0] - before[0]);
}

export function smoothTrackAt(keys: readonly Key[], time: number): number {
  const first = keys[0];
  const last = keys[keys.length - 1];
  if (!first || !last) return 0;
  if (time <= first[0]) return first[1];
  if (time >= last[0]) return last[1];
  const index = keys.findIndex((key) => key[0] > time) - 1;
  const [t0, v0] = keys[index];
  const [t1, v1] = keys[index + 1];
  const span = t1 - t0;
  const at = (time - t0) / span;
  // Cubic Hermite between the two keys, with Catmull-Rom slopes (scaled to this span).
  const m0 = (index === 0 ? 0 : slope(keys, index)) * span;
  const m1 = (index + 1 === keys.length - 1 ? 0 : slope(keys, index + 1)) * span;
  const at2 = at * at;
  const at3 = at2 * at;
  return (2 * at3 - 3 * at2 + 1) * v0 + (at3 - 2 * at2 + at) * m0 + (-2 * at3 + 3 * at2) * v1 + (at3 - at2) * m1;
}
