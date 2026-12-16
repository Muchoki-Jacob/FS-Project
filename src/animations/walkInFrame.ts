// The walk-in's one take: plans the camera's walk through the landing's doorway to the tents, then turns progress p
// (0 to 1) into where the landing sits on screen, where the tents picture sits and how far dusk has settled.
// Only translate3d and scale move anything; the walk only moves forward, with no sway, shake or bounce.
import {
  DOORWAY_CLEARANCE, doorGap, DUSK_ARRIVES, TENTS_ARRIVE, TENTS_SOFT_EDGE, tentsDuskImage, tentsMatch, walkInPath,
} from "@/content/walkIn";
import { doorway, gardenAlignment, gardenOpenImage } from "@/content/gateScene";
import { toGardenPixel } from "@/lib/gateGeometry";
import { monotoneCurve, type CurveKey } from "@/lib/monotoneCurve";
import {
  screenMoveFor, viewInBox, viewOfScreen, widestInBox, widestInEllipse, type Box, type WalkView,
} from "@/lib/walkInView";
import { rangeProgress } from "./progressMath";
import { smoothstep } from "./easing";

/** Each key's view must be a little narrower than the one before, so the camera always moves forward. */
const FORWARD = 0.97;
const START = 0;
const END = 1;

type Screen = { width: number; height: number };

/** Everything measured once when the walk starts (and again after a resize). */
export type WalkPlan = {
  readonly screen: Screen;
  /** garden-open's box on screen at the landing's last frame (CSS pixels). */
  readonly garden: Box;
  /** tents-dusk's box inside garden-open (garden-open pixels). */
  readonly tents: Box;
  readonly keys: { readonly logWidth: CurveKey[]; readonly cx: CurveKey[]; readonly cy: CurveKey[] };
};

export type WalkFrame = {
  /** The landing's move on screen (origin top left). */
  readonly landing: { x: number; y: number; scale: number };
  /** tents-dusk's box on screen (CSS pixels). */
  readonly tents: Box;
  readonly tentsOpacity: number;
  /** The tents picture's soft edge, as a share of its size (0: none). */
  readonly tentsSoftEdge: number;
  /** How far dusk has settled over the lawn (0 to 1). */
  readonly dusk: number;
  /** The camera is past the wall: the wall and doors are out of frame on every side, so they are hidden. */
  readonly pastWall: boolean;
};

const toGarden = (point: readonly [number, number]) => toGardenPixel(point, doorway, gardenAlignment);

function tentsBoxInGarden(): Box {
  const { tentsPoint, gardenPoint, scale } = tentsMatch;
  return {
    left: gardenPoint[0] - scale * tentsPoint[0],
    top: gardenPoint[1] - scale * tentsPoint[1],
    width: scale * tentsDuskImage.width,
    height: scale * tentsDuskImage.height,
  };
}

/** Plans the walk from the landing's frame as it is on screen now. */
export function planWalkIn(garden: Box, screen: Screen): WalkPlan {
  const tall = screen.height / screen.width;
  const [cx, cy] = toGarden(doorway.centre);
  const [edgeX, edgeY] = toGarden([doorway.centre[0] + doorway.radius[0], doorway.centre[1] + doorway.radius[1]]);
  const inside = { cx, cy, rx: (edgeX - cx) * DOORWAY_CLEARANCE, ry: (edgeY - cy) * DOORWAY_CLEARANCE };
  const tents = tentsBoxInGarden();
  const { through, tents: among, closeUp } = walkInPath;

  const landing = viewOfScreen(garden, gardenOpenImage.width, screen);
  const gapRoom = (doorGap.right - doorGap.left) * doorGap.margin;
  const inGap = 2 * Math.min(through.centre[0] - doorGap.left - gapRoom, doorGap.right - gapRoom - through.centre[0]);
  const pastWidth = Math.min(widestInEllipse(inside, through.centre, tall), inGap, landing.width * FORWARD);
  const past: WalkView = { cx: through.centre[0], cy: through.centre[1], width: pastWidth };
  const amongWidth = Math.min(widestInEllipse(inside, among.centre, tall), widestInBox(tents, among.centre, tall), past.width * FORWARD);
  const amongTents: WalkView = { cx: among.centre[0], cy: among.centre[1], width: amongWidth };
  const closeCentre = [
    tentsMatch.gardenPoint[0] + tentsMatch.scale * (closeUp.centre[0] - tentsMatch.tentsPoint[0]),
    tentsMatch.gardenPoint[1] + tentsMatch.scale * (closeUp.centre[1] - tentsMatch.tentsPoint[1]),
  ] as const;
  const fullWidth = Math.min(tents.width, tents.height / tall);
  const close = viewInBox(tents, closeCentre, Math.min(fullWidth * closeUp.widthShare, amongWidth * FORWARD), tall);

  const views: [number, WalkView][] = [[START, landing], [through.at, past], [among.at, amongTents], [END, close]];
  return {
    screen,
    garden,
    tents,
    keys: {
      logWidth: views.map(([at, view]) => [at, Math.log(view.width)]),
      cx: views.map(([at, view]) => [at, view.cx]),
      cy: views.map(([at, view]) => [at, view.cy]),
    },
  };
}

/** What the screen shows at progress p. */
export function walkInFrameAt(plan: WalkPlan, p: number): WalkFrame {
  const t = smoothstep(p);
  const view: WalkView = {
    cx: monotoneCurve(plan.keys.cx, t),
    cy: monotoneCurve(plan.keys.cy, t),
    width: Math.exp(monotoneCurve(plan.keys.logWidth, t)),
  };
  const landing = screenMoveFor(view, plan.garden, gardenOpenImage.width, plan.screen);
  const perPixel = (plan.garden.width / gardenOpenImage.width) * landing.scale;
  const tents: Box = {
    left: landing.x + landing.scale * plan.garden.left + plan.tents.left * perPixel,
    top: landing.y + landing.scale * plan.garden.top + plan.tents.top * perPixel,
    width: plan.tents.width * perPixel,
    height: plan.tents.height * perPixel,
  };
  return {
    landing,
    tents,
    tentsOpacity: smoothstep(rangeProgress(t, TENTS_ARRIVE[0], TENTS_ARRIVE[1])),
    tentsSoftEdge: TENTS_SOFT_EDGE * (1 - smoothstep(rangeProgress(t, walkInPath.tents.at, END))),
    dusk: smoothstep(rangeProgress(t, DUSK_ARRIVES[0], DUSK_ARRIVES[1])),
    pastWall: t >= walkInPath.through.at,
  };
}
