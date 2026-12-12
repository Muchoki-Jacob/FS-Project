// The gate image and everything measured from it: where the doors, the live text and the button sit.
// All positions are in source-image pixels (public/images/gate-scene.png is 1057 x 707).
import type { DoorCutout, GroundsImage, ImageAnchor, ImagePoint, ImageRect } from "@/types/gate";

export const gateImage = {
  src: "/images/gate-scene.png",
  width: 1057,
  height: 707,
  /**
   * The picture inside the grey screenshot frame and its rounded corners. Only this part is ever shown.
   * Set it to the whole image (0, 0, 1057, 707) once an export without the frame replaces the file.
   */
  content: { x: 2, y: 15, width: 1048, height: 680 } satisfies ImageRect,
} as const;

/**
 * The picnic ground that stands directly behind the doors (public/images/interior-scene.png, 1536 x 1024).
 * It is part of the same scene: the doors open onto it and the camera travels into it.
 */
export const groundsImage: GroundsImage = {
  src: "/images/interior-scene.png",
  width: 1536,
  height: 1024,
  /** The horizon (the distant ridge meets the sky), measured on the picture: y 427 of 1024. */
  horizonY: 427,
  /** The column the stone path runs along (its far end and its bottom centre), which the visitor walks straight up. */
  axisX: 785,
};

/**
 * The eye level: the horizon seen through the gap between the doors (the distant ridge), y 397 of 707 in
 * public/images/gate-scene.png. The camera stays on this one height for the whole gate sequence.
 */
export const gateHorizonY = 397;

/**
 * How the grounds picture is lined up behind the doors. The picture's horizon is always put on the eye
 * level; these two numbers tune the rest. Change them and look at the doorway to line the ground up.
 */
export const groundsAlignment = {
  /**
   * Moves the grounds up (negative) or down (positive), in gate-picture pixels as seen through the open
   * doors. It also moves the horizon off the eye level, so use it only to line up a ground line.
   */
  offsetY: 0,
  /**
   * Size of the grounds as a multiple of the smallest size that covers everything the camera sees (1 = that
   * smallest size). Never go below 1: gaps would show at the edges.
   */
  scale: 1,
} as const;

/**
 * The grounds stand this many camera-distances behind the gate. Far enough that the camera ends well
 * past the open doors, near enough that the grounds visibly grow as the visitor passes through.
 */
export const groundsDepth = 2.5;
/** The grounds are drawn this much larger than strictly needed, so their edges never show. */
export const groundsMargin = 1.04;
/**
 * Inside, the camera stops this share of the way from the gate to the grounds: well clear of the open
 * doors, while still showing most of the picnic picture.
 */
export const insidePastGate = 0.06;
/** The doors swing away from the visitor until nearly edge-on. */
export const doorsOpenDegrees = 88;
/** "Walk In" walks this share of the way from the inside spot to the grounds (more would enlarge the picture past its sharpness). */
export const walkInShare = 0.33;

/** The two doors, measured from the image. At rest they cover exactly the pixels they were cut from. */
export const gateDoors: readonly DoorCutout[] = [
  {
    side: "left",
    hingeX: 403,
    outline: [
      [403, 192],
      [519, 174],
      [519, 515],
      [403, 509],
    ],
  },
  {
    side: "right",
    hingeX: 647,
    outline: [
      [647, 190],
      [647, 509],
      [534, 515],
      [534, 174],
    ],
  },
];

/** The whole doorway (both doors and the gap between them): what shows the light beyond once they open. */
export const doorwayOutline: readonly ImagePoint[] = [
  [403, 192],
  [519, 174],
  [534, 174],
  [647, 190],
  [647, 509],
  [534, 515],
  [519, 515],
  [403, 509],
];

/** The middle of the doorway: the screen stays centred here, and the camera pushes toward it. */
export const doorwayCentre: ImagePoint = [525, 345];

/**
 * The doors, their fence posts and the headline line above them, plus a margin. This box always stays
 * fully on screen: on very tall phones (or very wide, short windows) the image shrinks until it fits.
 */
export const alwaysVisibleArea: ImageRect = { x: 370, y: 115, width: 310, height: 415 };

/** The live headline, centred in the open sky between the string lights and the door tops. */
export const gateHeadlineAnchor: ImageAnchor = { centre: [526, 150], fontSize: 34 };

/** The live "Come In" plaque, centred over the lower part of the doors. */
export const gatePlaqueAnchor: ImageAnchor = { centre: [526, 423], width: 249, height: 59, fontSize: 30 };
