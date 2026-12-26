// How the clip's picture is moved in its own box right now (the steadying of its turn: animations/videoSteady.ts), shared
// with the sky's painters, so the sky is cut to the very picture that was drawn.
import type { ScreenRect } from "./skyOutline";

const HALF = 0.5;

/** Moved by x and y (video pixels) and grown by `scale` about its middle, at `time` (the frame drawn, video seconds). */
export type ClipMove = { readonly x: number; readonly y: number; readonly scale: number; readonly time: number };

let drawn: ClipMove | null = null;

/** Set with each frame drawn; null while the clip shows unmoved. */
export function setClipMove(move: ClipMove | null): void {
  drawn = move;
}

export const getClipMove = (): ClipMove | null => drawn;

/** Where the moved picture lies on screen, from its box and the clip's own width (pixels). */
export function movedRect(box: ScreenRect, videoWidth: number, { x, y, scale }: ClipMove): ScreenRect {
  const pixel = box.width / videoWidth;
  const [width, height] = [box.width * scale, box.height * scale];
  return {
    left: box.left + x * pixel - (width - box.width) * HALF,
    top: box.top + y * pixel - (height - box.height) * HALF,
    width,
    height,
  };
}
