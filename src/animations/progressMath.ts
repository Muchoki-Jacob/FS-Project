// Small maths helpers that timelines use to turn a 0-to-1 progress value into positions and switches.
import type { Vec3 } from "@/types/scene";

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/** Progress within a sub-range: 0 at `start`, 1 at `end`, clamped outside it. */
export function rangeProgress(progress: number, start: number, end: number): number {
  return clamp01((progress - start) / (end - start));
}

/** Snaps progress to a few fixed steps (used for cuts instead of continuous motion). */
export function quantize(progress: number, steps: number): number {
  const lastStep = steps - 1;
  return Math.round(clamp01(progress) * lastStep) / lastStep;
}

export function lerp(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

/**
 * Moves `current` toward `target` by a share that depends on time passed, so smoothing feels the same
 * at any frame rate. Higher `rate` catches up faster.
 */
export function damp(current: number, target: number, rate: number, deltaSeconds: number): number {
  return lerp(current, target, 1 - Math.exp(-rate * deltaSeconds));
}

export function lerpVec3(from: Vec3, to: Vec3, amount: number): Vec3 {
  return [lerp(from[0], to[0], amount), lerp(from[1], to[1], amount), lerp(from[2], to[2], amount)];
}

/** A value given at a few points ([at, value], in order), blended smoothly between them and held beyond the ends. */
export function keyedValue(keys: readonly (readonly [number, number])[], at: number): number {
  if (keys.length === 0) return 0;
  if (at <= keys[0][0]) return keys[0][1];
  const next = keys.findIndex(([when]) => when > at);
  if (next === -1) return keys[keys.length - 1][1];
  const [[fromAt, from], [toAt, to]] = [keys[next - 1], keys[next]];
  const t = clamp01((at - fromAt) / (toAt - fromAt));
  return lerp(from, to, t * t * (3 - 2 * t));
}
