// Maths for the finished walk video: which one suits a screen, and how it lies exactly over the landing's picture at
// first. Pure: no DOM.
import type { WalkVideo } from "@/types/karibuNdani";

/** A box on screen, CSS pixels. */
type Box = { readonly left: number; readonly top: number; readonly width: number; readonly height: number };

/** The first video made for a screen of this shape. */
export function walkVideoFor(videos: readonly WalkVideo[], screenWidth: number, screenHeight: number): WalkVideo {
  const shape = screenWidth / screenHeight;
  return videos.find(({ upTo }) => shape <= upTo) ?? videos[videos.length - 1];
}

/** Where the video's first frame lies on screen, given the landing's gate picture as drawn (`gate`, `gateWidth` pixels wide). */
export function firstFrameBox({ view, width, height }: WalkVideo, gate: Box, gateWidth: number): Box {
  const pixel = gate.width / gateWidth;
  const across = view.width * pixel;
  return { left: gate.left + view.left * pixel, top: gate.top + view.top * pixel, width: across, height: (across * height) / width };
}

/** The transform (origin at the top-left corner) that moves something drawn in box `drawn` onto box `to`. */
export const transformOnto = (drawn: Box, to: Box): string =>
  `translate(${to.left - drawn.left}px, ${to.top - drawn.top}px) scale(${to.width / drawn.width})`;

/** Whether `box` leaves nothing of the screen uncovered. */
export const coversScreen = ({ left, top, width, height }: Box, screenWidth: number, screenHeight: number): boolean =>
  left <= 0 && top <= 0 && left + width >= screenWidth && top + height >= screenHeight;
