// Paints the sun and its afterglow on the sky's canvas, once per screen refresh (animations/skyPainter.ts): where the
// sunset puts them (held in the scene as the clip's camera turns: lib/sunPlace.ts), kept only in the open sky (softly
// edged), so walls, trees, tents and the hedge always stand in front of the sun. Only redrawn when something changed.
// When nothing of it can show (the sun down with no afterglow, no open sky on screen, or the glow wholly off screen)
// the canvas is switched off (lib/skyCanvas.ts).
import { afterglowShape, sunRings, sunSize } from "@/content/sunset";
import { fitCanvas, setCanvasShown } from "@/lib/skyCanvas";
import { drawSun, rgbOf, type ResolvedRing } from "@/lib/sunDrawing";
import type { GlowRing, SkyFrame } from "@/types/sunset";

const HALF = 0.5;
const PERCENT = 100;
const DIGITS = 4;

// Whether a glow of `reach` around `point` can touch a `width` x `height` screen.
const onScreen = ([x, y]: readonly [number, number], reach: number, width: number, height: number) =>
  x + reach > 0 && x - reach < width && y + reach > 0 && y - reach < height;

// Each ring's colour from the design tokens, read once (a canvas cannot use CSS variables).
function resolveRings(rings: readonly GlowRing[], context: CanvasRenderingContext2D): ResolvedRing[] {
  const tokens = getComputedStyle(document.documentElement);
  return rings.map(([at, colour, alpha]) => {
    // The canvas turns any CSS colour into "#rrggbb".
    context.fillStyle = tokens.getPropertyValue(`--color-${colour}`);
    return [at, rgbOf(String(context.fillStyle)), alpha] as const;
  });
}

/** A painter of the sun on `canvas`: call it with each refresh's sky frame. */
export function createSunPainter(canvas: HTMLCanvasElement): (frame: SkyFrame) => void {
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  const high = resolveRings(sunRings.high, context);
  const low = resolveRings(sunRings.low, context);
  const afterglow = { ...afterglowShape, rings: resolveRings(afterglowShape.rings, context) };
  let painted = "";

  return (frame) => {
    const { width, height, look, sunAt, hasSky, skyKey } = frame;
    const radius = sunSize * Math.max(width, height) * HALF;
    // The farthest the light reaches from the sun's centre: its glow, or the afterglow above it.
    const glowReach = ((afterglowShape.rise + afterglowShape.radiusX) / PERCENT) * Math.max(width, height);
    const reach = Math.max(radius * look.scale, glowReach);
    const lit = look.glow > 0 || look.afterglow > 0;
    const showing = lit && hasSky && onScreen(sunAt, reach, width, height);
    setCanvasShown(canvas, showing);
    const key = `${skyKey} ${sunAt.map(Math.round).join(",")} ${Object.values(look).map((value) => value.toFixed(DIGITS)).join(" ")}`;
    if (!showing || key === painted) return;
    painted = key;
    fitCanvas(canvas, context, width, height, frame.detail);
    drawSun(context, width, height, { look, point: sunAt, radius, high, low, afterglow, sky: frame.sky() });
  };
}
