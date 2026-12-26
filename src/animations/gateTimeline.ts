// Landing gate timeline. "Karibu ndani": one camera move toward the gate as the doors swing open inwards, stopping a
// few steps back from it. (After "Walk In", the Karibu ndani video takes over: see animations/karibuNdaniPlayer.ts.)
import { gsap } from "gsap";
import {
  doorsAjarDegrees, doorsOpenDegrees, gateAppearFade, gateAppearLongestWait, insideTimings, openingShortestStay, openingTimings, overrunGrace, reducedMotionFade,
} from "@/content/gateSequence";
import { findGateParts } from "@/lib/gateParts";
import type { DoorSide } from "@/types/gate";
import { EASE, glide } from "./easing";
import type { CameraRig } from "./gateCamera";

export const TEXT_FADE_SECONDS = openingTimings.textFade;
export const BRAND_FADE_SECONDS = insideTimings.brandFade;
export const WALK_IN_BUTTON_DELAY_SECONDS = insideTimings.walkInDelay;
export const REDUCED_MOTION_FADE_SECONDS = reducedMotionFade;
export const GATE_APPEAR_SECONDS = gateAppearFade;
export const GATE_LONGEST_WAIT_SECONDS = gateAppearLongestWait;
export const OPENING_SHORTEST_SECONDS = openingShortestStay;

const MS_PER_SECOND = 1000;
/** Doors swing like heavy doors: they start slowly, then glide. */
const DOOR_EASE = "power2.inOut";

export type GateStep = {
  /** Jump straight to the end of this step (Skip and Escape). */
  finish: () => void;
  /** Stop without completing, e.g. when the page unmounts. */
  cancel: () => void;
};

// One door half: swings away on its outer edge from ajar to open, then fades into the open door painted beneath it.
function addDoorSwing(timeline: gsap.core.Timeline, layer: HTMLElement, side: DoorSide): void {
  const { doorsStart, doors, doorsSettle } = openingTimings;
  const door = findGateParts(layer, `${side}-door`);
  const degrees = awayFromViewer(side, doorsOpenDegrees);
  timeline
    // It keeps the closed gate's brightness all the way: the painted doors it fades into are lifted to match
    // (DoorLift), so the visitor sees one door from start to finish.
    .to(door, { rotationY: degrees, duration: doors, ease: DOOR_EASE }, doorsStart)
    .to(door, { opacity: 0, duration: doorsSettle, ease: EASE.fade }, doorsStart + doors - doorsSettle);
}

// A left door turns positive about the vertical axis and a right door negative: both away from the viewer.
const awayFromViewer = (side: DoorSide, degrees: number) => (side === "left" ? degrees : -degrees);

/** The doors' resting pose: slightly ajar, so the garden glimmers through the gap. */
export function setDoorsAjar(layer: HTMLElement): void {
  for (const side of ["left", "right"] as const) {
    gsap.set(findGateParts(layer, `${side}-door`), { rotationY: awayFromViewer(side, doorsAjarDegrees) });
  }
}

// The doors' open pose, set at once (reduced motion): only the doors painted in the grounds picture show.
function setDoorsOpen(layer: HTMLElement): void {
  for (const side of ["left", "right"] as const) {
    gsap.set(findGateParts(layer, `${side}-door`), { rotationY: awayFromViewer(side, doorsOpenDegrees), opacity: 0 });
  }
}

const movingParts = (layer: HTMLElement) => [...findGateParts(layer, "camera"), ...findGateParts(layer, "garden")];

function buildOpening(layer: HTMLElement, rig: CameraRig, calm: boolean): gsap.core.Timeline {
  const timeline = gsap.timeline({ paused: true });
  // Reduced motion: no push and no swing. A still of the garden fades in over the gate; behind it the stage is set
  // straight to its stop with the doors open, and once the still fades away (GateChapter) that stop is what shows.
  if (calm) {
    return timeline.to({}, { duration: reducedMotionFade }).call(() => {
      rig.state.travel = 1;
      rig.apply();
      setDoorsOpen(layer);
    });
  }
  // While moving, the stage and the garden are their own layers (smooth). Once the move ends they stop being
  // moving layers, so the browser redraws them sharp at their new size instead of enlarging a small drawing.
  const moving = movingParts(layer);
  timeline
    .set(moving, { willChange: "transform" }, 0)
    .to(rig.state, { travel: 1, duration: openingTimings.push, ease: glide, onUpdate: rig.apply }, 0)
    .set(moving, { willChange: "auto" });
  addDoorSwing(timeline, layer, "left");
  addDoorSwing(timeline, layer, "right");
  return timeline;
}

// Plays a step, forcing it to its end if a slow device lets it overrun.
function play(timeline: gsap.core.Timeline, onComplete: () => void): GateStep {
  const deadline = window.setTimeout(() => timeline.progress(1), (timeline.duration() + overrunGrace) * MS_PER_SECOND);
  timeline.eventCallback("onComplete", () => {
    window.clearTimeout(deadline);
    onComplete();
  });
  timeline.play();
  return {
    finish: () => timeline.progress(1),
    cancel: () => {
      window.clearTimeout(deadline);
      timeline.kill();
    },
  };
}

/**
 * "Karibu ndani": moves the camera up to the gate as the doors swing open, stopping a few steps back, then calls
 * onComplete. `layer` is the full-screen gate layer holding the stage.
 */
export function playGateOpening(layer: HTMLElement, rig: CameraRig, calm: boolean, onComplete: () => void): GateStep {
  return play(buildOpening(layer, rig, calm), onComplete);
}
