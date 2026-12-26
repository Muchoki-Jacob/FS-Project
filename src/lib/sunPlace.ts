// Where the landing's sun is on screen: at rest at its own place on the screen; as the doors open it settles at its place
// over the gate, where the walk video's first frame has it, so it never jumps as the video takes over. Pure.

type Point = readonly [number, number];

/** The gate picture as drawn on screen (CSS pixels), its own width in pixels, and how far the camera has moved in (0 to 1). */
export type GateView = {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly pictureWidth: number;
  readonly travel: number;
};

const PERCENT = 100;

/** `path`: its place on the screen (percent); `overGate`: its place in the gate picture (that picture's pixels). */
export function sunPoint(path: Point, screen: { width: number; height: number }, gate: GateView | null, overGate: Point | null): Point {
  const onScreen: Point = [(path[0] / PERCENT) * screen.width, (path[1] / PERCENT) * screen.height];
  if (!gate || !overGate) return onScreen;
  const pixel = gate.width / gate.pictureWidth;
  const settled: Point = [gate.left + overGate[0] * pixel, gate.top + overGate[1] * pixel];
  return [onScreen[0] + (settled[0] - onScreen[0]) * gate.travel, onScreen[1] + (settled[1] - onScreen[1]) * gate.travel];
}
