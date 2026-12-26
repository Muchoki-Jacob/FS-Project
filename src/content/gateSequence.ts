// Every timing of the landing gate, in seconds: Karibu ndani (camera push and doors), brand text, Walk In.

/**
 * After "Karibu ndani": one continuous camera move. It eases toward the gate as the doors swing open inwards and
 * settles a few steps back from it, the open gate framed by its wall (see GATE_END_SCALE).
 */
export const openingTimings = {
  /** The headline and button fade as the move begins. */
  textFade: 0.4,
  /** The whole move, from rest to the stop in front of the open gate. */
  push: 3.3,
  /** The doors start to swing almost at once, and are fully open well before the camera stops. */
  doorsStart: 0.1,
  doors: 1.6,
  /**
   * Over the last part of their swing the swinging doors fade away, leaving the open doors painted in the grounds
   * picture right beneath them, lifted to the closed gate's brightness (doorLift in gateScene.ts; on request,
   * 2026-12-18: "the same door, not a door pasted in"). The clip's first frame is lifted alike, so "Walk In" changes
   * nothing.
   */
  doorsSettle: 0.6,
} as const;

/**
 * Where the camera stops after the doors open: THE place to change how close it ends up (the end scale is worked
 * out from these for each screen). All are shares of the screen.
 * - openingHeight: how much of the screen's height the round opening fills (desktop).
 * - minWall: the least wall and ring left showing beside the opening on every side.
 * - minWallNarrow: the least wall left beyond the whole stone ring, which is never cropped; on a narrow phone the
 *   camera pulls back as far as this needs.
 * - belowText: clear sky between the brand text ("FILM SUNSET" and its tagline) and the top of the stone ring. The
 *   whole ring stays below the text on every screen, so the camera stops as far back as that needs.
 */
export const GATE_END_SCALE = { openingHeight: 0.72, minWall: 0.12, minWallNarrow: 0.04, belowText: 0.02 } as const;

/**
 * Depth: how much more slowly the garden grows than the wall as the camera moves in (parallax). The garden's scale
 * is the camera's scale to the power (1 - gardenDepth). 0: the grounds picture has the gate's own open doors painted
 * in it, which belong to the wall, so it must move with the wall or they would slip out from behind the real doors.
 */
export const gardenDepth = 0;

/**
 * The doors are never fully shut: at rest each stands this far open (degrees), a narrow gap between them showing
 * the garden's light and a glimpse of what is inside. "Karibu ndani" swings them on from here.
 */
export const doorsAjarDegrees = 20;

/**
 * How far the doors swing (degrees). Measured from the grounds picture (2026-12-18): at this angle each door's inner
 * edge lands on the painted open door's inner edge, so only the swinging pair is ever seen.
 */
export const doorsOpenDegrees = 68;

/** Once inside: the brand text, then the Walk In button. */
export const insideTimings = {
  brandFade: 0.8,
  /** The button follows the brand text, so the visitor reads first. */
  walkInDelay: 0.5,
} as const;

/** Reduced motion: each step is a short fade instead of movement. */
export const reducedMotionFade = 0.4;

/** The opening screen (the logo) fades away onto the gate once its pictures are ready. */
export const gateAppearFade = 0.9;

/** The opening screen stays at least this long, so the logo is seen even when everything loads at once. */
export const openingShortestStay = 2.4;

/**
 * The opening screen never stays longer than this for the gate's pictures: long, because leaving sooner on a slow
 * connection shows the picture half drawn over its flat edge colours. After it the gate shows anyway. (If the page's
 * scripts never run at all, CSS does the same a little later: see styles/opening-screen.css.)
 */
export const gateAppearLongestWait = 30;

/**
 * GSAP slows timelines down when frames drop, so on a struggling device a step could drag on. Each step is
 * forced to its end this long after it should have finished.
 */
export const overrunGrace = 0.2;
