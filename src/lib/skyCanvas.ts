// Small helpers for the sky's canvases (the sky's colours, the sun, their mask): sizing one to the screen at a reduced
// detail, and switching one on and off without touching its style when nothing changed.

/** Sizes `canvas` to a `width` x `height` screen at `detail` canvas pixels per CSS pixel, and maps CSS pixels onto it. */
export function fitCanvas(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, width: number, height: number, detail: number): void {
  const pixelWidth = Math.round(width * detail);
  const pixelHeight = Math.round(height * detail);
  if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
  if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
  context.setTransform(detail, 0, 0, detail, 0, 0);
}

/**
 * Shows or hides `canvas`. A blended canvas costs the compositor even when empty (measured 2026-12-18), so one with
 * nothing to show is switched off.
 */
export function setCanvasShown(canvas: HTMLCanvasElement, shown: boolean): void {
  const display = shown ? "block" : "none";
  if (canvas.style.display !== display) canvas.style.display = display;
}
