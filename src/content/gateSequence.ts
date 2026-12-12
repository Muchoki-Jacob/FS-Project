// Every timing of the gate sequence, in seconds: Come In (doors open as the visitor walks through), brand
// text, Walk In. Change these to tune the pace.

/** After "Come In": one slow walk from the gate to standing inside the picnic ground. */
export const openingTimings = {
  /** The headline and plaque fade, and the wind dies down. */
  textFade: 0.4,
  /** The doors begin to part as the text fades, and are fully open long before the visitor reaches them. */
  doorsStart: 0.3,
  doors: 3.5,
  /** The walk itself, from the click until standing in the grounds. It starts at the click. */
  walk: 7.0,
} as const;

/** Once inside: the brand text, then the Walk In button. */
export const insideTimings = {
  brandFade: 0.8,
  /** The button follows the brand text, so the visitor reads first. */
  walkInDelay: 0.5,
} as const;

/** After "Walk In": the same slow walk on toward the big screen, then over to the Arrival chapter. */
export const walkInTimings = {
  walk: 4.5,
  /** The Arrival chapter fades in over the last steps of the walk. */
  handoverStart: 3.9,
  handover: 0.6,
} as const;

/** How each walk moves: gently up to pace, a steady pace, then gently to a stop. */
export const walkFeel = {
  /** Share of a walk spent speeding up (and the same share slowing down at the end). */
  easeShare: 0.25,
  /** A slight vertical float while walking, in gate-picture pixels (a few screen pixels), and its rhythm. */
  swayHeight: 3,
  swaySeconds: 1.4,
} as const;

/** Reduced motion: each step is a short crossfade instead of movement. */
export const reducedMotionCrossfade = 0.4;

/**
 * GSAP slows timelines down when frames drop, so on a struggling device a step could drag on. Each step is
 * forced to its end this long after it should have finished.
 */
export const overrunGrace = 0.2;
