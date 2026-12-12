// Gate chapter timeline: "Come In" (text out, doors open while the visitor walks slowly through the doorway into
// the grounds) and "Walk In" (on toward the screen, then over to the Arrival chapter). Reduced motion only crossfades.
import { gsap } from "gsap";
import { insideTimings, openingTimings, overrunGrace, reducedMotionCrossfade, walkFeel, walkInTimings } from "@/content/gateSequence";
import type { GateMotion } from "@/types/gate";
import { EASE, walkEase, walkPace } from "./easing";

/** How long the headline and plaque take to fade after "Come In". */
export const TEXT_FADE_SECONDS = openingTimings.textFade;
export const BRAND_FADE_SECONDS = insideTimings.brandFade;
export const WALK_IN_BUTTON_DELAY_SECONDS = insideTimings.walkInDelay;
export const CROSSFADE_SECONDS = reducedMotionCrossfade;

const MS_PER_SECOND = 1000;
const FULL_TURN = 2 * Math.PI;
const WALK_EASE = walkEase(walkFeel.easeShare);

export type GateStep = {
  /** Stop without completing, e.g. when the visitor skips or the page unmounts. */
  cancel: () => void;
};

/** The closed gate: wind blowing, doors shut, camera at rest, nothing faded. */
export function createGateMotion(): GateMotion {
  return { windAmount: 1, doorSwingRadians: 0, cameraPush: 0, walk: 0, sway: 0, opacity: 1 };
}

// One walk: `key` goes 0 to 1 at a walker's pace, with a slight float that settles as the walk slows to a stop.
function addWalk(timeline: gsap.core.Timeline, motion: GateMotion, key: "cameraPush" | "walk", duration: number): void {
  const tween = gsap.to(motion, {
    [key]: 1,
    duration,
    ease: WALK_EASE,
    onUpdate: () => {
      const pace = walkPace(walkFeel.easeShare, tween.progress());
      motion.sway = walkFeel.swayHeight * pace * Math.sin((FULL_TURN * tween.time()) / walkFeel.swaySeconds);
    },
    onComplete: () => {
      motion.sway = 0;
    },
  });
  timeline.add(tween, 0);
}

function buildOpening(motion: GateMotion, doorsOpenRadians: number, reducedMotion: boolean): gsap.core.Timeline {
  const timeline = gsap.timeline({ paused: true });
  // Reduced motion: the page crossfades to a still picture of the grounds, and the 3D scene moves to the
  // same place underneath it, unseen, ready for the next step.
  if (reducedMotion) {
    return timeline
      .to(motion, { windAmount: 0, duration: reducedMotionCrossfade, ease: EASE.fade }, 0)
      .set(motion, { doorSwingRadians: doorsOpenRadians, cameraPush: 1 }, reducedMotionCrossfade);
  }
  const t = openingTimings;
  timeline
    .to(motion, { windAmount: 0, duration: t.textFade, ease: EASE.fade }, 0)
    .to(motion, { doorSwingRadians: doorsOpenRadians, duration: t.doors, ease: EASE.ceremonial }, t.doorsStart);
  addWalk(timeline, motion, "cameraPush", t.walk);
  return timeline;
}

function buildWalkIn(motion: GateMotion, reducedMotion: boolean): gsap.core.Timeline {
  const timeline = gsap.timeline({ paused: true });
  if (reducedMotion) return timeline.to(motion, { opacity: 0, duration: reducedMotionCrossfade, ease: EASE.fade }, 0);
  const t = walkInTimings;
  addWalk(timeline, motion, "walk", t.walk);
  return timeline.to(motion, { opacity: 0, duration: t.handover, ease: EASE.fade }, t.handoverStart);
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
    cancel: () => {
      window.clearTimeout(deadline);
      timeline.kill();
    },
  };
}

/** "Come In": plays on `motion` (which the 3D layers read every frame), then calls onComplete. */
export function playGateOpening(motion: GateMotion, doorsOpenRadians: number, reducedMotion: boolean, onComplete: () => void): GateStep {
  return play(buildOpening(motion, doorsOpenRadians, reducedMotion), onComplete);
}

/** "Walk In": walks on toward the screen and fades the scene to the Arrival chapter, then calls onComplete. */
export function playWalkIn(motion: GateMotion, reducedMotion: boolean, onComplete: () => void): GateStep {
  return play(buildWalkIn(motion, reducedMotion), onComplete);
}
