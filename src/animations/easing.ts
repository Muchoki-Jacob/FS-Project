// Shared easing curves. Every timeline uses these; do not invent new curves per file.

/** GSAP ease names for timed (not scroll-driven) transitions. */
export const EASE = {
  /** Slow in, slow out: the gate doors and other ceremonial moments. */
  ceremonial: "power2.inOut",
  /** Plain soft fades and crossfades. */
  fade: "sine.inOut",
} as const;

/** Smooth start and finish for scroll-driven movement. Input and output are 0 to 1. */
export function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

// Distance covered while speeding up smoothly (smoothstep pace) from standing to full pace, x = 0 to 1.
const rampDistance = (x: number) => x * x * x - (x * x * x * x) / 2;

/**
 * A walk: speeds up gently over `easeShare` of the time, keeps a steady pace, then slows gently to a stop.
 * Input and output are 0 to 1 (usable as a GSAP ease).
 */
export function walkEase(easeShare: number): (t: number) => number {
  const fullPace = 1 / (1 - easeShare);
  const along = (t: number) =>
    t < easeShare ? fullPace * easeShare * rampDistance(t / easeShare) : fullPace * (easeShare / 2 + t - easeShare);
  return (t) => (t <= 0.5 ? along(t) : 1 - along(1 - t));
}

/** How fast a `walkEase` walk is going at time t (0 to 1), from 0 (standing) to 1 (full pace). */
export function walkPace(easeShare: number, t: number): number {
  return smoothstep(Math.min(1, Math.max(0, Math.min(t, 1 - t) / easeShare)));
}
