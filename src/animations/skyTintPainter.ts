// Paints the sky's own colours through the sunset (content/sunset.ts, skyTint) on their canvas, once per screen
// refresh (animations/skyPainter.ts): gold at golden hour, amber, rose and lavender as the sun nears the horizon, then
// blue-violet over an ember band after it sets, warmest about the sun, only in the open sky. The canvas is multiplied
// onto the scene, at the stops' strength; it is switched off while there is no tint or no open sky (the landing, the
// arch), and only redrawn when something changed.
import { skyTint, skyTintShape } from "@/content/sunset";
import { fitCanvas, setCanvasShown } from "@/lib/skyCanvas";
import { drawSkyTint, type Rgb } from "@/lib/skyTintDrawing";
import type { SkyFrame } from "@/types/sunset";
import { smoothstep } from "./easing";

/** A tint this faint counts as none. */
const CLEAR = 0.002;
const DIGITS = 3;
const HEX = 16;
const BYTE = 0xff;
const RED_SHIFT = 16;
const GREEN_SHIFT = 8;
const PARTS = ["top", "middle", "horizon", "sun"] as const;

type Tint = Record<(typeof PARTS)[number], Rgb> & { at: number; strength: number };

// A colour token as [r, g, b], read once (a canvas cannot use CSS variables; it turns any CSS colour into "#rrggbb").
function tokenRgb(context: CanvasRenderingContext2D, tokens: CSSStyleDeclaration, name: string): Rgb {
  context.fillStyle = tokens.getPropertyValue(`--color-${name}`);
  const value = parseInt(String(context.fillStyle).slice(1), HEX);
  return [value >> RED_SHIFT, (value >> GREEN_SHIFT) & BYTE, value & BYTE];
}

const mix = (from: Rgb, to: Rgb, amount: number): Rgb =>
  [0, 1, 2].map((channel) => from[channel] + (to[channel] - from[channel]) * amount) as unknown as Rgb;

// The tint at `progress`: eased smoothly between its stops, held beyond the first and last.
function tintAt(stops: readonly Tint[], progress: number): Tint {
  const after = stops.findIndex(({ at }) => at > progress);
  if (after === 0) return stops[0];
  if (after === -1) return stops[stops.length - 1];
  const from = stops[after - 1];
  const to = stops[after];
  const amount = smoothstep((progress - from.at) / (to.at - from.at));
  const parts = Object.fromEntries(PARTS.map((part) => [part, mix(from[part], to[part], amount)]));
  return { ...(parts as Record<(typeof PARTS)[number], Rgb>), at: progress, strength: from.strength + (to.strength - from.strength) * amount };
}

/** A painter of the sky's colours on `canvas`: call it with each refresh's sky frame. */
export function createSkyTintPainter(canvas: HTMLCanvasElement): (frame: SkyFrame) => void {
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  const tokens = getComputedStyle(document.documentElement);
  const stops: Tint[] = skyTint.map((stop) => ({
    ...stop,
    top: tokenRgb(context, tokens, stop.top),
    middle: tokenRgb(context, tokens, stop.middle),
    horizon: tokenRgb(context, tokens, stop.horizon),
    sun: tokenRgb(context, tokens, stop.sun),
  }));
  let painted = "";

  return (frame) => {
    const { width, height, progress, sunAt, skyDepth, hasSky, skyKey } = frame;
    const tint = tintAt(stops, progress);
    const showing = tint.strength > CLEAR && hasSky;
    setCanvasShown(canvas, showing);
    if (!showing) return;
    const opacity = tint.strength.toFixed(DIGITS);
    if (canvas.style.opacity !== opacity) canvas.style.opacity = opacity;
    const colours = PARTS.map((part) => tint[part].map(Math.round).join(",")).join(" ");
    const key = `${skyKey} ${sunAt.map(Math.round).join(",")} ${colours}`;
    if (key === painted) return;
    painted = key;
    fitCanvas(canvas, context, width, height, frame.detail);
    drawSkyTint(context, width, height, {
      top: tint.top,
      middle: tint.middle,
      horizon: tint.horizon,
      sun: tint.sun,
      sunAt,
      sunReach: skyTintShape.sunReach * Math.max(width, height),
      middleAt: skyTintShape.middle,
      horizonY: Math.max(0, ...skyDepth),
      sky: frame.tintSky(),
    });
  };
}
