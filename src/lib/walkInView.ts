// Maths for "Walk In", in screen (CSS) pixels: where the clip's first frame lies on the landing, where it lies once it
// fills the screen, the box between the two, the clip's own camera at a moment, and the moves that put the clip's frame
// and the landing's layer where they belong. Pure: no DOM.
import type { Doorway, GardenAlignment, ImagePoint } from "@/types/gate";
import { fromGardenPixel } from "./gateGeometry";

/** A box on screen: its top-left corner and width (its height follows the clip's shape). */
export type FrameBox = { readonly left: number; readonly top: number; readonly width: number };
/** A move for an element whose transform origin is its top-left corner. */
export type LayerMove = { readonly x: number; readonly y: number; readonly scale: number };
/** The clip's camera at a moment: zoom about the frame's middle, then a shift (video pixels). */
export type VideoCamera = { readonly zoom: number; readonly shift: readonly [number, number] };
type TrackRow = VideoCamera & { readonly time: number };

const HALF = 0.5;

/** The frame's box as the video element draws it unmoved on a landscape screen: covering the screen. */
export function coveringFrame(videoWidth: number, videoHeight: number, screenWidth: number, screenHeight: number): FrameBox {
  const scale = Math.max(screenWidth / videoWidth, screenHeight / videoHeight);
  return centredFrame(videoWidth * scale, videoWidth, videoHeight, screenWidth, screenHeight);
}

/** A frame `width` wide, centred on the screen. */
export function centredFrame(width: number, videoWidth: number, videoHeight: number, screenWidth: number, screenHeight: number): FrameBox {
  return { left: (screenWidth - width) * HALF, top: (screenHeight - (width * videoHeight) / videoWidth) * HALF, width };
}

/** Between two boxes: the width changes at an even pace (by ratio), the corner in a straight line. */
export function boxBetween(from: FrameBox, to: FrameBox, at: number): FrameBox {
  const ratio = (to.width / from.width) ** at;
  return {
    left: from.left + (to.left - from.left) * at,
    top: from.top + (to.top - from.top) * at,
    width: from.width * ratio,
  };
}

/** The move that takes an element drawn in box `from` to box `to` (both the same picture). */
export function moveBetween(from: FrameBox, to: FrameBox): LayerMove {
  const scale = to.width / from.width;
  return { scale, x: to.left - scale * from.left, y: to.top - scale * from.top };
}

/** The clip's camera at `time`, interpolated along the measured track (held at its ends). */
export function cameraAt(track: readonly TrackRow[], time: number): VideoCamera {
  const first = track[0];
  const last = track[track.length - 1];
  if (!first || !last || time <= first.time) return first ?? { zoom: 1, shift: [0, 0] };
  if (time >= last.time) return last;
  const index = track.findIndex((row) => row.time > time);
  const before = track[index - 1];
  const after = track[index];
  const at = (time - before.time) / (after.time - before.time);
  return {
    zoom: before.zoom * (after.zoom / before.zoom) ** at,
    shift: [before.shift[0] + (after.shift[0] - before.shift[0]) * at, before.shift[1] + (after.shift[1] - before.shift[1]) * at],
  };
}

/**
 * The landing's move at a moment: it follows the clip's own camera inside the frame's first box `start`, then the
 * frame's growth from `start` to `now`, so the landing around the frame always continues the clip's picture.
 * `videoWidth` and `videoHeight` give the frame's middle and its pixel size on screen.
 */
export function landingMove(start: FrameBox, now: FrameBox, camera: VideoCamera, videoWidth: number, videoHeight: number): LayerMove {
  const pixel = start.width / videoWidth;
  const middleX = start.left + pixel * videoWidth * HALF;
  const middleY = start.top + pixel * videoHeight * HALF;
  // Inside `start`: P' = zoom * P + (1 - zoom) * middle + pixel * shift.
  const cameraX = (1 - camera.zoom) * middleX + pixel * camera.shift[0];
  const cameraY = (1 - camera.zoom) * middleY + pixel * camera.shift[1];
  // Then the growth from `start` to `now`.
  const grow = moveBetween(start, now);
  return { scale: grow.scale * camera.zoom, x: grow.scale * cameraX + grow.x, y: grow.scale * cameraY + grow.y };
}

/**
 * The clip's camera as a CSS transform for something laid on the clip's first frame, drawn `pixel` CSS pixels per
 * video pixel, its transform-origin at the frame's middle: it stays on the same spot of the picture as the clip walks in.
 */
export function cameraTransform(camera: VideoCamera, pixel: number): string {
  const [x, y] = camera.shift;
  return `translate(${x * pixel}px, ${y * pixel}px) scale(${camera.zoom})`;
}

/**
 * Points in the grounds picture (garden pixels) on the clip's first frame (video pixels), which is laid on the
 * gate-closed picture at `onGate` (its corner, gate pixels, and gate pixels per video pixel).
 */
export function gardenToVideo(
  points: readonly ImagePoint[], doorway: Doorway, alignment: GardenAlignment, onGate: { readonly scale: number; readonly offset: ImagePoint },
): ImagePoint[] {
  return points.map((point) => {
    const [x, y] = fromGardenPixel(point, doorway, alignment);
    return [(x - onGate.offset[0]) / onGate.scale, (y - onGate.offset[1]) / onGate.scale] as const;
  });
}
