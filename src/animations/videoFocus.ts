// Keeps what matters in view once the clip covers the screen and the hand-over has ended. A narrow (portrait) screen
// shows only part of each frame's width, so the frame pans across with every frame shown (the way through the doorway,
// the tents, then the hedge arch: videoFocusTrack). A wide window shows the whole width but crops the height, so as the
// walk reaches the hedge arch the frame slides to keep the arch's tip in view (stoppingArch). Both are done by
// archMoment.archFramedBy, so the frame holds still as the walk goes on into the tunnel. Either move stays within the frame's
// edges, so its end never shows; on a screen of the clip's own shape neither moves.
import { gsap } from "gsap";
import { archMoment, karibuNdaniTimings, karibuNdaniVideo, stoppingArch, videoFocusTrack } from "@/content/karibuNdani";
import { steadyShiftX, steadyShiftY } from "@/content/karibuNdaniSteady";
import { smoothTrackAt } from "@/lib/smoothTrack";
import type { ExperiencePart } from "@/types/karibuNdani";
import { smoothstep } from "./easing";

const HALF = 0.5;
/** How long the wide window's slide to the arch takes, ending as the clip starts braking. */
const SLIDE_SECONDS = 1;
/** One screen pixel more than the steadying's largest move, so no frame edge ever shows. */
const SAFETY_PIXELS = 1;
const noop = (): void => undefined;
/**
 * How quickly the move follows its target (seconds to close most of the gap): the clip's running time advances
 * unevenly from one refresh to the next, so following it exactly made the move judder; this irons that out and
 * softens where the move meets the frame's edge, while still settling exactly on the stop.
 */
const FOLLOW_SECONDS = 0.15;
const MS = 1000;
/** Close enough to the target to stop moving (CSS pixels). */
const SETTLED_PIXELS = 0.05;

const FRAME: ExperiencePart = "frame";
const largest = (values: readonly number[]) => values.reduce((most, value) => Math.max(most, Math.abs(value)), 0);
const clamp = (value: number, room: number) => Math.min(Math.max(value, -room), room);
const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);

// Where the middle of the view should be down the frame at `time` (a share): the middle, then over the second before
// the walk brakes sliding so the arch's tip (with its margin) is the view's top, unless the whole arch fits anyway.
// It is done before the braking: in slow motion the clip's frames come in steps, and a move gliding under them reads
// as shaking (2026-12-18). The tip is at its highest in the stopping frame, so it stays in view throughout.
function middleDownAt(time: number, shownShare: number): number {
  const { tip, path, margin } = stoppingArch;
  const archFits = path - tip + margin <= shownShare;
  const end = archFits ? (tip + path) * HALF : tip - margin + shownShare * HALF;
  const sliding = smoothstep(clamp01((time - archMoment.archFramedBy + SLIDE_SECONDS) / SLIDE_SECONDS));
  return HALF + (end - HALF) * sliding;
}

// The move (CSS pixels) that brings what matters at `time` to the screen's middle.
function moveAt(time: number): { x: number; y: number } {
  const { width, height } = karibuNdaniVideo;
  const { innerWidth: screenWidth, innerHeight: screenHeight } = window;
  const pixel = Math.max(screenWidth / width, screenHeight / height);
  const [drawnWidth, drawnHeight] = [width * pixel, height * pixel];
  const roomX = Math.max((drawnWidth - screenWidth) * HALF - largest(steadyShiftX) * pixel - SAFETY_PIXELS, 0);
  const roomY = Math.max((drawnHeight - screenHeight) * HALF - largest(steadyShiftY) * pixel - SAFETY_PIXELS, 0);
  const x = (HALF - smoothTrackAt(videoFocusTrack, time)) * drawnWidth;
  const y = (HALF - middleDownAt(time, screenHeight / drawnHeight)) * drawnHeight;
  return { x: clamp(x, roomX), y: clamp(y, roomY) };
}

const findFrame = (video: HTMLVideoElement) => video.closest<HTMLElement>(`[data-experience-part="${FRAME}"]`);

/**
 * Moves the clip's frame on every screen refresh while `video` plays, from the clip's running time. Not per video
 * frame: as the clip brakes, new frames come further and further apart, and a move made only with each one went in
 * visible steps (a shaky stop on a phone, 2026-12-18). The running time slows smoothly with the braking, so the move
 * glides to a stop with it. Returns a function that stops it.
 */
export function startVideoFocus(video: HTMLVideoElement): () => void {
  const frame = findFrame(video);
  if (!frame) return noop;
  let request = 0;
  let before = 0;
  // Where the frame is now: centred, as the hand-over leaves it.
  const at = { x: 0, y: 0 };
  const follow = (now: number) => {
    const time = video.currentTime;
    // Until the hand-over has ended it owns the frame's move.
    if (time >= karibuNdaniTimings.handOver.to) {
      const target = moveAt(time);
      const share = before ? 1 - Math.exp(-(now - before) / MS / FOLLOW_SECONDS) : 1;
      const gap = { x: target.x - at.x, y: target.y - at.y };
      if (Math.abs(gap.x) > SETTLED_PIXELS || Math.abs(gap.y) > SETTLED_PIXELS) {
        at.x += gap.x * share;
        at.y += gap.y * share;
        gsap.set(frame, { ...at, force3D: true });
      }
    }
    before = now;
    request = window.requestAnimationFrame(follow);
  };
  request = window.requestAnimationFrame(follow);
  return () => window.cancelAnimationFrame(request);
}
