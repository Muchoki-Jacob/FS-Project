// Reads where open sky is on screen right now: finds where each still picture of the journey is drawn (the landing's
// gate, the reduced-motion stills) and which of them is showing, and stacks their measured sky outlines.
import { gateClosedImage } from "@/content/gateScene";
import { pictureSky } from "@/content/skyOutlines";
import { findGateParts } from "@/lib/gateParts";
import { fittedRect, fromPercent, screenSky, type SkyLayer } from "@/lib/skyOutline";
import type { GateView } from "@/lib/sunPlace";
import type { SkyOutlineName } from "@/types/sunset";

// A fading layer (or a picture fading on its own) counts as showing from half its opacity (the layers that fade are the same scene, so either is right).
const SHOWING = 0.5;
const OUTLINED = "img[data-sky-outline]";
const FADING_LAYER = '[data-experience-part="layer"]';
/**
 * How often (screen refreshes) the outlined pictures are listed again: they are mounted once and rarely change, and
 * listing them, with their fading layer and object-fit, on every refresh cost frame time (measured 2026-12-18).
 */
const RELIST_EVERY = 30;

const pictures: Record<SkyOutlineName, number[]> = {
  gateClosed: fromPercent(pictureSky.gateClosed),
  tents: fromPercent(pictureSky.tents),
  archTunnel: fromPercent(pictureSky.archTunnel),
};

export type SkyReader = {
  /** How far down open sky reaches at `samples` + 1 points evenly across the screen (CSS pixels). */
  sky: (samples: number) => number[];
  /** The landing's gate picture as drawn now, while it is the picture on top (the sun settles over it). */
  gate: () => GateView | null;
};

type Outlined = { media: HTMLImageElement; fading: Element | null; fit: string };

export function createSkyReader(): SkyReader {
  let outlined: Outlined[] = [];
  let sinceListed = RELIST_EVERY;
  const list = () => {
    if (++sinceListed < RELIST_EVERY) return outlined;
    sinceListed = 0;
    outlined = [...document.querySelectorAll<HTMLImageElement>(OUTLINED)].map((media) => ({
      media,
      fading: media.closest(FADING_LAYER),
      fit: getComputedStyle(media).objectFit,
    }));
    return outlined;
  };
  const hidden = (element: Element | null) => !!element && Number(getComputedStyle(element).opacity) < SHOWING;
  // Each showing picture's sky, bottom first.
  const layers = (): (SkyLayer & { name: SkyOutlineName })[] =>
    list().flatMap(({ media, fading, fit }) => {
      const { naturalWidth: width, naturalHeight: height } = media;
      if (!width || hidden(fading) || hidden(media)) return [];
      const name = media.dataset.skyOutline as SkyOutlineName;
      return [{ name, rect: fittedRect(media.getBoundingClientRect(), width, height, fit), sky: pictures[name] }];
    });

  return {
    sky: (samples) => screenSky(layers(), window.innerWidth, samples),
    gate: () => {
      const [camera] = findGateParts(document, "camera");
      if (!camera || layers().at(-1)?.name !== "gateClosed") return null;
      const { left, top, width } = camera.getBoundingClientRect();
      // How far the camera has moved in is noted on the stage by animations/gateCamera.ts.
      return { left, top, width, pictureWidth: gateClosedImage.width, travel: Number(camera.dataset.travel ?? 0) };
    },
  };
}
