// Draws the events stage's curtain at any point of its opening: both halves of the cloth, band by band down the height, each
// band drawn in as far as it hangs there, so it gathers to its tie like real cloth. Then the one light on it: bright in
// the middle, falling into the dark.
import type { CurtainShape } from "@/types/eventsStage";
import type { WindowSize } from "./screenZoom";

/** The height of one band of cloth (px): small enough that the drawn edge looks smooth. */
const BAND = 3;
/** The cloth is pulled at the tie first; this is how much later its ends follow, and how much faster it runs to make up. */
const LAG = 0.4;
const HURRY = 1.3;
/** A slow wave runs through the cloth while it moves. */
const SWAY = { amount: 0.018, down: 7, over: 9 };
/** How the edge bends above the tie and below it. */
const BEND = { above: 1.7, below: 0.8 };
/** The light on the cloth: its size (shares of the window), and the dark (0 to 1) at points from its middle outward. */
const LIGHT = { width: 0.36, height: 0.62, inner: 0.2, outer: 1.35 };
const DARK: readonly (readonly [number, number])[] = [[0, 0.12], [0.55, 0.5], [1, 0.86]];
/** The shadow under the top of the stage: how far down it reaches, and how dark. */
const TOP_SHADOW = { reach: 0.3, dark: 0.85 };
/** The dark line where the two halves meet: its width (px), and the opening (0 to 1) by which it is gone. */
const SEAM = { width: 3, dark: 0.5, until: 0.02 };

/** `colour` (#rrggbb, from a token) at an opacity from 0 to 1. */
const veil = (colour: string, opacity: number) => `${colour}${Math.round(opacity * 255).toString(16).padStart(2, "0")}`;

/** How much of its half the open curtain covers at a height (0 to 1). */
function keptAt(height: number, { tie, keptAtTop, keptAtTie, keptAtFoot }: CurtainShape): number {
  if (height < tie) return keptAtTop + (keptAtTie - keptAtTop) * (height / tie) ** BEND.above;
  return keptAtTie + (keptAtFoot - keptAtTie) * ((height - tie) / (1 - tie)) ** BEND.below;
}

/** The width (0 to 1) of one half of the curtain at a height, opened by `amount` (0 closed, 1 open). */
function widthAt(height: number, amount: number, shape: CurtainShape): number {
  const pulled = Math.min(1, Math.max(0, amount * HURRY - LAG * Math.abs(height - shape.tie) * (1 - amount)));
  const eased = pulled * pulled * (3 - 2 * pulled);
  const sway = Math.sin(height * SWAY.down + amount * SWAY.over) * SWAY.amount * Math.sin(Math.PI * amount);
  return 1 + (keptAt(height, shape) - 1) * eased + sway;
}

/** `shade` is the dark's colour, #rrggbb. */
export function drawCurtain(
  context: CanvasRenderingContext2D,
  cloth: HTMLImageElement,
  { width, height }: WindowSize,
  amount: number,
  shape: CurtainShape,
  shade: string,
): void {
  context.clearRect(0, 0, width, height);
  const middle = width / 2;
  const perPixel = cloth.naturalHeight / height;
  for (const mirrored of [false, true]) {
    context.save();
    if (mirrored) {
      context.translate(width, 0);
      context.scale(-1, 1);
    }
    for (let y = 0; y < height; y += BAND) {
      const reach = middle * widthAt(y / height, amount, shape) + 1;
      context.drawImage(cloth, 0, y * perPixel, cloth.naturalWidth, BAND * perPixel, 0, y, reach, BAND);
    }
    context.restore();
  }
  // Only over the cloth itself, never the stage behind it.
  context.globalCompositeOperation = "source-atop";
  const size = Math.max(width * LIGHT.width, height * LIGHT.height);
  const light = context.createRadialGradient(middle, height / 2, size * LIGHT.inner, middle, height / 2, size * LIGHT.outer);
  for (const [at, dark] of DARK) light.addColorStop(at, veil(shade, dark));
  const top = context.createLinearGradient(0, 0, 0, height * TOP_SHADOW.reach);
  top.addColorStop(0, veil(shade, TOP_SHADOW.dark));
  top.addColorStop(1, veil(shade, 0));
  for (const paint of [light, top]) {
    context.fillStyle = paint;
    context.fillRect(0, 0, width, height);
  }
  if (amount < SEAM.until) {
    context.fillStyle = veil(shade, SEAM.dark);
    context.fillRect(middle - SEAM.width / 2, 0, SEAM.width, height);
  }
  context.globalCompositeOperation = "source-over";
}
