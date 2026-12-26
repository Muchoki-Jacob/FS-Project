// Pure maths for where open sky is on screen: reads the measured sky outlines (content/skyOutlines.ts), places each
// picture's outline where that picture is drawn, and stacks them as the pictures are stacked, so the sun is only ever
// drawn in the sky, behind everything else (see lib/sunDrawing.ts).

/** A box on screen, in CSS pixels. */
export type ScreenRect = { left: number; top: number; width: number; height: number };

/** A picture as drawn: where its pixels lie on screen, and its sky outline (shares of its height, per column). */
export type SkyLayer = { rect: ScreenRect; sky: readonly number[] };

const PERCENT = 100;
// Below this share of the picture's height a column counts as having no sky at all.
const NO_SKY = 0.005;

/** Where a picture of `width` x `height` is drawn inside `box` with the given CSS object-fit. */
export function fittedRect(box: ScreenRect, width: number, height: number, fit: string): ScreenRect {
  if (fit !== "cover" && fit !== "contain") return box;
  const scales = [box.width / width, box.height / height];
  const scale = fit === "cover" ? Math.max(...scales) : Math.min(...scales);
  const drawn = { width: width * scale, height: height * scale };
  return { left: box.left + (box.width - drawn.width) / 2, top: box.top + (box.height - drawn.height) / 2, ...drawn };
}

/** A stored outline in percent, as shares. */
export const fromPercent = (outline: readonly number[]) => outline.map((value) => value / PERCENT);

// The outline at `share` of the picture's width: read between column centres.
function skyAcross(sky: readonly number[], share: number): number {
  const at = Math.min(Math.max(share * sky.length - 0.5, 0), sky.length - 1);
  const left = Math.floor(at);
  const right = Math.min(left + 1, sky.length - 1);
  return sky[left] + (sky[right] - sky[left]) * (at - left);
}

/**
 * How far down open sky reaches at each of `samples` points across the screen (CSS pixels), with `layers` stacked
 * bottom first. A picture whose column starts with sky extends the sky down to its own outline; one whose column
 * starts with an object (a wall, a hedge) hides any sky below its top edge.
 */
export function screenSky(layers: readonly SkyLayer[], screenWidth: number, samples: number): number[] {
  const depth: number[] = [];
  for (let index = 0; index <= samples; index += 1) {
    const x = (index / samples) * screenWidth;
    let reach = 0;
    for (const { rect, sky } of layers) {
      const share = (x - rect.left) / rect.width;
      if (share < 0 || share > 1) continue;
      const own = skyAcross(sky, share);
      reach = own > NO_SKY ? rect.top + own * rect.height : Math.min(reach, rect.top);
    }
    depth.push(Math.max(reach, 0));
  }
  return depth;
}
