// Landing gate timeline. "Karibu ndani": one camera move toward the gate as the doors swing open inwards, stopping a
// few steps back from it. "Walk In" hands over to the walk-in, which takes over the screen; with reduced motion
// the gate fades away instead.
import { gsap } from "gsap";
import {
  doorShadeMax, doorsAjarDegrees, doorsOpenDegrees, gateAppearFade, insideTimings, openingTimings, overrunGrace, reducedMotionFade,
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

const MS_PER_SECOND = 1000;
/** Doors swing like heavy doors: they start slowly, then glide. */
const DOOR_EASE = "power2.inOut";

export type GateStep = {
  /** Jump straight to the end of this step (Skip and Escape). */
  finish: () => void;
  /** Stop without completing, e.g. when the page unmounts. */
  cancel: () => void;
};

// One door half: swings away on its outer edge from ajar to open, darkening, and stays open beside the opening.
function addDoorSwing(timeline: gsap.core.Timeline, layer: HTMLElement, side: DoorSide): void {
  const { doorsStart, doors } = openingTimings;
  const door = findGateParts(layer, `${side}-door`);
  const degrees = awayFromViewer(side, doorsOpenDegrees);
  timeline
    .to(door, { rotationY: degrees, duration: doors, ease: DOOR_EASE }, doorsStart)
    .to(findGateParts(layer, `${side}-shade`), { opacity: doorShadeMax, duration: doors, ease: EASE.fade }, doorsStart);
}

// A left door turns positive about the vertical axis and a right door negative: both away from the viewer.
const awayFromViewer = (side: DoorSide, degrees: number) => (side === "left" ? degrees : -degrees);

/** The doors' resting pose: slightly ajar, so the garden glimmers through the gap. */
export function setDoorsAjar(layer: HTMLElement): void {
  for (const side of ["left", "right"] as const) {
    gsap.set(findGateParts(layer, `${side}-door`), { rotationY: awayFromViewer(side, doorsAjarDegrees) });
  }
}

const movingParts = (layer: HTMLElement) => [...findGateParts(layer, "camera"), ...findGateParts(layer, "garden")];

function buildOpening(layer: HTMLElement, rig: CameraRig, calm: boolean): gsap.core.Timeline {
  const timeline = gsap.timeline({ paused: true });
  // Reduced motion: no push and no swing. The page fades to the garden picture; this step only waits for it.
  if (calm) return timeline.to({}, { duration: reducedMotionFade });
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

// Reduced motion only: the gate fades away over the walk-in's still end frame.
function buildCalmWalkIn(layer: HTMLElement): gsap.core.Timeline {
  return gsap.timeline({ paused: true }).to(layer, { opacity: 0, duration: reducedMotionFade, ease: EASE.fade });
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

/** "Walk In" with reduced motion: fades the gate away over the walk-in's end frame, then calls onComplete. */
export function playCalmWalkIn(layer: HTMLElement, onComplete: () => void): GateStep {
  return play(buildCalmWalkIn(layer), onComplete);
}
