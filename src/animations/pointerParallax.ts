// Pointer parallax: turns mouse position into a small, smoothed camera drift so the scene feels alive.
import type { ParallaxDriver, ScreenPoint, Vec3 } from "@/types/scene";
import { damp } from "./progressMath";

// How far (world units) the camera drifts when the pointer reaches the screen edge. Kept small on purpose.
const DRIFT_X = 0.35;
const DRIFT_Y = 0.18;
// How quickly the camera catches up with the pointer: low = lazy, soft follow.
const FOLLOW_RATE = 2.5;

const STILL: Vec3 = [0, 0, 0];

/** One driver per camera rig: it remembers the smoothed offset between frames. */
export function createParallax(reducedMotion: boolean): ParallaxDriver {
  let x = 0;
  let y = 0;
  return {
    step(pointer: ScreenPoint, deltaSeconds: number): Vec3 {
      if (reducedMotion) return STILL;
      x = damp(x, pointer.x * DRIFT_X, FOLLOW_RATE, deltaSeconds);
      y = damp(y, pointer.y * DRIFT_Y, FOLLOW_RATE, deltaSeconds);
      return [x, y, 0];
    },
  };
}
