// Runs the sky's painters on every screen refresh: reads where open sky is now (animations/skyReader.ts), once, works
// out where the sun is (lib/sunPlace.ts), draws the open sky as soft masks only when it changed (the measured sky for
// the sun, a little wider for the sky's colours: skyTintShape), and hands all of it to the sky's colours
// (animations/skyTintPainter.ts) and the sun (animations/sunPainter.ts).
import { karibuNdaniTimings } from "@/content/karibuNdani";
import { skyEdgeSoftness, skyTintShape } from "@/content/sunset";
import { fitCanvas } from "@/lib/skyCanvas";
import { bleedSky, drawSkyMask } from "@/lib/skyMask";
import { sunPoint, type SunAnchor } from "@/lib/sunPlace";
import type { SkyFrame, SkyPart } from "@/types/sunset";
import { createSkyReader } from "./skyReader";
import { createSkyTintPainter } from "./skyTintPainter";
import { createSunPainter } from "./sunPainter";
import { sunLookAt } from "./sunsetLight";

// How many points across the screen the sky's lower edge is traced through.
const SAMPLES = 96;
// Canvas pixels per CSS pixel: the light is soft, so half the screen's detail is plenty.
const DETAIL = 0.5;
/** Open sky shallower than this everywhere (CSS pixels) counts as none. */
const NO_SKY_PIXELS = 1;

/** Paints the sky's colours and the sun in `sky` (the SunsetSky layer) at the sunset's `progress` until stopped. */
export function startSkyPainter(sky: HTMLElement, progress: () => number): () => void {
  const canvas = (name: SkyPart) => sky.querySelector<HTMLCanvasElement>(`canvas[data-sky-part="${name}"]`);
  const tintCanvas = canvas("tint");
  const sunCanvas = canvas("light");
  // Drawn in this order each refresh; the canvases' own order on the page sets which is on top (the sun).
  const painters = [tintCanvas && createSkyTintPainter(tintCanvas), sunCanvas && createSunPainter(sunCanvas)]
    .filter((painter): painter is (frame: SkyFrame) => void => !!painter);
  const reader = createSkyReader();
  // A soft mask of the sky drawn on its own canvas, redrawn only when the sky changed.
  const makeMask = (depthFor: (depth: readonly number[], width: number, height: number) => readonly number[]) => {
    const mask = document.createElement("canvas");
    const maskContext = mask.getContext("2d");
    let maskKey = "";
    return (key: string, depth: readonly number[], width: number, height: number) => {
      if (maskContext && key !== maskKey) {
        maskKey = key;
        fitCanvas(mask, maskContext, width, height, DETAIL);
        drawSkyMask(maskContext, width, height, depthFor(depth, width, height), skyEdgeSoftness * height);
      }
      return mask;
    };
  };
  const sunMask = makeMask((depth) => depth);
  const tintMask = makeMask((depth, width, height) =>
    bleedSky(depth, Math.round(skyTintShape.spread * SAMPLES), skyTintShape.bleed * height));
  // Where the sun was taken into the clip's frame (lib/sunPlace.ts): kept while the clip shows.
  let anchor: SunAnchor | null = null;
  let request = 0;

  const paint = () => {
    const { innerWidth: width, innerHeight: height } = window;
    const now = progress();
    const look = sunLookAt(now);
    const { depth, clip } = reader.read(SAMPLES);
    const placed = sunPoint([look.x, look.y], { width, height }, clip, karibuNdaniTimings.handOver.to, anchor);
    anchor = placed.anchor;
    const skyKey = `${width}x${height} ${depth.map(Math.round).join(" ")}`;
    const frame: SkyFrame = {
      width, height, detail: DETAIL, progress: now, look, sunAt: placed.point,
      skyDepth: depth, hasSky: Math.max(0, ...depth) >= NO_SKY_PIXELS, skyKey,
      sky: () => sunMask(skyKey, depth, width, height), tintSky: () => tintMask(skyKey, depth, width, height),
    };
    for (const painter of painters) painter(frame);
    request = window.requestAnimationFrame(paint);
  };
  paint();

  return () => {
    window.cancelAnimationFrame(request);
    reader.stop();
  };
}
