// Draws the sky's own colours at one moment of the sunset on a canvas: a gradient from the top of the sky to the
// horizon, a warm patch about the sun, kept only in the open sky (lib/skyMask.ts). Pure drawing: colours and sky given.
import { keepInSky } from "./skyMask";

/** A colour as [red, green, blue], 0 to 255. */
export type Rgb = readonly [number, number, number];

/** Everything needed to draw one moment of the sky's colours. */
export type SkyTintPicture = {
  top: Rgb;
  middle: Rgb;
  horizon: Rgb;
  /** The colour about the sun, fading out to `sunReach` CSS pixels from `sunAt`. */
  sun: Rgb;
  sunAt: readonly [number, number];
  sunReach: number;
  /** Where the middle colour sits between the top and the horizon (a share), and the horizon's height (CSS pixels). */
  middleAt: number;
  horizonY: number;
  /** The open sky, drawn at this canvas's size (lib/skyMask.ts). */
  sky: HTMLCanvasElement;
};

const css = ([red, green, blue]: Rgb, alpha = 1) => `rgba(${Math.round(red)}, ${Math.round(green)}, ${Math.round(blue)}, ${alpha})`;
const CLEAR = 0;

/** Draws `picture` on `context`, whose transform maps CSS pixels of a `width` x `height` screen onto the canvas. */
export function drawSkyTint(context: CanvasRenderingContext2D, width: number, height: number, picture: SkyTintPicture): void {
  const { top, middle, horizon, sun, sunAt, sunReach, middleAt, horizonY, sky } = picture;
  context.clearRect(0, 0, width, height);
  context.globalAlpha = 1;
  context.globalCompositeOperation = "source-over";
  // Top of the sky to the horizon; below it the horizon's colour carries on, though only sky is kept.
  const fall = context.createLinearGradient(0, 0, 0, Math.max(horizonY, 1));
  fall.addColorStop(0, css(top));
  fall.addColorStop(middleAt, css(middle));
  fall.addColorStop(1, css(horizon));
  context.fillStyle = fall;
  context.fillRect(0, 0, width, height);
  // The sky warmest about the sun, fading into the rest.
  const [x, y] = sunAt;
  const glow = context.createRadialGradient(x, y, 0, x, y, Math.max(sunReach, 1));
  glow.addColorStop(0, css(sun));
  glow.addColorStop(1, css(sun, CLEAR));
  context.fillStyle = glow;
  context.fillRect(0, 0, width, height);
  keepInSky(context, sky, width, height);
}
