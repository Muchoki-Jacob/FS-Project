// Arrival chapter timeline: maps scroll progress to the camera walk across the lawn, the sky shift and the text card.
import { GATE_Z, SCREEN_CENTRE_Y, SCREEN_Z } from "@/lib/worldLayout";
import type { Vec3 } from "@/types/scene";
import { smoothstep } from "./easing";
import { lerpVec3, quantize } from "./progressMath";

const EYE_HEIGHT = 1.6;
// The walk starts a few steps back from the gate line, looking ahead and a little up.
const START_BEHIND_GATE = 10;
const START_AIM_HEIGHT = 3;
// The walk ends on the lawn in front of the screen, looking up at it.
const CAMERA_END: Vec3 = [0, 2.4, -4];
const LOOK_AT_END: Vec3 = [0, SCREEN_CENTRE_Y, SCREEN_Z];

// The text card shows in the middle of the walk, so it never overlaps the gate or screen messages.
const CARD_SHOW_FROM = 0.25;
const CARD_HIDE_FROM = 0.75;

// Reduced motion: instead of a continuous walk, the camera cuts between a few fixed shots.
const REDUCED_MOTION_SHOTS = 3;

export type ArrivalFrame = {
  cameraPosition: Vec3;
  cameraLookAt: Vec3;
  /** 0 = first sky colour, 1 = last sky colour. */
  skyMix: number;
  cardVisible: boolean;
};

export function arrivalFrameAt(progress: number, reducedMotion: boolean): ArrivalFrame {
  const walk = reducedMotion ? quantize(progress, REDUCED_MOTION_SHOTS) : smoothstep(progress);
  const start: Vec3 = [0, EYE_HEIGHT, GATE_Z + START_BEHIND_GATE];
  const lookStart: Vec3 = [0, START_AIM_HEIGHT, GATE_Z];

  return {
    cameraPosition: lerpVec3(start, CAMERA_END, walk),
    cameraLookAt: lerpVec3(lookStart, LOOK_AT_END, walk),
    skyMix: progress,
    cardVisible: progress >= CARD_SHOW_FROM && progress < CARD_HIDE_FROM,
  };
}
