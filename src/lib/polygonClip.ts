// A shape measured in a picture's pixels, placed over that picture in CSS: its bounding box (percentages of the
// picture's box, so it scales with it), the shape as a clip-path inside that box, and where the picture's middle lies
// from the box (a transform-origin, so the shape can be moved with a camera that zooms about the picture's middle).
import type { ImagePoint } from "@/types/gate";
import { percent, percentBox, type PercentBox } from "./percentBox";

export type ShapeInPicture = { readonly box: PercentBox; readonly clip: string; readonly pictureMiddle: string };

const HALF = 0.5;

/** `points` (pixels of a `width` x `height` picture) as a box and a clip-path inside it. */
export function shapeInPicture(points: readonly ImagePoint[], width: number, height: number): ShapeInPicture {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const boxWidth = Math.max(...xs) - left;
  const boxHeight = Math.max(...ys) - top;
  const inBox = points.map(([x, y]) => `${percent((x - left) / boxWidth)} ${percent((y - top) / boxHeight)}`);
  return {
    box: percentBox(left, top, boxWidth, boxHeight, width, height),
    clip: `polygon(${inBox.join(", ")})`,
    pictureMiddle: `${percent((width * HALF - left) / boxWidth)} ${percent((height * HALF - top) / boxHeight)}`,
  };
}
