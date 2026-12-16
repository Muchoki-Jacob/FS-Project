// Pure maths for the landing camera: where it stops, a few steps back from the open gate.
import type { Doorway, GateImage, ImageBox } from "@/types/gate";

const PERCENT = 100;
const HALF = 0.5;
const BOTH_SIDES = 2;

/** The doorway as shares (0 to 1) of the stage's width and height. */
export type DoorwayShare = { readonly centreX: number; readonly centreY: number; readonly radiusX: number; readonly radiusY: number };

/** A box as shares (0 to 1) of the stage's width and height. */
export type ShareBox = { readonly left: number; readonly top: number; readonly width: number; readonly height: number };

/** Where the camera ends: scaled about the doorway's centre, then moved (a share of the stage's own size). */
export type CameraEnd = { readonly scale: number; readonly xPercent: number; readonly yPercent: number };

/** A box on screen, in CSS pixels. */
export type ScreenBox = { readonly left: number; readonly top: number; readonly width: number; readonly height: number };

/** How the open gate is framed when the camera stops (shares of the screen). See GATE_END_SCALE. */
export type EndFraming = { readonly openingHeight: number; readonly minWall: number; readonly minWallNarrow: number };

export function doorwayShareOf({ centre: [x, y], radius: [rx, ry] }: Doorway, image: GateImage): DoorwayShare {
  return { centreX: x / image.width, centreY: y / image.height, radiusX: rx / image.width, radiusY: ry / image.height };
}

export function shareBoxOf({ x, y, width, height }: ImageBox, image: GateImage): ShareBox {
  return { left: x / image.width, top: y / image.height, width: width / image.width, height: height / image.height };
}

/**
 * The stop in front of the open gate. The round opening fills `openingHeight` of the screen's height, unless that
 * would leave less than `minWall` of the screen beside it; the whole stone ring always fits with at least
 * `minWallNarrow` to spare (on a narrow phone the camera may pull back to show it). The ring is centred on screen.
 * `stage` is the stage's box on screen before the camera moves.
 */
export function standBackEnd(stage: ScreenBox, screen: { width: number; height: number }, door: DoorwayShare, ring: ShareBox, framing: EndFraming): CameraEnd {
  const { width: W, height: H } = screen;
  const openingWidth = BOTH_SIDES * door.radiusX * stage.width;
  const openingHeight = BOTH_SIDES * door.radiusY * stage.height;
  const wallRoom = 1 - BOTH_SIDES * framing.minWall;
  const ringRoom = 1 - BOTH_SIDES * framing.minWallNarrow;
  const scale = Math.min(
    (framing.openingHeight * H) / openingHeight,
    (wallRoom * W) / openingWidth,
    (wallRoom * H) / openingHeight,
    (ringRoom * W) / (ring.width * stage.width),
    (ringRoom * H) / (ring.height * stage.height),
  );
  // Scaling turns about the doorway's centre; the move then brings the ring's centre to the screen's centre.
  const doorX = stage.left + door.centreX * stage.width;
  const doorY = stage.top + door.centreY * stage.height;
  const ringX = stage.left + (ring.left + ring.width * HALF) * stage.width;
  const ringY = stage.top + (ring.top + ring.height * HALF) * stage.height;
  return {
    scale,
    xPercent: ((W * HALF - doorX - scale * (ringX - doorX)) / stage.width) * PERCENT,
    yPercent: ((H * HALF - doorY - scale * (ringY - doorY)) / stage.height) * PERCENT,
  };
}
