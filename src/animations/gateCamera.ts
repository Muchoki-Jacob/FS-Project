// The landing camera: one "travel" value moves the stage to a stop in front of the open gate, with the garden deeper.
// ("Walk In" then hands over to the clip that walks on through the doorway: see animations/walkHandOver.ts.)
import { gsap } from "gsap";
import { GATE_END_SCALE, gardenDepth } from "@/content/gateSequence";
import { standBackEnd, type DoorwayShare, type ShareBox } from "@/lib/gateCamera";
import { findGateParts } from "@/lib/gateParts";

/**
 * Tween `travel` (0 at rest, 1 stopped in front of the open gate) and call `apply` on each update. Scale changes
 * exponentially with travel, so the camera seems to move at an even pace.
 */
export type CameraRig = {
  readonly state: { travel: number };
  readonly apply: () => void;
  /** Works the stop out again for the window as it is now (a phone turned sideways), and shows it at once. */
  readonly refit: (textBottom: number) => void;
};

/**
 * Measures the stage unmoved and builds the camera's moves for this screen. `textBottom`:
 * the lower edge of the brand text on screen, which the whole stone ring must stay below.
 */
export function createCameraRig(layer: HTMLElement, door: DoorwayShare, ring: ShareBox, textBottom: number): CameraRig {
  const [camera] = findGateParts(layer, "camera");
  const gardens = findGateParts(layer, "garden");
  const measure = (belowText: number) => {
    gsap.set(camera, { scale: 1, xPercent: 0, yPercent: 0 });
    const screen = { width: window.innerWidth, height: window.innerHeight };
    return standBackEnd(camera.getBoundingClientRect(), screen, door, ring, GATE_END_SCALE, belowText);
  };
  let end = measure(textBottom);
  const state = { travel: 0 };
  const apply = () => {
    const scale = Math.exp(Math.log(end.scale) * state.travel);
    gsap.set(camera, { scale, xPercent: end.xPercent * state.travel, yPercent: end.yPercent * state.travel });
    // Noted on the stage, so the sun settles over the gate with the camera (animations/skyReader.ts).
    if (camera) camera.dataset.travel = `${state.travel}`;
    // The garden sits inside the stage, so this undoes a little of the camera's scale: it grows more slowly.
    gsap.set(gardens, { scale: scale ** -gardenDepth });
  };
  const refit = (belowText: number) => {
    end = measure(belowText);
    apply();
  };
  return { state, apply, refit };
}
