// Shared shapes for the photographic gate: image measurements, wind settings and the opening's motion.
import type { IUniform } from "three";
import type { Vec3 } from "./scene";

/** A point in the gate image, in source-image pixels from its top-left corner: [x, y]. */
export type ImagePoint = readonly [x: number, y: number];

/** A rectangle in the gate image, in source-image pixels. */
export type ImageRect = {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
};

/** One door cut out of the image as its own layer, so it can swing on its hinge. */
export type DoorCutout = {
  /** Which way the door swings: a left door hinges on its left edge. */
  readonly side: "left" | "right";
  /** The x of the hinge line (the door's outer edge). */
  readonly hingeX: number;
  /** The door's outline, clockwise from the top hinge corner. */
  readonly outline: readonly ImagePoint[];
};

/** Where a piece of live text or a button sits over the image. */
export type ImageAnchor = {
  readonly centre: ImagePoint;
  /** Size in source-image pixels; the live element scales with the image. */
  readonly width?: number;
  readonly height?: number;
  readonly fontSize: number;
};

/** How the image is placed on screen: screen = offset + imagePixel * scale (CSS pixels). */
export type ImageFit = {
  readonly scale: number;
  readonly left: number;
  readonly top: number;
};

/** An oval of the image that moves in the wind. */
export type WindRegion = {
  readonly name: string;
  readonly centre: ImagePoint;
  readonly radius: ImagePoint;
  /** Share of the radius (0 to 1) over which the region fades out, so there is no seam. */
  readonly feather: number;
  /** 1 = full wind strength. */
  readonly strength: number;
  /** Movement grows from 0 at this y (the still base) to full at topY (the tips). */
  readonly baseY: number;
  readonly topY: number;
  /** Only warm pixels move (golden grass, petals, sky), so green lawn and leaves stay still. */
  readonly warmOnly: boolean;
  /** Pixels next to dark ones never move (keeps the fence still behind flowers). */
  readonly awayFromDark: boolean;
};

/** A rectangle of the image that must never move (doors, fence posts, path, text). */
export type StillRegion = {
  readonly name: string;
  readonly rect: ImageRect;
  /** Soft edge width, in source-image pixels. */
  readonly feather: number;
};

/** The live values of the gate sequence, written by the gate timeline and read by the 3D layers each frame. */
export type GateMotion = {
  /** 1 = the closed gate's wind at full strength, 0 = still. */
  windAmount: number;
  doorSwingRadians: number;
  /** 0 = camera at rest at the gate, 1 = through the doorway and standing inside the grounds. */
  cameraPush: number;
  /** 0 = just inside, 1 = walked on toward the big screen. */
  walk: number;
  /** A slight vertical float of the camera while walking, in world units (gate-picture pixels). */
  sway: number;
  /** 1 = gate and grounds fully shown, 0 = faded away to the Arrival chapter. */
  opacity: number;
};

/**
 * Wind for a shader: GLSL defining `vec2 windShift(sampler2D image, vec2 imagePx)` (how far to shift
 * the lookup, in image pixels) and `vec2 windMaskDebug(sampler2D image, vec2 imagePx)` (how free to
 * move, how firmly held still), plus the uniforms they read.
 */
export type WindDriver = {
  readonly glsl: string;
  readonly uniforms: Record<string, IUniform>;
  /**
   * Moves the wind on by one frame and writes the new time into `target`: the uniforms of the material
   * actually drawing (React Three Fiber copies the uniforms object it is given, so the originals go stale).
   */
  step(deltaSeconds: number, target: Record<string, IUniform>): void;
};

/** The picnic ground picture that stands behind the doors, in its own source-image pixels. */
export type GroundsImage = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  /** The row (px from the top) of the horizon in this picture. */
  readonly horizonY: number;
  /** The column (px from the left) the path and the big screen are centred on. */
  readonly axisX: number;
};

/** Hand-tuned lining up of the grounds behind the doors. */
export type GroundsAlignment = {
  /** Up (negative) or down (positive), in gate-picture pixels as seen through the open doors. */
  readonly offsetY: number;
  /** Multiple of the smallest size that covers everything the camera sees. */
  readonly scale: number;
};

/** Everything the 3D gate needs to know about its pictures, measured in source-image pixels. */
export type GateSceneData = {
  readonly imageSrc: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly doors: readonly DoorCutout[];
  readonly doorwayOutline: readonly ImagePoint[];
  readonly doorwayCentre: ImagePoint;
  readonly grounds: GroundsImage;
  readonly groundsAlignment: GroundsAlignment;
  /** The gate picture's horizon row, which is the camera's fixed eye level. */
  readonly gateHorizonY: number;
  /** How far behind the gate the grounds stand, as a multiple of the camera's distance from the gate. */
  readonly groundsDepth: number;
  /** How far past the gate the camera stops inside, as a share of groundsDepth. */
  readonly insidePastGate: number;
  /** How much larger than strictly needed the grounds are drawn, so no edge ever shows. */
  readonly groundsMargin: number;
  /** Doors swing open to this angle, in radians. */
  readonly doorsOpenRadians: number;
  /** Share (0 to 1) of the way to the big screen that "Walk In" covers. */
  readonly walkInShare: number;
};

/** Where the gate camera stands at each step, and where the grounds picture stands (world units). */
export type GateCameraPath = {
  readonly fieldOfViewDegrees: number;
  /** At the gate. All three camera spots share one height (the eye level) and one column: only the distance changes. */
  readonly rest: Vec3;
  /** Through the doorway: the grounds fill the screen. */
  readonly inside: Vec3;
  /** After "Walk In": closer to the big screen. */
  readonly walked: Vec3;
  /**
   * Off-axis lens: how far (as a share of the screen's width and height) the middle of the screen sits
   * above and to the right of the camera's line of sight. It frames the gate picture as fitted while the
   * line of sight stays on the horizon, so the horizon never moves on screen as the camera goes forward.
   */
  readonly lensShift: { readonly x: number; readonly y: number };
  readonly grounds: { readonly centre: Vec3; readonly width: number; readonly height: number };
};
