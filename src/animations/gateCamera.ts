// The landing camera: one "travel" value moves the stage to a stop in front of the open gate, with the garden deeper.
// ("Walk In" hands over to the walk-in: see components/chapters/WalkInChapter.tsx.)
import { gsap } from "gsap";
import { GATE_END_SCALE, gardenDepth } from "@/content/gateSequence";
import { standBackEnd, type DoorwayShare, type ShareBox } from "@/lib/gateCamera";
import { findGateParts } from "@/lib/gateParts";

/**
 * Tween `travel` (0 at rest, 1 stopped in front of the open gate) and call `apply` on each update. Scale changes
 * exponentially with travel, so the camera seems to move at an even pace.
 */
export type CameraRig = { readonly state: { travel: number }; readonly apply: () => void };

/** Measures the stage where it is now (before moving) and builds the camera's moves for this screen. */
export function createCameraRig(layer: HTMLElement, door: DoorwayShare, ring: ShareBox): CameraRig {
  const [camera] = findGateParts(layer, "camera");
  const gardens = findGateParts(layer, "garden");
  const stage = camera.getBoundingClientRect();
  const screen = { width: window.innerWidth, height: window.innerHeight };
  const end = standBackEnd(stage, screen, door, ring, GATE_END_SCALE);
  const logEnd = Math.log(end.scale);
  const state = { travel: 0 };
  const apply = () => {
    const scale = Math.exp(logEnd * state.travel);
    gsap.set(camera, { scale, xPercent: end.xPercent * state.travel, yPercent: end.yPercent * state.travel });
    // The garden sits inside the stage, so this undoes a little of the camera's scale: it grows more slowly.
    gsap.set(gardens, { scale: scale ** -gardenDepth });
  };
  return { state, apply };
}
