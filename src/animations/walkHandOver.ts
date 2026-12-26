// "Step In": lays the finished walk video exactly over the landing, whose picture its first frame is, then grows it to
// cover the screen in one plain move that the browser runs by itself, so a busy page never makes it stutter.
import { gateClosedImage } from "@/content/gateScene";
import { karibuNdaniTimings } from "@/content/karibuNdani";
import { growToScreen } from "@/content/walkVideos";
import { findGateParts } from "@/lib/gateParts";
import { coversScreen, firstFrameBox, transformOnto } from "@/lib/walkFit";
import type { WalkVideo } from "@/types/karibuNdani";

const MS_PER_SECOND = 1000;
const ORIGIN = "0 0";
const IN_PLACE = "translate(0px, 0px) scale(1)";
/** Gentle at both ends, so it never surges against the walk in the video. */
const GROWTH = "cubic-bezier(0.45, 0, 0.55, 1)";
const noop = (): void => undefined;

export type WalkHandOver = {
  /** The video is playing: grow it to the screen. */
  start: () => void;
  /** Ends it at once: the video fills the screen and the landing shows again beneath it. */
  stop: () => void;
};

/** Lays `video` over the landing's `layer` now (still unseen), ready to grow once it plays. */
export function prepareWalkHandOver(layer: HTMLElement, video: HTMLVideoElement, walk: WalkVideo): WalkHandOver {
  const [camera] = findGateParts(layer, "camera");
  if (!camera) return { start: noop, stop: noop };
  const first = firstFrameBox(walk, camera.getBoundingClientRect(), gateClosedImage.width);
  const from = transformOnto(video.getBoundingClientRect(), first);
  const covered = coversScreen(first, window.innerWidth, window.innerHeight);
  video.style.transformOrigin = ORIGIN;
  video.style.transform = from;
  let growth: Animation | null = null;
  let timer = 0;

  return {
    start: () => {
      growth = video.animate([{ transform: from }, { transform: IN_PLACE }], {
        delay: growToScreen.after * MS_PER_SECOND, duration: growToScreen.lasts * MS_PER_SECOND, easing: GROWTH, fill: "both",
      });
      // Once nothing of the landing can be seen it is put away, so the browser has only the video to draw.
      const hidden = covered ? karibuNdaniTimings.appear : growToScreen.after + growToScreen.lasts;
      timer = window.setTimeout(() => (layer.style.visibility = "hidden"), hidden * MS_PER_SECOND);
    },
    stop: () => {
      window.clearTimeout(timer);
      growth?.cancel();
      video.style.transform = "";
      layer.style.visibility = "";
    },
  };
}
