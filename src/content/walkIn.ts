// The walk-in after "Walk In": one continuous camera walk through the landing's own doorway, across the same lawn to
// the tents as dusk settles. Every number here is in garden-open pixels (the landing's garden picture) unless noted.
import type { ImagePoint } from "@/types/gate";

/** The whole walk-in plays by itself in this many seconds. */
export const WALK_IN_SECONDS = 6;

/** The close-up of the tents at dusk, served as delivered. */
export const tentsDuskImage = { src: "/tour/02-tents-dusk.jpg", width: 1920, height: 1076 } as const;

/**
 * Where tents-dusk lies inside garden-open: the blurred tent row on the left of garden-open's lawn is the same row
 * seen from far off. A tents-dusk pixel maps to garden-open as gardenPoint + scale * (pixel - tentsPoint). Matched by
 * the tents' peaks and the line where they meet the grass (the ground under the second tent).
 */
export const tentsMatch = { tentsPoint: [1031, 620], gardenPoint: [1150, 1070], scale: 0.42 } as const satisfies {
  tentsPoint: ImagePoint;
  gardenPoint: ImagePoint;
  scale: number;
};

/** Once through the doorway, the view keeps inside this share of the doorway's ellipse, so no stone shows. */
export const DOORWAY_CLEARANCE = 0.92;

/**
 * The clear gap between the two open doors at the landing's stop (garden-open x, measured on screen): walking
 * through it, the wall and both doors pass out of frame on every side, like stepping through the doorway. The view
 * keeps this share of the gap's width clear on each side.
 */
export const doorGap = { left: 1088, right: 2031, margin: 0.02 } as const;

/**
 * The walk, as the view's centre at a few moments (0 to 1). The view's width is the widest that fits there, so the
 * walk only ever moves forward. 0 is the landing's own frame (measured on screen). "through" is in the gap between
 * the doors, the wall just gone; from there the walk turns left across the lawn. "tents" is among the tents, where
 * they come sharp; "closeUp" (tents-dusk pixels) is where it stops.
 */
export const walkInPath = {
  through: { at: 0.38, centre: [1480, 1060] as ImagePoint },
  tents: { at: 0.72, centre: [1240, 1040] as ImagePoint },
  closeUp: { centre: [760, 560] as ImagePoint, widthShare: 0.86 },
} as const;

/** The tents come sharp over this stretch of the walk (0 to 1); their soft edge is this share of their size. */
export const TENTS_ARRIVE = [0.54, 0.72] as const;
export const TENTS_SOFT_EDGE = 0.14;

/** Dusk settles over the lawn over this stretch of the walk; its tint and dimming reach these strengths. */
export const DUSK_ARRIVES = [0.12, 0.74] as const;
export const DUSK_TINT_STRENGTH = 0.85;
export const DUSK_DIM_STRENGTH = 0.5;

/** "Karibu ndani" and Continue fade up once the walk is this far along (0 to 1). */
export const WALK_IN_TEXT_AT = 0.96;

/** How quickly the walk catches up with its target, per frame: while scrolling, while playing, and on Skip. */
export const SCROLL_FOLLOW = 0.12;
export const PLAY_FOLLOW = 1.0;
export const SKIP_FOLLOW = 0.12;

/** The walk-in's page section is this many screens tall, so scrolling it scrubs the walk both ways. */
export const WALK_IN_SCROLL_SCREENS = 5;
/** Dragging with a mouse scrolls this many pixels per pixel dragged. */
export const DRAG_SCROLL_RATE = 2;
