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
export type EndFraming = {
  readonly openingHeight: number;
  readonly minWall: number;
  readonly minWallNarrow: number;
  readonly belowText: number;
};

export function doorwayShareOf({ centre: [x, y], radius: [rx, ry] }: Doorway, image: GateImage): DoorwayShare {
  return { centreX: x / image.width, centreY: y / image.height, radiusX: rx / image.width, radiusY: ry / image.height };
}

export function shareBoxOf({ x, y, width, height }: ImageBox, image: GateImage): ShareBox {
  return { left: x / image.width, top: y / image.height, width: width / image.width, height: height / image.height };
}

/**
 * The stop in front of the open gate. The round opening fills `openingHeight` of the screen's height, unless that
 * would leave less than `minWall` of the screen beside it; the whole stone ring fits with at least `minWallNarrow`
 * to spare. The ring also sits below `textBottom` (the brand text's lower edge on screen, in CSS pixels), with
 * `belowText` of the screen's height of clear sky between: it is centred across the screen and in the room left
 * below the text. The camera never pulls back past the picture's edges (no bare colour beside it), except on a
 * narrow phone, where the ring's width needs it; if the ring is then too tall for the room, its arch still starts
 * below the text and only its base runs off the bottom. `stage` is the stage's box on screen before the camera moves.
 */
export function standBackEnd(
  stage: ScreenBox,
  screen: { width: number; height: number },
  door: DoorwayShare,
  ring: ShareBox,
  framing: EndFraming,
  textBottom: number,
): CameraEnd {
  const { width: W, height: H } = screen;
  const roomTop = textBottom + framing.belowText * H;
  const roomBottom = H * (1 - framing.minWallNarrow);
  const openingWidth = BOTH_SIDES * door.radiusX * stage.width;
  const openingHeight = BOTH_SIDES * door.radiusY * stage.height;
  const wallRoom = 1 - BOTH_SIDES * framing.minWall;
  const ringRoom = 1 - BOTH_SIDES * framing.minWallNarrow;
  const ringWidthFit = (ringRoom * W) / (ring.width * stage.width);
  const framed = Math.min(
    (framing.openingHeight * H) / openingHeight,
    (wallRoom * W) / openingWidth,
    (wallRoom * H) / openingHeight,
    ringWidthFit,
    (roomBottom - roomTop) / (ring.height * stage.height),
  );
  // The least scale at which the picture still covers the screen.
  const covering = Math.max(W / stage.width, H / stage.height);
  const scale = Math.max(framed, Math.min(covering, ringWidthFit));

  // Scaling turns about the doorway's centre; the move then places the ring.
  const doorX = stage.left + door.centreX * stage.width;
  const doorY = stage.top + door.centreY * stage.height;
  const scaled = (at: number, about: number) => about + scale * (at - about);
  const ringX = stage.left + (ring.left + ring.width * HALF) * stage.width;
  const ringTop = stage.top + ring.top * stage.height;
  const ringHeight = scale * ring.height * stage.height;
  const wantedTop = ringHeight <= roomBottom - roomTop ? (roomTop + roomBottom - ringHeight) * HALF : roomTop;
  const x = keepCovering(W * HALF - scaled(ringX, doorX), scaled(stage.left, doorX), scale * stage.width, W);
  const y = keepCovering(wantedTop - scaled(ringTop, doorY), scaled(stage.top, doorY), scale * stage.height, H);
  return { scale, xPercent: (x / stage.width) * PERCENT, yPercent: (y / stage.height) * PERCENT };
}

// A move along one axis, limited so the picture (starting at `start`, `size` long once scaled) still covers the
// screen's `length`; when it is too small to cover, the move is kept as wanted.
function keepCovering(move: number, start: number, size: number, length: number): number {
  if (size < length) return move;
  return Math.min(-start, Math.max(length - size - start, move));
}
