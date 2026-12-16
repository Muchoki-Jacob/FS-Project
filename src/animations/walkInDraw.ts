// Draws a walk-in frame: moves the landing's whole layer (the same gate and garden the visitor was looking at) and
// the tents picture with transforms, and sets the dusk over the lawn. See walkInFrame.ts for the maths.
import { DUSK_DIM_STRENGTH, DUSK_TINT_STRENGTH } from "@/content/walkIn";
import { walkInFrameAt, type WalkFrame, type WalkPlan } from "./walkInFrame";

/** The walk-in stage's parts, found by the stage component. */
export type WalkInStageParts = {
  /** The tents picture's box: it starts as a small, soft-edged patch over the blurred tents and grows to the screen. */
  readonly tents: HTMLElement;
  /** Over the lawn only (under the tents): a dusk tint and a gentle dimming. */
  readonly duskTint: HTMLElement;
  readonly duskDim: HTMLElement;
  readonly vignette: HTMLElement;
};

/** The landing's whole view, moved as the camera, and the parts of it in the wall's plane (wall, doors, palms). */
export type LandingParts = { readonly layer: HTMLElement; readonly wallParts: readonly HTMLElement[] };

const PERCENT = 100;
const PIXEL_DIGITS = 1;
const SCALE_DIGITS = 5;
const END = 1;

const move = (x: number, y: number, scale: number) =>
  `translate3d(${x.toFixed(PIXEL_DIGITS)}px, ${y.toFixed(PIXEL_DIGITS)}px, 0) scale(${scale.toFixed(SCALE_DIGITS)})`;

/** A soft edge on all four sides of the tents picture, `share` of its size deep. */
function softEdgeMask(share: number): string {
  if (share <= 0) return "none";
  const edge = share * PERCENT;
  const ramp = (direction: string) => `linear-gradient(to ${direction}, transparent, black ${edge}%, black ${PERCENT - edge}%, transparent)`;
  return `${ramp("right")}, ${ramp("bottom")}`;
}

/** Gives the tents picture its size at the end of the walk, so it is drawn sharp there (scale 1). */
export function sizeWalkInStage(parts: WalkInStageParts, { layer }: LandingParts, plan: WalkPlan): number {
  const { tents } = walkInFrameAt(plan, END);
  parts.tents.style.width = `${tents.width}px`;
  parts.tents.style.height = `${tents.height}px`;
  parts.tents.style.transformOrigin = "0 0";
  layer.style.transformOrigin = "0 0";
  return tents.width;
}

export function drawWalkInFrame(parts: WalkInStageParts, landingParts: LandingParts, frame: WalkFrame, tentsWidth: number): void {
  const { landing, tents } = frame;
  landingParts.layer.style.transform = move(landing.x, landing.y, landing.scale);
  // Hidden only once they are out of frame on every side, so nothing visibly changes.
  for (const part of landingParts.wallParts) part.style.visibility = frame.pastWall ? "hidden" : "";
  parts.tents.style.transform = move(tents.left, tents.top, tents.width / tentsWidth);
  parts.tents.style.opacity = String(frame.tentsOpacity);
  parts.tents.style.visibility = frame.tentsOpacity > 0 ? "visible" : "hidden";
  const mask = softEdgeMask(frame.tentsSoftEdge);
  parts.tents.style.maskImage = mask;
  parts.tents.style.webkitMaskImage = mask;
  parts.duskTint.style.opacity = String(frame.dusk * DUSK_TINT_STRENGTH);
  parts.duskDim.style.opacity = String(frame.dusk * DUSK_DIM_STRENGTH);
  parts.vignette.style.opacity = String(frame.dusk);
}

/** Puts the landing back exactly as it was (the walk scrubbed back to its start, or left). */
export function clearWalkIn({ layer, wallParts }: LandingParts): void {
  layer.style.transform = "";
  layer.style.transformOrigin = "";
  for (const part of wallParts) part.style.visibility = "";
}
