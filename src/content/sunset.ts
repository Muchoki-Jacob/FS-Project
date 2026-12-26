// The sunset over the journey: where the sun sits and sets on screen, how the light changes from golden hour to dusk,
// and how that follows the walk into the grounds. One number, the sunset's progress (0: golden hour on the landing,
// 1: dusk at the hedge arch), drives everything; each look below is keyed on it.
import { archMoment } from "./karibuNdani";
import type { GlowRing, SkyTintStop } from "@/types/sunset";

/** A point on the screen, in percent of its width and height. */
type ScreenPoint = { readonly x: number; readonly y: number };

/**
 * The sun's path on its own: straight down at an even pace, from high in the sky on the landing. The clip's turn
 * carries it to the left as it sinks, so on screen it only ever goes down and to the left (south-west), never back
 * (on request, 2026-12-22). It starts at the top-right corner of the sky, clear of the headline and the brand title (on request,
 * 2026-12-18: it sat beside the title and behind "inside."). Through the walk it is also carried with the clip's own
 * turn (lib/sunPlace.ts), so it stays put in the scene, and it goes down behind the second tent at
 * about 6.7 s into the clip, before the arch.
 */
export const sunPath: { readonly from: ScreenPoint; readonly to: ScreenPoint } = {
  from: { x: 88, y: 8 },
  to: { x: 88, y: 33 },
};

/**
 * On a narrow screen (a phone) the sun makes up this share of its distance to a wide screen's place in the scene, by
 * this video time (seconds); more or sooner and it would drift to the right for a moment on the way.
 */
export const narrowSunCatchUp = { share: 0.8, until: 6.2 } as const;

/**
 * How soft the lower edge of the sun's sky is, as a share of the screen's height: the light fades out over this much
 * where the sky meets the tents, the hedge and the hazy horizon, instead of stopping at a hard line.
 */
export const skyEdgeSoftness = 0.012;

/** The sun's glow: its diameter as a share of the screen's longer side (the glow fades out well inside it). */
export const sunSize = 0.34;

/**
 * The sun's glow, ring by ring from its centre, as [share of its radius, colour token, opacity]: high in the sky a
 * pale core with a gold rim; low, an orange disc fading through rose (drawn over the high sun as it turns).
 */
export const sunRings: { readonly high: readonly GlowRing[]; readonly low: readonly GlowRing[] } = {
  high: [[0, "sun-core", 1], [0.1, "sun-core", 1], [0.16, "sun-rim", 0.75], [0.34, "sun-rim", 0.3], [0.62, "sunset-gold", 0.1], [1, "sunset-gold", 0]],
  low: [[0, "sun-low-core", 1], [0.11, "sun-low-core", 1], [0.15, "sun-low", 0.85], [0.38, "rose", 0.28], [0.66, "rose", 0.08], [1, "rose", 0]],
};

/**
 * The afterglow where the sun goes down: it lingers about the sun, its centre this far above it, with these radii
 * (all percent of the screen), and its rings.
 */
export const afterglowShape = {
  rise: 6,
  radiusX: 40,
  radiusY: 30,
  rings: [[0, "afterglow", 1], [0.45, "rose", 0.3], [1, "rose", 0]] as readonly GlowRing[],
} as const;

/**
 * Each look over the sunset's progress, as [progress, value] keys; between keys it eases smoothly.
 * - sunGlow: the sun's light (1: full), kept full until it has sunk below the horizon, then its lingering glow fades.
 * - sunLow: how far the sun has turned from pale gold to orange-red as it nears the horizon.
 * - sunScale: its glow spreads as it nears the horizon.
 * - golden: golden-hour light as the walk steps through the gate onto the field (on request, 2026-12-18): none on
 *   the landing nor as the walk sets off, building slowly to about 3.4 s (gentler on request, 2026-12-22), then giving way to the low sun.
 *   It comes from the sun's side and fades out away from it (tokens.css), so the scene is not lit evenly.
 * - warm: the low sun's orange-rose light, from the right, from about 3 s; after sunset it eases to a faint
 *   amber-rose afterglow, as orange over the navy of nightfall turned the evening brown (on request, 2026-12-22).
 * - afterglow: the glow left above the horizon where the sun went down.
 * - nightfall (on request, 2026-12-22): the pages' own navy coming down from the top of the screen, and up a little from
 *   the ground, with the sunset left glowing low between them, as from 4 to 7 in the evening. Nothing changes as "Step In"
 *   is pressed: it begins once the clip covers the screen (2.3 s) and deepens all the way to the arch, so the walk ends in
 *   the same evening as the hero. It also covers the pale sky and haze in the hedge's leaves, which read as white flecks.
 * The sunset's stages, as in a real one (on request, 2026-12-18), in clip seconds: golden hour 0.5 to 3 s (progress
 * 0 to 0.27), the sun near the horizon 3 to 6 s (to 0.6), after sunset into early dusk 6 to 9.7 s (to 1). The sky's
 * colours (skyTint) and the evening grade (eveningGrade) follow the same stages.
 */
export const sunsetKeys = {
  sunGlow: [[0, 1], [0.78, 1], [0.9, 0]],
  sunLow: [[0, 0], [0.2, 0], [0.58, 1]],
  sunScale: [[0, 1], [0.75, 1.3]],
  golden: [[0, 0], [0.06, 0], [0.32, 0.45], [0.55, 0.15], [0.72, 0]],
  warm: [[0, 0], [0.25, 0], [0.42, 0.45], [0.6, 0.3], [0.8, 0.14], [1, 0.08]],
  afterglow: [[0, 0], [0.6, 0], [0.8, 0.45], [1, 0.2]],
  nightfall: [[0.2, 0], [0.45, 0.34], [0.7, 0.74], [1, 1]],
} as const satisfies Record<string, readonly (readonly [number, number])[]>;

/**
 * The sky's own colours, laid only over the open sky (multiplied, so they deepen it; the sun is drawn over them), from
 * the stops below: at the top, the middle and the horizon, and a warm patch about the sun. Golden hour glazes the
 * sky gold; with the sun near the horizon it turns deep amber by the sun, rose above and a first lavender at the
 * top; after sunset the top deepens to a dusk blue over a thin orange-pink band low where the sun went down.
 * `strength` is how strongly they are laid (0: none, the landing's own sky). Colours are token names (without
 * --color-); between stops they blend smoothly.
 */
export const skyTint: readonly SkyTintStop[] = [
  { at: 0, top: "sky-tint-clear", middle: "sky-tint-clear", horizon: "sky-tint-golden", sun: "sky-tint-golden", strength: 0 },
  { at: 0.2, top: "sky-tint-clear", middle: "sky-tint-golden", horizon: "sky-tint-golden", sun: "sky-tint-golden", strength: 0.35 },
  { at: 0.45, top: "sky-tint-lavender", middle: "sky-tint-rose", horizon: "sky-tint-amber", sun: "sky-tint-amber", strength: 0.75 },
  { at: 0.7, top: "sky-tint-violet", middle: "sky-tint-rose", horizon: "sky-tint-ember", sun: "sky-tint-amber", strength: 0.85 },
  { at: 1, top: "sky-tint-violet", middle: "sky-tint-lavender", horizon: "sky-tint-ember", sun: "sky-tint-ember", strength: 0.85 },
];

/**
 * Where the sky's middle colour sits between its top and the horizon (a share), and the sun's warm patch's radius (a
 * share of the screen's longer side). `bleed` and `spread`: how far the sky's colours reach past the measured sky,
 * down (a share of the screen's height) and to each side (a share of its width), so they meet the hedge, the arch's
 * leaves and the tent tops with no pale rim of the clip's own near-white sky between (on request, 2026-12-18: the
 * outline is measured in coarse steps and kept clear of everything, and its edge is softened, so the colours used to
 * stop short, leaving a halo that grew as the arch filled the screen). A little colour on the leaves' edge is better
 * than a white gap; the sun keeps the measured sky, so it still sets behind everything.
 */
export const skyTintShape = { middle: 0.55, sunReach: 0.45, bleed: 0.03, spread: 0.02 } as const;

/**
 * The evening grade on the clip and the stills (on request, 2026-12-18: darkness comes in as the sun sets): each
 * colour channel is raised to a power (1: unchanged), so dark and middle tones darken while the brightest stay as
 * bright: the lanterns, fairy lights, fireflies and the tunnel's glow stand out more as the scene darkens, the way
 * lights come on at dusk. Red is darkened most and blue not at all, so shadows turn navy. `level` scales the whole picture slightly. None
 * until the clip covers the screen (2.3 s, progress 0.2), so the landing around it is never graded differently.
 * - paleDim, paleWarm (on request, 2026-12-18): before that, every channel is lowered by the pixel's blue, times
 *   paleDim, and blue by paleWarm more. Pale things are high in blue (the tent canvas, the clip's milky haze behind
 *   the arch, pale sky) so they dim and turn warm cream; the lights are saturated orange-gold, low in blue, so they
 *   keep their brightness. Without it the grade, which spares everything bright, left the pale areas glowing white
 *   as the hedges darkened (from about 7.3 s, where the clip's haze brightens).
 */
export const eveningGrade = {
  red: [[0.2, 1], [0.6, 1.2], [1, 1.75]],
  green: [[0.2, 1], [0.35, 1.04], [0.6, 1.18], [1, 1.55]],
  blue: [[0.2, 1], [0.35, 1.05], [0.6, 1.04], [1, 0.92]],
  level: [[0.2, 1], [0.6, 0.97], [1, 0.92]],
  paleDim: [[0.55, 0], [0.75, 0.16], [1, 0.2]],
  paleWarm: [[0.55, 0], [0.75, 0.14], [1, 0.26]],
} as const satisfies Record<string, readonly (readonly [number, number])[]>;

/**
 * The soft light pool behind the logo, from pale cream (0) to a smaller warm dusk glow (1), by sunset progress (on
 * request, 2026-12-18: from about 6.5 s the pale pool showed as a white oval over the darkening tents and hedge).
 */
export const logoGlowDusk: readonly (readonly [number, number])[] = [[0.6, 0], [0.72, 1]];

/**
 * How the sunset follows the walk: it begins as the clip sets off (0.5 s) and reaches dusk as it comes to rest at the
 * arch (9.7 s, see archMoment), following the clip's own frames, and holds dusk as the walk goes on into the tunnel.
 */
export const sunsetOnClip = { from: 0.5, to: archMoment.reached } as const;

/**
 * Reduced motion, or the clip cannot play: the sunset's progress under each still (tents, then the hedge arch),
 * reached as that still fades in.
 */
export const sunsetOnStills: readonly number[] = [0.6, 1];
