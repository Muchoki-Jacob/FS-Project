// Draws the sun and its afterglow on a canvas, then keeps them only in the open sky (lib/skyMask.ts), so everything
// the pictures show stands in front of them. Pure drawing: colours, look and sky are given to it.
import type { SunLook } from "@/types/sunset";
import { keepInSky } from "./skyMask";

const PERCENT = 100;
const HEX = 16;
const FULL_CIRCLE = Math.PI * 2;
const BYTE = 0xff;
const RED_SHIFT = 16;
const GREEN_SHIFT = 8;

/** A ring with its colour resolved: [share of the radius, "r, g, b", opacity]. */
export type ResolvedRing = readonly [at: number, rgb: string, alpha: number];

/** Everything needed to draw one moment of the sun. */
export type SunPicture = {
  look: SunLook;
  /** The sun's centre on screen, CSS pixels (lib/sunPlace.ts); the afterglow lingers about it. */
  point: readonly [number, number];
  /** The sun's glow radius at scale 1, in CSS pixels. */
  radius: number;
  high: readonly ResolvedRing[];
  low: readonly ResolvedRing[];
  /** The afterglow: how far above the sun its centre sits, its radii (percent of the screen) and its rings. */
  afterglow: { rise: number; radiusX: number; radiusY: number; rings: readonly ResolvedRing[] };
  /** The open sky, drawn at this canvas's size (lib/skyMask.ts). */
  sky: HTMLCanvasElement;
};

/** A "#rrggbb" colour as "r, g, b". */
export function rgbOf(hex: string): string {
  const value = parseInt(hex.trim().slice(1), HEX);
  return [value >> RED_SHIFT, (value >> GREEN_SHIFT) & BYTE, value & BYTE].join(", ");
}

function fillGlow(context: CanvasRenderingContext2D, rings: readonly ResolvedRing[], alpha: number): void {
  const gradient = context.createRadialGradient(0, 0, 0, 0, 0, 1);
  for (const [at, rgb, opacity] of rings) gradient.addColorStop(at, `rgba(${rgb}, ${opacity})`);
  context.globalAlpha = alpha;
  context.fillStyle = gradient;
  context.beginPath();
  context.arc(0, 0, 1, 0, FULL_CIRCLE);
  context.fill();
}

// A glow of unit radius drawn at (x, y), stretched to radiusX by radiusY (CSS pixels).
function drawGlow(context: CanvasRenderingContext2D, x: number, y: number, radiusX: number, radiusY: number, draw: () => void) {
  context.save();
  context.translate(x, y);
  context.scale(radiusX, radiusY);
  draw();
  context.restore();
}

/** Draws `picture` on `context`, whose transform maps CSS pixels of a `width` x `height` screen onto the canvas. */
export function drawSun(context: CanvasRenderingContext2D, width: number, height: number, picture: SunPicture): void {
  const { look, point, radius, high, low, afterglow, sky } = picture;
  const [x, y] = point;
  context.clearRect(0, 0, width, height);
  context.globalCompositeOperation = "source-over";
  if (look.afterglow > 0) {
    const { rise, radiusX, radiusY, rings } = afterglow;
    drawGlow(context, x, y - (rise / PERCENT) * height, (radiusX / PERCENT) * width, (radiusY / PERCENT) * height,
      () => fillGlow(context, rings, look.afterglow));
  }
  if (look.glow > 0) {
    const size = radius * look.scale;
    drawGlow(context, x, y, size, size, () => {
      fillGlow(context, high, look.glow);
      if (look.low > 0) fillGlow(context, low, look.glow * look.low);
    });
  }
  keepInSky(context, sky, width, height);
}
