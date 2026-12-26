// The landing gate's two pictures and everything measured from them, in source-image pixels.
import type { Doorway, GardenAlignment, GateImage, ImageAnchor, ImageBox, ImagePoint, PalmGroup, SwayRegion } from "@/types/gate";

/** The gate with its doors closed (2880 x 1920). The wall, ring and door halves on screen are cut from this picture. */
export const gateClosedImage: GateImage = { src: "/images/landing/gate-closed.png", width: 2880, height: 1920 };

/**
 * The same gate from closer in, doors open onto the event grounds: the lawn, the tents and a small arch on the
 * horizon (2000 x 1333, served as delivered). Only its round opening is ever seen, through the wall's hole. Its own
 * doors are painted standing open beside the opening; the swinging halves end their swing over them (see
 * doorsOpenDegrees), so only one pair of doors shows. Every garden measurement is in this picture's pixels.
 */
export const gardenOpenImage: GateImage = { src: "/images/landing/grounds-open.webp", width: 2000, height: 1333 };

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
 * Found by matching the stone ring in both pictures (overlaid, the ring and its bases agree): grounds-open is
 * gate-closed scaled 0.9349x about the door's centre and moved 434 px left and 391 px up.
 */
export const gardenAlignment: GardenAlignment = { scale: 0.9349, offset: [-434, -391.1] };

/**
 * The two doors painted standing open in grounds-open (garden pixels): each face's outline, its round outer rim (an
 * ellipse half, fitted to the rim within a few pixels and kept just inside it) and its straight inner edge where the
 * lit edge of the door begins (the edge itself is already bright, so it is left out). Measured 2026-12-18.
 */
export const paintedOpenDoors: readonly (readonly ImagePoint[])[] = [
  [[754, 379], [698, 410], [668, 441], [646, 472], [630, 503], [617, 534], [608, 565], [600, 597], [595, 628], [592, 659],
    [592, 690], [592, 721], [595, 752], [600, 783], [608, 815], [617, 846], [630, 877], [646, 908], [668, 939], [698, 970], [754, 1001]],
  [[1247, 380], [1301, 410], [1331, 441], [1352, 472], [1369, 503], [1381, 534], [1391, 565], [1398, 596], [1403, 626], [1406, 657],
    [1407, 688], [1406, 719], [1403, 750], [1398, 780], [1391, 811], [1381, 842], [1369, 873], [1352, 904], [1331, 935], [1301, 966], [1247, 996]],
];

/** The way between those two open doors, down to the doorstep (garden pixels): the "Step In" ticket stands in it. */
export const doorOpening: ImageBox = { x: 786, y: 400, width: 430, height: 580 };

/*
 * The painted open doors (in grounds-open and in the clip's first frames) are about 1.46x darker than the closed
 * gate's doors (measured on the pictures: 135/82/36 against 197/120/53, the same hue). On request (2026-12-18) they
 * are lifted back on screen by a colour-dodge of the --color-door-lift token (a grey of 1 - 1/1.46), so the doors
 * the visitor saw opening are the doors that stand open. The pictures are untouched.
 */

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
 * The lowest row that must stay on screen (gate-closed pixels): just below the button and the doorstep. Above it the
 * picture shows from its top edge, so the sky above the headline is never cropped.
 */
export const gateKeepBottomY = 1560;

/** The headline, written into the sky above the stone ring. */
export const gateHeadlineAnchor: ImageAnchor = { centre: [1432, 330], fontSize: 122 };

/** The top of the "Karibu ndani" ticket: just below the doors' handles (on request, 2026-12-22). */
export const gateButtonTop: ImagePoint = [1437, 1178];

/**
 * Patches of the garden picture that sway in the wind (garden pixels). None for now: the grounds seen through the
 * doorway are distant tents and lawn, with no foliage near enough to move.
 */
export const swayRegions: readonly SwayRegion[] = [];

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
