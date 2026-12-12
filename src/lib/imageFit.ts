// Places a picture on screen like CSS "cover", but centred on a focus point and never cropping a must-see area.
import type { ImageFit, ImagePoint, ImageRect } from "@/types/gate";

export type ViewSize = { readonly width: number; readonly height: number };

export type FitRules = {
  /** The part of the image that may be shown (inside any frame or border). */
  content: ImageRect;
  /** Kept in the middle of the screen where the crop allows. */
  focus: ImagePoint;
  /** Never cropped: on very narrow or very short screens the image shrinks until this fits. */
  alwaysVisible: ImageRect;
};

/** Offset for one axis: centre on the focus, then slide back so the picture still covers the screen. */
function placeAxis(view: number, scale: number, start: number, length: number, focus: number): number {
  const shown = length * scale;
  if (shown <= view) return (view - shown) / 2 - start * scale;
  const centred = view / 2 - focus * scale;
  const furthestLeft = view - (start + length) * scale;
  const furthestRight = -start * scale;
  return Math.min(furthestRight, Math.max(furthestLeft, centred));
}

export function fitImage(view: ViewSize, rules: FitRules): ImageFit {
  const { content, focus, alwaysVisible } = rules;
  const cover = Math.max(view.width / content.width, view.height / content.height);
  const mustFit = Math.min(view.width / alwaysVisible.width, view.height / alwaysVisible.height);
  const scale = Math.min(cover, mustFit);
  return {
    scale,
    left: placeAxis(view.width, scale, content.x, content.width, focus[0]),
    top: placeAxis(view.height, scale, content.y, content.height, focus[1]),
  };
}

/** The image pixel at the centre of the screen, and how many image pixels tall the screen is. */
export function visibleCentre(view: ViewSize, fit: ImageFit): { centre: ImagePoint; height: number } {
  return {
    centre: [(view.width / 2 - fit.left) / fit.scale, (view.height / 2 - fit.top) / fit.scale],
    height: view.height / fit.scale,
  };
}

/** A position in the image as a percentage of its width and height, for CSS placement. */
export function toPercent(point: ImagePoint, imageWidth: number, imageHeight: number): ImagePoint {
  return [(point[0] / imageWidth) * 100, (point[1] / imageHeight) * 100];
}
