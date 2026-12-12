// Shared shapes for 3D scene code and the timelines that drive it.

/** A point or direction in 3D space: [x, y, z]. */
export type Vec3 = readonly [number, number, number];

/** The name of a design token defined in src/styles/tokens.css, e.g. "--color-dusk". */
export type CssToken = `--${string}`;

/** Pointer position on screen, -1 to 1 on each axis (centre is 0, 0; up is positive y). */
export type ScreenPoint = { readonly x: number; readonly y: number };

/** Smooths pointer movement into a small camera offset, frame by frame. */
export type ParallaxDriver = {
  step(pointer: ScreenPoint, deltaSeconds: number): Vec3;
};
