// Small helpers for placing things inside a picture or a box as CSS percentages.

const PERCENT = 100;

/** A rectangle placed inside its parent, as CSS percentages of the parent's width and height. */
export type PercentBox = { readonly left: string; readonly top: string; readonly width: string; readonly height: string };

/** A share (0 to 1) as a CSS percentage. */
export const percent = (share: number) => `${share * PERCENT}%`;

/** A rectangle given in pixels of a parent of `parentWidth` x `parentHeight`, as a PercentBox. */
export function percentBox(x: number, y: number, width: number, height: number, parentWidth: number, parentHeight: number): PercentBox {
  return {
    left: percent(x / parentWidth),
    top: percent(y / parentHeight),
    width: percent(width / parentWidth),
    height: percent(height / parentHeight),
  };
}
