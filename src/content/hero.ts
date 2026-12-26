// The hero, through the tunnel ("What is Film Sunset"): its photo, a night session (delivered 2026-12-19, served as
// delivered), and everything measured in it: the festoon bulbs that twinkle and the big screen shown bright.
// Positions are shares (%) of the photo.

export const heroImage = { src: "/images/hero/night-session.webp", width: 1095, height: 731 } as const;

/** How the photo covers the screen: kept centred across and at the middle down (the screen, the strings and the crowd). */
export const heroFocus = { x: 45, y: 50 } as const;

/** The small bulbs on the strings over the field and through the trees, found in the photo (x %, y %). */
export const heroSmallBulbs: readonly (readonly [number, number])[] = [
  [73.5, 25.8], [7.4, 26.7], [8.4, 30.5], [69.1, 33.8], [66.4, 37.8], [10.4, 38.6], [10.3, 36.2], [96.6, 38.7],
  [62.4, 41.7], [90.6, 42.1], [61.4, 44.0], [86.0, 45.3], [59.2, 45.5], [15.5, 49.9], [70.8, 60.8], [9.2, 33.7],
  [64.9, 39.6], [11.2, 40.1], [12.3, 42.4], [12.5, 44.0], [13.0, 45.5], [58.4, 47.2], [14.0, 47.5], [96.7, 47.9],
  [14.6, 48.8], [77.5, 48.9], [55.8, 50.2], [54.3, 50.7], [52.6, 52.3], [70.7, 57.9], [98.5, 47.3], [56.9, 48.6],
  [94.7, 48.6], [18.5, 49.0], [93.1, 49.1], [90.9, 49.2], [88.0, 50.3], [86.6, 50.6], [85.3, 51.0], [71.3, 51.5],
  [66.3, 52.6], [64.3, 52.8], [97.3, 52.9], [51.6, 53.1], [50.1, 53.8], [45.8, 54.3], [86.8, 54.2], [48.7, 54.4],
  [92.0, 55.3], [95.2, 55.7], [98.3, 56.0], [77.2, 61.7], [75.3, 62.4], [89.9, 49.9], [81.7, 51.6], [41.9, 51.9],
  [78.4, 52.2], [76.3, 52.3], [83.5, 52.5], [42.9, 52.9], [96.3, 53.6], [44.6, 54.1], [47.4, 54.5], [81.7, 56.0],
  [93.2, 56.3], [91.2, 57.9],
];

/** The large bulbs on the two strings swooping down from the top corners (x %, y %). */
export const heroLargeBulbs: readonly (readonly [number, number])[] = [
  [2.2, 5.6], [84.8, 9.8], [3.9, 12.4], [88.6, 2.3], [81.0, 16.2], [5.0, 17.9], [77.6, 21.6], [6.3, 23.1],
  [71.7, 30.5], [17.1, 51.0],
];

/** Each bulb's glow, as a share (%) of the photo's width: the small ones, then the large ones. */
export const heroBulbGlow = { small: 1.1, large: 2 } as const;

/** The big screen's picture (x, y, width, height in %): shown bright above the dim, its Film Sunset logo clear. */
export const heroScreen = { x: 32.6, y: 53.1, width: 15.5, height: 13.1 } as const;

/** The twinkle: each bulb breathes at its own pace, between these lengths (seconds per breath). */
export const heroMotion = {
  twinkle: { shortest: 2.2, longest: 4.8 },
  /** The same every visit, so the scene is calm and its layout never jumps. */
  seed: 7,
} as const;

/**
 * The moment photos, in the order of `copy.hero.moments`. They stand upright and level; `tilt` (degrees) is how
 * each one leans while touched or under the pointer (on request, 2026-12-21). `lift` (px, up when negative) is its own
 * step off the curve, used only where the row is curved (phones and tablets).
 */
export const heroMoments: readonly { readonly src: string; readonly width: number; readonly height: number; readonly tilt: number; readonly lift: number }[] = [
  { src: "/images/hero/moments/laughing-on-blankets.jpg", width: 1000, height: 667, tilt: -4, lift: 6 },
  { src: "/images/hero/moments/relaxing-on-bean-bags.jpg", width: 1097, height: 731, tilt: 3, lift: -14 },
  { src: "/images/hero/moments/picnic-by-the-tents.jpg", width: 1000, height: 667, tilt: -3, lift: 12 },
  { src: "/images/hero/moments/then-the-film.jpg", width: 1000, height: 567, tilt: 4, lift: -8 },
];

/**
 * The cards' curved track (on request, 2026-12-19): one card width from the row's middle a card sinks `sink` px (more,
 * by the square, further out) and turns `turn` degrees, so the row bends like the rim of a wheel as it scrolls.
 */
export const heroArc = {
  sink: 44,
  turn: 8,
  /** From this window width on (the wide layout, Tailwind's `lg`) the row is one straight line instead (on request, 2026-12-21). */
  straightFrom: "(min-width: 64rem)",
  /** The card the curved row opens on (from 0): a middle one, so cards show on both sides from the start (on request). */
  startCard: 1,
  /** The card the straight row opens on, and goes back to each time it is left: the first (on request, 2026-12-22). */
  straightStartCard: 0,
} as const;

/** Every hero timing: how long it takes to dissolve in over the push into the tunnel (or over the walk, on Skip). */
export const heroTimings = {
  appear: 1.4,
  /** The page can be scrolled on from here: just after the hero is in, so the zoom through the tunnel never stalls. */
  scrollAfter: 1.6,
  /** The words and the moments rise in one after another once the hero is in: the first after `wordsAfter`, each next `between` later. */
  wordsAfter: 0.8,
  between: 0.25,
} as const;
