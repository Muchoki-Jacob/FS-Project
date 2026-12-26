// Into the tunnel: one zoom that never pauses. As the clip's own camera brakes at the mouth of the lantern tunnel, a push
// into its glowing middle takes over at the same pace and keeps speeding up, while the tunnel fades out and the hero in
// (on request, 2026-12-22). Once begun it runs on its own clock, so it goes on past the clip's last frame.
import { tunnelDive } from "@/content/karibuNdani";
import type { ExperiencePart } from "@/types/karibuNdani";
import { valueAt } from "./sunsetLight";

const PERCENT = 100;
const MS_PER_SECOND = 1000;
/** The longest step between two refreshes (seconds), so a hiccup never makes the view jump. */
const LONGEST_STEP = 0.05;
const noop = (): void => undefined;
const STAGE: ExperiencePart = "stage";
const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);
const within = (value: number, size: number) => Math.min(Math.max(value, 0), size);

// The tunnel's middle on screen (the clip's frame has stopped moving by now), as a transform origin for the stage.
function originOf(video: HTMLVideoElement): string {
  const rect = video.getBoundingClientRect();
  const [acrossShare, downShare] = tunnelDive.towards;
  const x = within(rect.left + acrossShare * rect.width, window.innerWidth);
  const y = within(rect.top + downShare * rect.height, window.innerHeight);
  return `${(x / window.innerWidth) * PERCENT}% ${(y / window.innerHeight) * PERCENT}%`;
}

// How fast the push itself grows the view, `elapsed` seconds in: the pace wanted, less what the clip's camera still gives.
function pushPace(elapsed: number): number {
  const { from, lasts, pace, clipPace } = tunnelDive;
  const wanted = pace.from + (pace.to - pace.from) * clamp01(elapsed / lasts) ** 2;
  return Math.max(wanted - valueAt(clipPace, from + elapsed), 0);
}

/**
 * Runs the push once `video` reaches `tunnelDive.from`, and calls `onThrough` once, at `tunnelDive.handOver`, for the hero
 * to dissolve in while the push goes on under it. It ends by itself; the returned function stops it where it is.
 */
export function startTunnelDive(video: HTMLVideoElement, onThrough: () => void): () => void {
  const stage = document.querySelector<HTMLElement>(`[data-experience-part="${STAGE}"]`);
  if (!stage) return noop;
  const { from, handOver, lasts } = tunnelDive;
  let request = 0;
  let last = 0;
  let elapsed = 0;
  let grown = 0;
  let through = false;
  const follow = (now: number) => {
    if (!last && video.currentTime >= from) {
      stage.style.transformOrigin = originOf(video);
      last = now;
    }
    if (last) {
      const step = Math.min((now - last) / MS_PER_SECOND, LONGEST_STEP);
      last = now;
      elapsed += step;
      grown += pushPace(elapsed) * step;
      stage.style.transform = `scale(${Math.exp(grown)})`;
    }
    if (!through && from + elapsed >= handOver) {
      through = true;
      onThrough();
    }
    if (elapsed < lasts) request = window.requestAnimationFrame(follow);
  };
  request = window.requestAnimationFrame(follow);
  return () => window.cancelAnimationFrame(request);
}
