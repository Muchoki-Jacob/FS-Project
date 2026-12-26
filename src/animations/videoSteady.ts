// Keeps the clip's camera steady through its turn toward the hedge arch: each frame is drawn on a canvas over the clip,
// moved by that frame's own correction (content/karibuNdaniSteady.ts), so its drift stopping, one-frame jump and lurch
// right become one smooth path. Picture and correction are drawn as one: moving the video itself came a refresh late
// now and then, and at the clip's 60-pixel jump that was seen as the camera shaking (2026-12-22). It is enlarged just
// enough, only while correcting, that its moved edges never show.
import { karibuNdaniVideo } from "@/content/karibuNdani";
import { steadyEnvelope, steadyFrom, steadyShiftX, steadyShiftY, steadyZoomPercent } from "@/content/karibuNdaniSteady";
import { setClipMove } from "@/lib/clipMove";
import type { ExperiencePart } from "@/types/karibuNdani";
import { smoothstep } from "./easing";
import { onEachVideoFrame } from "./videoFrames";

const HALF = 0.5;
const PERCENT = 100;
const MICROSECONDS = 1_000_000;
/** One screen pixel more than the largest move, so no hairline of the frame's edge shows. */
const SAFETY_PIXELS = 1;
const noop = (): void => undefined;

const largest = (values: readonly number[]) => values.reduce((most, value) => Math.max(most, Math.abs(value)), 0);
const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);

// 0 outside the correction, 1 while it is fully on, easing between.
function envelopeAt(time: number): number {
  const { inFrom, inTo, outFrom, outTo } = steadyEnvelope;
  return smoothstep(clamp01((time - inFrom) / (inTo - inFrom))) * (1 - smoothstep(clamp01((time - outFrom) / (outTo - outFrom))));
}

// How much to enlarge the frame at most, on this screen: enough to cover the largest move beyond what is already off
// screen. `drawn` is video pixels to CSS pixels.
function largestEnlargement(drawn: number): number {
  const { width, height } = karibuNdaniVideo;
  const visibleWidth = window.innerWidth / drawn;
  const visibleHeight = window.innerHeight / drawn;
  // Spare: frame pixels beyond the screen on each side (never negative now that the frame covers every screen).
  const spareX = (width - visibleWidth) * HALF;
  const spareY = (height - visibleHeight) * HALF;
  const safety = SAFETY_PIXELS / drawn;
  const needX = spareX < 0 ? 0 : Math.max(0, largest(steadyShiftX) + safety - spareX);
  const needY = spareY < 0 ? 0 : Math.max(0, largest(steadyShiftY) + safety - spareY);
  return 1 + Math.max((2 * needX) / width, (2 * needY) / height) + largest(steadyZoomPercent) / PERCENT;
}

// The frame the video shows now, with that frame's own time: from the frame itself where the browser can say it.
function takeFrame(video: HTMLVideoElement, time: number): { picture: CanvasImageSource; time: number; release: () => void } {
  if (typeof VideoFrame === "undefined") return { picture: video, time, release: noop };
  const picture = new VideoFrame(video);
  return { picture, time: picture.timestamp / MICROSECONDS, release: () => picture.close() };
}

/**
 * Steadies the clip in `video` while it plays, on the canvas laid over it. Returns a function that stops and leaves
 * the last frame drawn (on Skip the hero fades in over it).
 */
export function startVideoSteady(video: HTMLVideoElement): () => void {
  const canvas = video.parentElement?.querySelector<HTMLCanvasElement>(`[data-experience-part="${"steady" satisfies ExperiencePart}"]`);
  const context = canvas?.getContext("2d", { alpha: false });
  if (!canvas || !context) return noop;
  const { width, height } = karibuNdaniVideo;
  // The video covers the screen (every screen): video pixels to CSS pixels.
  const drawn = Math.max(window.innerWidth / width, window.innerHeight / height);
  // No finer than the screen shows, nor than the clip itself.
  const detail = Math.min(drawn * window.devicePixelRatio, 1);
  canvas.width = Math.round(width * detail);
  canvas.height = Math.round(height * detail);
  const enlargement = largestEnlargement(drawn);

  const apply = (callbackTime: number) => {
    const { picture, time, release } = takeFrame(video, callbackTime);
    const index = Math.round(time * steadyFrom.fps) - steadyFrom.frame;
    const steadied = index >= 0 && index < steadyShiftX.length;
    if (steadied) {
      const scale = (1 + (enlargement - 1) * envelopeAt(time)) * (1 + steadyZoomPercent[index] / PERCENT);
      const [x, y] = [steadyShiftX[index], steadyShiftY[index]];
      const left = x + width * (1 - scale) * HALF;
      const top = y + height * (1 - scale) * HALF;
      context.drawImage(picture, left * detail, top * detail, width * scale * detail, height * scale * detail);
      setClipMove({ x, y, scale, time });
    } else setClipMove(null);
    canvas.style.visibility = steadied ? "visible" : "hidden";
    release();
  };
  return onEachVideoFrame(video, apply);
}
