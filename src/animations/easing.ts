// Shared easing curves. Every timeline uses these; do not invent new curves per file.

/** GSAP ease names for timed (not scroll-driven) transitions. */
export const EASE = {
  /** Slow in, slow out: the gate's camera push and other ceremonial moments. */
  ceremonial: "power2.inOut",
  /** A long move at an even pace, only softened at its ends: never a rush through the middle. */
  even: "sine.inOut",
  /** Plain soft fades and crossfades. */
  fade: "sine.inOut",
  /** A to-and-fro that never stops sharply, like a branch in a breeze. */
  sway: "sine.inOut",
} as const;

// The glide's shape: how gently it sets off (power on the start) and how long it takes to settle (on the finish).
const GLIDE_START = 1.6;
const GLIDE_FINISH = 2.6;

/**
 * A camera glide: a slight ease in, then a long, smooth ease out, so the move settles rather than stops.
 * Input and output are 0 to 1 (usable as a GSAP ease).
 */
export function glide(t: number): number {
  return 1 - (1 - t ** GLIDE_START) ** GLIDE_FINISH;
}

/** Smooth start and finish for scroll-driven movement. Input and output are 0 to 1. */
export function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}
