// Every timing of the landing gate, in seconds: Karibu ndani (camera push and doors), brand text, Walk In.

/**
 * After "Karibu ndani": one continuous camera move. It eases toward the gate as the doors swing open inwards and
 * settles a few steps back from it, the open gate framed by its wall (see GATE_END_SCALE).
 */
export const openingTimings = {
  /** The headline and plaque fade as the move begins. */
  textFade: 0.4,
  /** The whole move, from rest to the stop in front of the open gate. */
  push: 3.3,
  /** The doors start to swing almost at once, and are fully open well before the camera stops. */
  doorsStart: 0.1,
  doors: 1.6,
} as const;

/**
 * Where the camera stops after the doors open: THE place to change how close it ends up (the end scale is worked
 * out from these for each screen). All are shares of the screen.
 * - openingHeight: how much of the screen's height the round opening fills (desktop).
 * - minWall: the least wall and ring left showing beside the opening on every side.
 * - minWallNarrow: the least wall left beyond the whole stone ring, which is never cropped; on a narrow phone the
 *   camera pulls back as far as this needs.
 */
export const GATE_END_SCALE = { openingHeight: 0.72, minWall: 0.12, minWallNarrow: 0.04 } as const;

/**
 * Depth: the garden is further away than the wall, so it grows more slowly as the camera moves in (parallax).
 * The garden's scale is the camera's scale to the power (1 - gardenDepth).
 */
export const gardenDepth = 0.08;

/**
 * The doors are never fully shut: at rest each stands this far open (degrees), a narrow gap between them showing
 * the garden's light and a glimpse of what is inside. "Karibu ndani" swings them on from here.
 */
export const doorsAjarDegrees = 20;

/** How far the doors swing (degrees): open wide, but short of 90 so each is still seen beside the opening. */
export const doorsOpenDegrees = 80;

/** How dark a door gets as it turns away (share of the shade colour laid over it). */
export const doorShadeMax = 0.6;

/** Once inside: the brand text, then the Walk In button. */
export const insideTimings = {
  brandFade: 0.8,
  /** The button follows the brand text, so the visitor reads first. */
  walkInDelay: 0.5,
} as const;

/** Reduced motion: each step is a short fade instead of movement. */
export const reducedMotionFade = 0.4;

/** The gate fades in once its pictures are ready. */
export const gateAppearFade = 0.6;

/**
 * GSAP slows timelines down when frames drop, so on a struggling device a step could drag on. Each step is
 * forced to its end this long after it should have finished.
 */
export const overrunGrace = 0.2;
