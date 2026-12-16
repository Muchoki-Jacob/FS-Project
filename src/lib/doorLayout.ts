// Pure maths for one door half of the landing gate: its own small box, the picture inside it, its outline and hinge.
import type { DoorSide, Doorway, GateImage } from "@/types/gate";
import { percent, percentBox, type PercentBox } from "./percentBox";

/** Points along the door's curved edge. Enough that the straight segments stay hidden under the wall. */
const ARC_STEPS = 48;
const HALF_TURN_DEGREES = 180;
const QUARTER_TURN_DEGREES = 90;
const DEGREES_TO_RADIANS = Math.PI / HALF_TURN_DEGREES;

export type DoorMeasurements = {
  readonly closed: GateImage;
  readonly doorway: Doorway;
  /** Share of the radius by which the door is cut larger than the doorway (the wall hides the excess). */
  readonly doorMargin: number;
  /** How far past the seam each half reaches (gate-closed pixels), so the halves overlap. */
  readonly seamOverlap: number;
  /** How thick the door is (gate-closed pixels): its edge shows as it swings. */
  readonly doorThickness: number;
  /** How the bright light painted along the seam is softened: its reach (gate-closed pixels) and strength (0 to 1). */
  readonly seamGlow: { readonly halfWidth: number; readonly strength: number };
};

/** One door half, as CSS values. */
export type DoorLayout = {
  /** The door's own box, as a share of the stage: small, so turning it in 3D is cheap. */
  readonly box: PercentBox;
  /** The whole closed-gate picture, placed inside the box so its pixels land exactly where the wall's do. */
  readonly image: PercentBox;
  /** The half-round outline (CSS clip-path), in the box's own percentages. */
  readonly clip: string;
  /** The hinge on the outer edge (CSS transform-origin), in the box's own percentages. */
  readonly hinge: string;
  /** The door's thickness, as a share of the box's width: the edge strip along the seam. */
  readonly edgeWidth: string;
  /** The overlay that softens the seam's painted light: its width (a share of the box) and strength (opacity). */
  readonly seamGlow: { readonly width: string; readonly opacity: number };
};

export function layoutDoor(side: DoorSide, { closed, doorway, doorMargin, seamOverlap, doorThickness, seamGlow }: DoorMeasurements): DoorLayout {
  const [cx, cy] = doorway.centre;
  const [rx, ry] = doorway.radius.map((radius) => radius * (1 + doorMargin));
  const left = side === "left";
  const seamX = left ? doorway.seamX + seamOverlap : doorway.seamX - seamOverlap;
  const boxX = left ? cx - rx : seamX;
  const boxY = cy - ry;
  const boxWidth = left ? seamX - boxX : cx + rx - seamX;
  const boxHeight = 2 * ry;
  const inBox = (x: number, y: number) => `${percent((x - boxX) / boxWidth)} ${percent((y - boxY) / boxHeight)}`;

  // From the top of the seam, round the outer edge to the bottom of the seam.
  const direction = left ? 1 : -1;
  const arc = Array.from({ length: ARC_STEPS + 1 }, (_, i) => {
    const angle = (QUARTER_TURN_DEGREES + (direction * HALF_TURN_DEGREES * i) / ARC_STEPS) * DEGREES_TO_RADIANS;
    return inBox(cx + rx * Math.cos(angle), cy - ry * Math.sin(angle));
  });
  const outline = [inBox(seamX, cy - ry), ...arc, inBox(seamX, cy + ry)];
  const hingeX = left ? cx - doorway.radius[0] : cx + doorway.radius[0];

  return {
    box: percentBox(boxX, boxY, boxWidth, boxHeight, closed.width, closed.height),
    image: percentBox(-boxX, -boxY, closed.width, closed.height, boxWidth, boxHeight),
    clip: `polygon(${outline.join(", ")})`,
    hinge: inBox(hingeX, cy),
    edgeWidth: percent(doorThickness / boxWidth),
    seamGlow: {
      width: percent((seamGlow.halfWidth + seamOverlap) / boxWidth),
      opacity: seamGlow.strength,
    },
  };
}
