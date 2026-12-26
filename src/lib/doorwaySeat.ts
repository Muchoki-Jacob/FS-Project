// Works out where a card stands inside the opening between the open doors, in screen pixels.
import type { ImageBox } from "@/types/gate";

export type Seat = { readonly centreX: number; readonly bottom: number; readonly width: number };

/** The card's share of the opening's width: the rest is the clear gap beside each door. */
const SHARE_OF_OPENING = 0.78;
/** Never wider than this (px), nor so narrow that it is under 44 px tall to tap. */
const WIDEST = 192;
const NARROWEST = 119;
/** The clear gap below the card, as a share of the screen's height: to the doorstep, or to the screen's edge. */
const GAP_BELOW = 0.035;

/** `picture`: the garden picture as drawn on screen; `opening`: the way between the doors, in the picture's own pixels. */
export function doorwaySeat(picture: DOMRect, size: { width: number }, opening: ImageBox, screenHeight: number): Seat {
  const scale = picture.width / size.width;
  const floor = picture.top + (opening.y + opening.height) * scale;
  return {
    centreX: picture.left + (opening.x + opening.width / 2) * scale,
    bottom: Math.min(floor, screenHeight) - GAP_BELOW * screenHeight,
    width: Math.max(NARROWEST, Math.min(WIDEST, opening.width * scale * SHARE_OF_OPENING)),
  };
}
