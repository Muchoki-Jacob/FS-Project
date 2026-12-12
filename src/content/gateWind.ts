// Wind in the gate image: which parts sway, which must stay still, and every wind number, in one place to tune.
// Positions are in source-image pixels of public/images/gate-scene.png.
import type { StillRegion, WindRegion } from "@/types/gate";

/** Set to true to tint the moving areas red (brighter = moves more) and the still areas blue, for tuning. */
export const SHOW_WIND_MASK = false;

/** Ovals that sway. Movement grows with height inside each, from still at baseY to strongest at topY. */
export const windRegions: readonly WindRegion[] = [
  // Palms: trunk bases (hidden behind the fence) stay still and the frond tips move most.
  { name: "left palm", centre: [150, 135], radius: [180, 175], feather: 0.35, strength: 1, baseY: 265, topY: 15, warmOnly: false, awayFromDark: false },
  { name: "right palm", centre: [880, 130], radius: [210, 175], feather: 0.35, strength: 1, baseY: 260, topY: 15, warmOnly: false, awayFromDark: false },
  // Tall foreground grass: rooted at the bottom edge, tips sway. Only the golden blades move, never the green lawn.
  { name: "left grass", centre: [130, 620], radius: [245, 150], feather: 0.3, strength: 0.9, baseY: 700, topY: 470, warmOnly: true, awayFromDark: false },
  { name: "right grass", centre: [920, 615], radius: [250, 160], feather: 0.3, strength: 0.9, baseY: 700, topY: 450, warmOnly: true, awayFromDark: false },
  // Flowers in front of the fence: a light touch, only the warm petals, and never beside the dark fence.
  { name: "left flowers", centre: [190, 390], radius: [215, 120], feather: 0.3, strength: 0.35, baseY: 505, topY: 280, warmOnly: true, awayFromDark: true },
  { name: "right flowers", centre: [860, 390], radius: [215, 120], feather: 0.3, strength: 0.35, baseY: 505, topY: 280, warmOnly: true, awayFromDark: true },
];

/** Rectangles that never move, even where a wind oval overlaps them. (The live text is HTML, so it never moves.) */
export const stillRegions: readonly StillRegion[] = [
  { name: "doors and posts", rect: { x: 375, y: 165, width: 300, height: 360 }, feather: 12 },
  { name: "ground and path", rect: { x: 370, y: 500, width: 330, height: 207 }, feather: 30 },
];

export const windSettings = {
  /** Largest sway of the slow main wave, in screen pixels when the image fills a 1080-pixel-tall window. */
  mainShiftAt1080p: 2.2,
  /** Extra sway a gust adds on top, at its peak. */
  gustShiftAt1080p: 1.2,
  /** The main wave: one slow sway about every 4 seconds (radians per second). */
  mainSpeed: 1.6,
  /** Gusts: quicker flutter, arriving now and then. */
  gustSpeed: 4.3,
  gustRate: 0.37,
  /** How much of each gust cycle is calm (0 to 1): higher means rarer gusts. */
  gustCalmShare: 0.55,
  /** How fast the wave travels across the image (radians per image pixel), so neighbours lag each other. */
  waveTravel: 0.012,
  /** The wind blows mostly sideways, with a little lift. */
  direction: [1, 0.25] as const,
  /** Movement grows with height on this curve: above 1, the top moves much more than the middle. */
  heightCurve: 1.6,
  /**
   * awayFromDark regions: a pixel stays still if it, or any neighbour within reach of the sway, is dimmer
   * than dimBelow (fence, even backlit mid-brown pickets, and shadow; brightness is the strongest colour channel, 0 to 1). Fully free from brightAt.
   */
  dimBelow: 0.5,
  brightAt: 0.65,
  /** warmOnly regions: warmth is red minus green (0 to 1). Below warmFrom a pixel stays still (lawn, leaves); free from warmAt. */
  warmFrom: 0.06,
  warmAt: 0.15,
} as const;
