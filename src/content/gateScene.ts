// The landing gate's two pictures and everything measured from them, in source-image pixels.
import type { Doorway, GardenAlignment, GateImage, ImageAnchor, ImageBox, PalmGroup, SwayRegion } from "@/types/gate";

/** The gate with its doors closed (2880 x 1920). The wall, ring and door halves on screen are cut from this picture. */
export const gateClosedImage: GateImage = { src: "/images/landing/gate-closed.png", width: 2880, height: 1920 };

/**
 * The same gate from closer in, doors swung open onto the garden and its signpost (3072 x 2048, served as it is:
 * no recompression, no downscaling). It has no doors painted in its opening, so the swinging halves are the only
 * doors. Every garden measurement is in this picture's pixels.
 */
export const gardenOpenImage: GateImage = { src: "/images/landing/garden-open.png", width: 3072, height: 2048 };

/**
 * How thick the doors are (gate-closed pixels): their edge shows as they swing open. Seen on the open doors in
 * garden-open (about 32 px there, 1.47x larger).
 */
export const doorThickness = 22;

/**
 * The doors' outer edge in gate-closed: a slightly tall ellipse, measured at the rim on the left, right, top and
 * bottom. The seam is the middle of the glowing gap between the doors.
 */
export const doorway: Doorway = { centre: [1432, 1052], radius: [444, 457], seamX: 1433 };

/**
 * Found by matching the stone ring in both pictures, then checked on screen: garden-open is gate-closed
 * scaled 1.4744x about the door's centre and moved 125.5 px right and 39.5 px up.
 */
export const gardenAlignment: GardenAlignment = { scale: 1.4744, offset: [125.5, -39.5] };

/**
 * The hole in the wall is cut this much larger than the doors (share of the radius), so no rim of the closed
 * doors stays painted on the ring once they swing away. The door halves are cut larger still, so they always
 * fill the hole; the wall hides their outer edge.
 */
export const holeMargin = 0.008;
export const doorMargin = 0.02;
/** The two door halves overlap by this much at the seam (gate-closed pixels), so no hairline shows between them. */
export const seamOverlap = 2;

/**
 * The light painted along the doors' seam in gate-closed is near-white about 30 px either side of it. On request it
 * is softened on screen (the picture is untouched): each door half lays the wood's colour over its seam edge,
 * strongest at the seam (`strength`, 0 to 1) and gone `halfWidth` gate-closed pixels away, so a warm glow stays.
 */
export const seamGlow = { halfWidth: 36, strength: 0.6 } as const;

/**
 * The stone ring's outer edge in gate-closed, from the top of its arch to the foot of its two bases. The camera
 * stops with all of it on screen.
 */
export const stoneRing: ImageBox = { x: 865, y: 482, width: 1136, height: 1066 };

/** Where the screen is centred on a narrow or wide screen (gate-closed pixels): the doorway. */
export const gateFocus = doorway.centre;

/**
 * The lowest row that must stay on screen (gate-closed pixels): just below the plaque and the doorstep. Above it the
 * picture shows from its top edge, so the sky above the headline is never cropped.
 */
export const gateKeepBottomY = 1560;

/** The headline, written into the sky above the stone ring. */
export const gateHeadlineAnchor: ImageAnchor = { centre: [1432, 330], fontSize: 92 };

/** The "Karibu ndani" plaque, on the lower half of the doors. */
export const gatePlaqueAnchor: ImageAnchor = { centre: [1432, 1330], width: 560, height: 118, fontSize: 64 };

/**
 * Distant foliage and bunting seen through the doorway (garden-open pixels). Each is a soft oval that keeps clear
 * of the signpost, the open doors, the stone ring and the near grass, so only these move.
 */
export const swayRegions: readonly SwayRegion[] = [
  { name: "tall tree", centre: [1560, 740], radius: [110, 160], amplitude: 4, periodSeconds: 7.6 },
  { name: "left trees", centre: [1340, 820], radius: [90, 80], amplitude: 3.5, periodSeconds: 8.8 },
  { name: "bunting", centre: [1500, 930], radius: [120, 30], amplitude: 3, periodSeconds: 6.4 },
];

/**
 * The four palms above the wall in gate-closed, measured on the picture: two on the left, two on the right. Each
 * leans from the foot of its trunk; the fronds move most. The wall, the ring and the oaks stay still.
 */
export const palmGroups: readonly PalmGroup[] = [
  {
    name: "left palms",
    box: { x: 0, y: 60, width: 620, height: 640 },
    palms: [
      {
        name: "left tall palm", base: [160, 685], topY: 170, maskCentre: [165, 400], maskRadius: [215, 330],
        amplitudeDegrees: 2.6, periodSeconds: 6.8, phase: 0,
      },
      {
        name: "left short palm", base: [380, 680], topY: 360, maskCentre: [385, 510], maskRadius: [140, 215],
        amplitudeDegrees: 2.2, periodSeconds: 5.4, phase: 0.37,
      },
    ],
  },
  {
    name: "right palms",
    box: { x: 2380, y: 170, width: 500, height: 530 },
    palms: [
      {
        name: "right tall palm", base: [2680, 680], topY: 270, maskCentre: [2685, 460], maskRadius: [175, 270],
        amplitudeDegrees: 2.8, periodSeconds: 7.6, phase: 0.62,
      },
      {
        name: "right short palm", base: [2520, 680], topY: 480, maskCentre: [2520, 575], maskRadius: [120, 150],
        amplitudeDegrees: 2, periodSeconds: 5.9, phase: 0.15,
      },
    ],
  },
];
