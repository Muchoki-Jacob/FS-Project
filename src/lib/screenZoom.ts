// The camera's maths for going into a photo's big screen.

/** A screen's place in the window: its middle and width (px). */
export type ScreenSpot = { readonly x: number; readonly y: number; readonly width: number };
/** The window's size (px). */
export type WindowSize = { readonly width: number; readonly height: number };

/** The screen when it just fills the window, from its middle. `aspect` is its width over its height. */
export function fillingSpot(size: WindowSize, aspect: number): ScreenSpot {
  return { x: size.width / 2, y: size.height / 2, width: Math.max(size.width, size.height * aspect) };
}

/**
 * The spot `amount` (0 to 1) of the way in from `from` to `to`. The width grows by equal shares, so the zoom feels
 * even; the middle moves with the width, so it is a straight push toward one point and a photo that covers the window
 * at both ends covers it all the way.
 */
export function spotBetween(from: ScreenSpot, to: ScreenSpot, amount: number): ScreenSpot {
  const width = from.width * (to.width / from.width) ** amount;
  const moved = to.width === from.width ? amount : (width - from.width) / (to.width - from.width);
  return { x: from.x + (to.x - from.x) * moved, y: from.y + (to.y - from.y) * moved, width };
}

/** The CSS transform (from the top-left corner) that puts a layer whose screen rests at `rest` with its screen at `spot`. */
export function layerTransform(rest: ScreenSpot, spot: ScreenSpot): string {
  const scale = spot.width / rest.width;
  return `translate(${spot.x - scale * rest.x}px, ${spot.y - scale * rest.y}px) scale(${scale})`;
}
