// Reads where open sky is on screen right now: finds where each picture of the journey is drawn (the landing's gate,
// the clip, the stills) and which of them is showing, and stacks their measured sky outlines. The clip's outline
// follows the frame being shown.
import { clipSky, clipSkyRows, pictureSky } from "@/content/skyOutlines";
import { getClipMove, movedRect } from "@/lib/clipMove";
import { decodeSkyRow, fittedRect, fromPercent, screenSky, skyBetweenRows, type SkyLayer } from "@/lib/skyOutline";
import type { ClipView } from "@/lib/sunPlace";
import type { SkyOutlineName } from "@/types/sunset";
import { onEachVideoFrame } from "./videoFrames";

// A fading layer (or a picture fading on its own) counts as showing from half its opacity (the layers that fade are the same scene, so either is right).
const SHOWING = 0.5;
const OUTLINED = "[data-sky-outline]";
const FADING_LAYER = '[data-experience-part="layer"]';
/**
 * How often (screen refreshes) the outlined pictures are listed again: they are mounted once and rarely change, and
 * listing them, with their fading layer and object-fit, on every refresh added to the walk's frame time (measured
 * 2026-12-18: the page stalled during the stop on a phone).
 */
const RELIST_EVERY = 30;

const pictures: Record<Exclude<SkyOutlineName, "clip">, number[]> = {
  gateClosed: fromPercent(pictureSky.gateClosed),
  tents: fromPercent(pictureSky.tents),
  archTunnel: fromPercent(pictureSky.archTunnel),
};
let clipRows: number[][] | null = null;

function clipOutline(time: number): number[] {
  clipRows ??= clipSkyRows.map(decodeSkyRow);
  return skyBetweenRows(clipRows, clipSky.everyFrames, time * clipSky.fps);
}

// The picture's own pixel size, once it has loaded (0 before).
const pixelSize = (media: HTMLElement): [number, number] =>
  media instanceof HTMLVideoElement ? [media.videoWidth, media.videoHeight]
  : media instanceof HTMLImageElement ? [media.naturalWidth, media.naturalHeight] : [0, 0];

export type SkyReader = {
  /**
   * How far down open sky reaches at `samples` + 1 points evenly across the screen (CSS pixels), and the clip as
   * drawn when it is the picture on top (the sun is held in its frame: lib/sunPlace.ts).
   */
  read: (samples: number) => { depth: number[]; clip: ClipView | null };
  stop: () => void;
};

type Outlined = { media: HTMLElement; fading: Element | null; fit: string };

export function createSkyReader(): SkyReader {
  let outlined: Outlined[] = [];
  let sinceListed = RELIST_EVERY;
  const list = () => {
    if (++sinceListed < RELIST_EVERY) return outlined;
    sinceListed = 0;
    outlined = [...document.querySelectorAll<HTMLElement>(OUTLINED)].map((media) => ({
      media,
      fading: media.closest(FADING_LAYER),
      fit: getComputedStyle(media).objectFit,
    }));
    return outlined;
  };
  let clip: HTMLVideoElement | null = null;
  let stopClip = () => {};
  let shownTime = 0;

  // The clip's frame on screen: from each frame as it is shown while playing (its own time, not the running clock).
  const clipTime = (video: HTMLVideoElement) => {
    if (video !== clip) {
      stopClip();
      clip = video;
      stopClip = onEachVideoFrame(video, (time) => (shownTime = time));
    }
    return video.paused ? video.currentTime : shownTime;
  };

  // Each showing picture's sky, and for the clip its view.
  const layers = (): (SkyLayer & { clip: ClipView | null })[] =>
    list().flatMap(({ media, fading, fit }): (SkyLayer & { clip: ClipView | null })[] => {
      const [width, height] = pixelSize(media);
      const hidden = (element: Element | null) => !!element && Number(getComputedStyle(element).opacity) < SHOWING;
      if (!width || hidden(fading) || hidden(media)) return [];
      const name = media.dataset.skyOutline as SkyOutlineName;
      const rect = fittedRect(media.getBoundingClientRect(), width, height, fit);
      if (name !== "clip") return [{ rect, sky: pictures[name], clip: null }];
      // While the clip is steadied, the sky is cut to the frame drawn; the sun keeps to the clip's own unmoved box.
      const move = getClipMove();
      const time = move?.time ?? clipTime(media as HTMLVideoElement);
      return [{ rect: move ? movedRect(rect, width, move) : rect, sky: clipOutline(time), clip: { rect, videoWidth: width, videoHeight: height, time } }];
    });

  return {
    read: (samples) => {
      const showing = layers();
      return { depth: screenSky(showing, window.innerWidth, samples), clip: showing[showing.length - 1]?.clip ?? null };
    },
    stop: () => stopClip(),
  };
}
