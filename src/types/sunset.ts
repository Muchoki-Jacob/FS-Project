// Shared types for the sunset over the journey.

/** The sky's layers, named by their data-sky-part attribute (see components/scene/SunsetSky.tsx). */
export type SkyPart = "light" | "tint" | "washes" | "golden" | "warm" | "shade" | "grade" | "pale";

/** The sun's look at one moment of the sunset (see animations/sunsetLight.ts). */
export type SunLook = {
  /** Its centre, in percent of the screen's width and height. */
  x: number;
  y: number;
  /** How far its glow has spread (1: as on the landing). */
  scale: number;
  /** Its light (0 to 1), and how far it has turned to the low, orange-red sun (0 to 1). */
  glow: number;
  low: number;
  /** The afterglow where it went down (0 to 1). */
  afterglow: number;
};

/** One stop of the sky's own colours (content/sunset.ts, skyTint): colour token names and how strongly they are laid. */
export type SkyTintStop = {
  at: number;
  top: string;
  middle: string;
  horizon: string;
  sun: string;
  strength: number;
};

/** One screen refresh of the sky's painters (animations/skyPainter.ts): what the sun and the sky's colours draw from. */
export type SkyFrame = {
  /** The screen, CSS pixels, and the canvases' pixels per CSS pixel. */
  width: number;
  height: number;
  detail: number;
  /** The sunset's progress (0: golden hour, 1: dusk), and the sun's look then. */
  progress: number;
  look: SunLook;
  /** The sun's centre on screen, CSS pixels. */
  sunAt: readonly [number, number];
  /** How far down open sky reaches at evenly spread points across the screen (CSS pixels), and whether there is any. */
  skyDepth: readonly number[];
  hasSky: boolean;
  /** Changes whenever the screen or the open sky does. */
  skyKey: string;
  /** The open sky as a soft mask at the canvases' size, drawn on first use in a refresh (lib/skyMask.ts). */
  sky: () => HTMLCanvasElement;
  /** The same, reaching a little past the measured sky (skyTintShape), for the sky's colours. */
  tintSky: () => HTMLCanvasElement;
};

/** A ring of a radial glow: [share of its radius, colour token name (without --color-), opacity]. */
export type GlowRing = readonly [at: number, colour: string, alpha: number];

/**
 * The pictures whose open sky is measured (content/skyOutlines.ts), named on each one's element by its
 * data-sky-outline attribute, so the sun is only drawn in their sky (animations/skyReader.ts).
 */
export type SkyOutlineName = "gateClosed" | "clip" | "tents" | "archTunnel";
