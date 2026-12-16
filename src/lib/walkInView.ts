// Pure maths for the walk-in's camera, in garden-open pixels: the view (what the screen shows of garden-open), the
// widest view that fits inside the doorway or the tents picture, and where garden-open must sit on screen to show it.
import type { ImagePoint } from "@/types/gate";

/** What the screen shows: a box of garden-open, by its centre and width (its height follows the screen's shape). */
export type WalkView = { readonly cx: number; readonly cy: number; readonly width: number };

export type Ellipse = { readonly cx: number; readonly cy: number; readonly rx: number; readonly ry: number };
export type Box = { readonly left: number; readonly top: number; readonly width: number; readonly height: number };

const HALF = 0.5;
const SEARCH_STEPS = 40;

/** The widest view centred on `centre` (screen height / width = `tall`) whose corners all stay inside `ellipse`. */
export function widestInEllipse(ellipse: Ellipse, [x, y]: ImagePoint, tall: number): number {
  const dx = Math.abs(x - ellipse.cx);
  const dy = Math.abs(y - ellipse.cy);
  const fits = (width: number) => ((dx + width * HALF) / ellipse.rx) ** 2 + ((dy + width * tall * HALF) / ellipse.ry) ** 2 <= 1;
  let [low, high] = [0, 2 * ellipse.rx];
  for (let step = 0; step < SEARCH_STEPS; step++) {
    const middle = (low + high) * HALF;
    if (fits(middle)) low = middle;
    else high = middle;
  }
  return low;
}

/** The widest view centred on `centre` that stays inside `box`. */
export function widestInBox(box: Box, [x, y]: ImagePoint, tall: number): number {
  const halfWidth = Math.min(x - box.left, box.left + box.width - x);
  const halfHeight = Math.min(y - box.top, box.top + box.height - y);
  return Math.max(0, 2 * Math.min(halfWidth, halfHeight / tall));
}

/** A view `width` wide centred as near `centre` as it can be while staying inside `box`. */
export function viewInBox(box: Box, [x, y]: ImagePoint, width: number, tall: number): WalkView {
  const height = width * tall;
  const clamp = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high);
  return {
    cx: clamp(x, box.left + width * HALF, box.left + box.width - width * HALF),
    cy: clamp(y, box.top + height * HALF, box.top + box.height - height * HALF),
    width,
  };
}

/** The view the screen shows now, from garden-open's box on screen (CSS pixels). */
export function viewOfScreen(garden: Box, imageWidth: number, screen: { width: number; height: number }): WalkView {
  const perPixel = imageWidth / garden.width;
  return {
    cx: (screen.width * HALF - garden.left) * perPixel,
    cy: (screen.height * HALF - garden.top) * perPixel,
    width: screen.width * perPixel,
  };
}

/**
 * The screen transform (origin top left: translate, then scale) that moves garden-open from where it sits on
 * screen now (`garden`) to show `view`.
 */
export function screenMoveFor(view: WalkView, garden: Box, imageWidth: number, screen: { width: number; height: number }) {
  const screenPerImage = garden.width / imageWidth;
  const scale = screen.width / (view.width * screenPerImage);
  const left = view.cx - view.width * HALF;
  const top = view.cy - ((view.width * screen.height) / screen.width) * HALF;
  return {
    scale,
    x: -scale * (garden.left + left * screenPerImage),
    y: -scale * (garden.top + top * screenPerImage),
  };
}
