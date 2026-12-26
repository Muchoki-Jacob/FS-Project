// Pure maths for the landing stage: turns the gate's measurements into CSS positions, as percentages of the stage.
import type { Doorway, GardenAlignment, GateImage, ImagePoint, PalmGroup, SwayRegion } from "@/types/gate";
import { layoutDoor, type DoorLayout, type DoorMeasurements } from "./doorLayout";
import { percent, percentBox, type PercentBox } from "./percentBox";
import { shapeInPicture, type ShapeInPicture } from "./polygonClip";

const PERCENT = 100;
/** Where the wall's hole turns from see-through to solid (share of its radius): a soft edge of about 1 px. */
const HOLE_EDGE_START = 99.6;

/** Measurements needed to lay out the stage, all from content/gateScene.ts. */
export type GateMeasurements = DoorMeasurements & {
  readonly garden: GateImage;
  readonly alignment: GardenAlignment;
  /** Share of the radius by which the wall's hole is cut larger than the doorway. */
  readonly holeMargin: number;
  readonly swayRegions: readonly SwayRegion[];
  readonly palmGroups: readonly PalmGroup[];
  /** The open doors painted in the garden picture (garden pixels), lifted to the closed doors' brightness. */
  readonly paintedDoors: readonly (readonly ImagePoint[])[];
};

/** A patch of the garden picture, drawn over itself where it sways. */
export type SwayPatch = { readonly box: PercentBox; readonly backgroundSize: string; readonly backgroundPosition: string };

/** Everything the stage needs to place its layers, as CSS values. */
export type GateStageLayout = {
  /** The garden picture, lined up behind the doorway (a share of the stage). */
  readonly gardenBox: PercentBox;
  /** A mask that cuts the doorway out of the wall. */
  readonly holeMask: string;
  readonly leftDoor: DoorLayout;
  readonly rightDoor: DoorLayout;
  /** The middle of the doorway (CSS transform-origin and perspective-origin). */
  readonly doorwayCentre: string;
  /** The same point inside the garden's own box, where the garden grows from (parallax). */
  readonly gardenOrigin: string;
  readonly swayPatches: readonly SwayPatch[];
  /** Where each palm group's canvas lies over the wall picture (a share of the stage). */
  readonly palmBoxes: readonly PercentBox[];
  /** The painted open doors' outlines inside the garden's box. */
  readonly doorLifts: readonly ShapeInPicture[];
};

const point = (x: number, y: number, image: GateImage) => `${percent(x / image.width)} ${percent(y / image.height)}`;

/** A gate-closed pixel's place in the garden picture. */
export function toGardenPixel([x, y]: ImagePoint, doorway: Doorway, alignment: GardenAlignment): ImagePoint {
  const [cx, cy] = doorway.centre;
  const { scale, offset } = alignment;
  return [scale * (x - cx) + cx + offset[0], scale * (y - cy) + cy + offset[1]];
}

/** A garden pixel's place in the gate-closed picture (the inverse of toGardenPixel). */
export function fromGardenPixel([x, y]: ImagePoint, doorway: Doorway, alignment: GardenAlignment): ImagePoint {
  const [cx, cy] = doorway.centre;
  const { scale, offset } = alignment;
  return [(x - cx - offset[0]) / scale + cx, (y - cy - offset[1]) / scale + cy];
}

// The garden picture's corner and size, in gate-closed pixels (the inverse of toGardenPixel).
function gardenBoxOf({ closed, garden, doorway, alignment }: GateMeasurements): PercentBox {
  const [cx, cy] = doorway.centre;
  const { scale, offset } = alignment;
  const x = (-cx - offset[0]) / scale + cx;
  const y = (-cy - offset[1]) / scale + cy;
  return percentBox(x, y, garden.width / scale, garden.height / scale, closed.width, closed.height);
}

function holeMaskOf({ closed, doorway, holeMargin }: GateMeasurements): string {
  const [cx, cy] = doorway.centre;
  const [rx, ry] = doorway.radius.map((r) => r * (1 + holeMargin));
  const size = `${percent(rx / closed.width)} ${percent(ry / closed.height)}`;
  // A mask only reads opacity; the token colour is just "solid".
  return `radial-gradient(ellipse ${size} at ${point(cx, cy, closed)}, transparent ${HOLE_EDGE_START}%, var(--color-ink) ${PERCENT}%)`;
}

// A patch's own bit of the garden picture, as a CSS background.
function swayPatchOf({ centre: [cx, cy], radius: [rx, ry] }: SwayRegion, garden: GateImage): SwayPatch {
  const width = 2 * rx;
  const height = 2 * ry;
  return {
    box: percentBox(cx - rx, cy - ry, width, height, garden.width, garden.height),
    backgroundSize: `${percent(garden.width / width)} ${percent(garden.height / height)}`,
    backgroundPosition: `${percent((cx - rx) / (garden.width - width))} ${percent((cy - ry) / (garden.height - height))}`,
  };
}

export function layoutGateStage(m: GateMeasurements): GateStageLayout {
  const [cx, cy] = m.doorway.centre;
  return {
    gardenBox: gardenBoxOf(m),
    holeMask: holeMaskOf(m),
    leftDoor: layoutDoor("left", m),
    rightDoor: layoutDoor("right", m),
    doorwayCentre: point(cx, cy, m.closed),
    gardenOrigin: point(...toGardenPixel(m.doorway.centre, m.doorway, m.alignment), m.garden),
    swayPatches: m.swayRegions.map((region) => swayPatchOf(region, m.garden)),
    palmBoxes: m.palmGroups.map(({ box: { x, y, width, height } }) => percentBox(x, y, width, height, m.closed.width, m.closed.height)),
    doorLifts: m.paintedDoors.map((door) => shapeInPicture(door, m.garden.width, m.garden.height)),
  };
}
