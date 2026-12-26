// The open sky as a mask for the sky's canvases: drawn once per change, softly edged, then used to keep only the sky
// of what the sun and the sky's colours paint, so everything the pictures show stands in front of them. Pure drawing.

// The sky's shape as a mask: only its coverage counts, not its colour (any opaque colour would do).
const MASK_FILL = "black";
// How far beyond the screen's edges the mask reaches, in multiples of its softness, so its blur never fades an edge.
const BEYOND = 3;

/**
 * Draws the open sky on `context` (whose transform maps CSS pixels of a `width` x `height` screen onto it): down to
 * `skyDepth` at evenly spread points across the screen, its lower edge blurred by `soft` CSS pixels (where the
 * browser can blur on a canvas; a hard edge elsewhere).
 */
export function drawSkyMask(context: CanvasRenderingContext2D, width: number, height: number, skyDepth: readonly number[], soft: number): void {
  context.clearRect(0, 0, width, height);
  context.filter = `blur(${soft}px)`;
  const step = width / (skyDepth.length - 1);
  const above = -soft * BEYOND;
  context.beginPath();
  context.moveTo(above, above);
  context.lineTo(above, skyDepth[0]);
  skyDepth.forEach((depth, index) => context.lineTo(index * step, depth));
  context.lineTo(width - above, skyDepth[skyDepth.length - 1]);
  context.lineTo(width - above, above);
  context.closePath();
  context.fillStyle = MASK_FILL;
  context.fill();
  context.filter = "none";
}

/**
 * `skyDepth` reaching further: each point as deep as the deepest within `spread` points to either side, then `bleed`
 * CSS pixels lower, so what is kept to it meets the edges of what stands in front.
 */
export function bleedSky(skyDepth: readonly number[], spread: number, bleed: number): number[] {
  return skyDepth.map((_, index) => {
    const near = skyDepth.slice(Math.max(0, index - spread), index + spread + 1);
    const deepest = Math.max(...near);
    return deepest > 0 ? deepest + bleed : 0;
  });
}

/** Keeps only the open sky of what is drawn on `context`, given the `mask` drawn by drawSkyMask at the same size. */
export function keepInSky(context: CanvasRenderingContext2D, mask: HTMLCanvasElement, width: number, height: number): void {
  context.globalAlpha = 1;
  context.globalCompositeOperation = "destination-in";
  context.drawImage(mask, 0, 0, width, height);
  context.globalCompositeOperation = "source-over";
}
