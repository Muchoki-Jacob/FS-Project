// Plays the part of the Karibu ndani video that is shown: cued at its start before it is needed, started only when it
// can play through, paused and held at its end. Reports when it stops or cannot play (the stills take over then).
// Muted and inline, so browsers allow it to start without sound or controls.

/** HTMLMediaElement.HAVE_METADATA: its length is known, so it can be cued. */
const HAVE_METADATA = 1;
/** HTMLMediaElement.HAVE_ENOUGH_DATA: the browser expects to play on without stopping to load. */
const HAVE_ENOUGH_DATA = 4;
const MS_PER_SECOND = 1000;
/** Closer than this (seconds) counts as already there. */
const CUE_TOLERANCE = 0.02;
/** The slowest playback rate browsers accept; below it the clip is close enough to stop. */
const SLOWEST_RATE = 0.0625;
const NORMAL_RATE = 1;

/** `settleFrom`: from here the clip slows evenly to a stop at `to` (as if braking), instead of halting. */
type Part = { readonly from: number; readonly to: number; readonly settleFrom: number };

// Braking evenly: the pace falls with the square root of the distance left, reaching nothing at `to`.
const settleRate = ({ to, settleFrom }: Part, time: number) =>
  time <= settleFrom ? NORMAL_RATE : Math.sqrt(Math.max(to - time, 0) / (to - settleFrom));

type PlayHandlers = {
  /** Its first frames are on screen. */
  onPlaying: () => void;
  /** It reached the end of the part and holds that frame. */
  onStopped: () => void;
  /** It failed to load, refused to play, or was not ready in time. */
  onFail: () => void;
};

/** Moves `video` to `at` (seconds) as soon as it can, then calls onThere once that frame is ready to show. */
export function cueVideo(video: HTMLVideoElement, at: number, onThere: () => void = () => undefined): void {
  const seek = () => {
    if (Math.abs(video.currentTime - at) < CUE_TOLERANCE && !video.seeking) {
      onThere();
      return;
    }
    video.addEventListener("seeked", onThere, { once: true });
    video.currentTime = at;
  };
  if (video.readyState >= HAVE_METADATA) seek();
  else video.addEventListener("loadedmetadata", seek, { once: true });
}

/** How long the clip plays unseen to warm up (its first half second is still, so nothing is missed). */
const PRIME_SECONDS = 0.25;

/**
 * Warms `video` up before it is needed: once it can play through, plays it unseen for a moment and puts it back at
 * `at`, so the browser has its decoder running and frames drawn, and the first real play starts as smoothly as a
 * replay. Returns a function that stops the warm-up (call it before playing for real).
 */
export function primeVideo(video: HTMLVideoElement, at: number): () => void {
  let timer = 0;
  let stopped = false;
  const warm = () => {
    if (stopped) return;
    video.play().then(() => {
      timer = window.setTimeout(() => {
        if (stopped) return;
        video.pause();
        cueVideo(video, at);
      }, PRIME_SECONDS * MS_PER_SECOND);
    }, () => cueVideo(video, at));
  };
  if (video.readyState >= HAVE_ENOUGH_DATA) warm();
  else video.addEventListener("canplaythrough", warm, { once: true });
  return () => {
    if (stopped) return;
    stopped = true;
    window.clearTimeout(timer);
    video.removeEventListener("canplaythrough", warm);
  };
}

/**
 * Plays `part` of `video` as soon as it can play through (at once if it already can), giving up after
 * `waitSeconds`. Returns a stop function (Skip, or leaving the page), after which no handler is called.
 */
export function playPart(video: HTMLVideoElement, part: Part, handlers: PlayHandlers, waitSeconds: number): () => void {
  let started = false;
  let settled = false;
  let frame = 0;

  const cleanUp = () => {
    settled = true;
    window.clearTimeout(deadline);
    window.cancelAnimationFrame(frame);
    video.removeEventListener("canplaythrough", start);
    video.removeEventListener("ended", stop);
    video.removeEventListener("error", fail);
  };
  // Checked every screen refresh: it slows into the end of the part and stops there.
  const watchForEnd = () => {
    const rate = settleRate(part, video.currentTime);
    if (video.currentTime >= part.to || rate < SLOWEST_RATE) stop();
    else {
      video.playbackRate = rate;
      frame = window.requestAnimationFrame(watchForEnd);
    }
  };
  function start() {
    if (started || settled) return;
    started = true;
    window.clearTimeout(deadline);
    cueVideo(video, part.from, () => {
      if (settled) return;
      video.playbackRate = NORMAL_RATE;
      video.play().then(() => {
        if (settled) return;
        handlers.onPlaying();
        watchForEnd();
      }, fail);
    });
  }
  function stop() {
    if (settled) return;
    cleanUp();
    video.pause();
    handlers.onStopped();
  }
  function fail() {
    if (settled) return;
    cleanUp();
    video.pause();
    handlers.onFail();
  }

  const deadline = window.setTimeout(() => !started && fail(), waitSeconds * MS_PER_SECOND);
  video.addEventListener("canplaythrough", start);
  video.addEventListener("ended", stop);
  video.addEventListener("error", fail);
  if (video.error) fail();
  else if (video.readyState >= HAVE_ENOUGH_DATA) start();

  return () => {
    if (settled) return;
    cleanUp();
    video.pause();
  };
}

/** Whether `video` can show a frame at all (it has loaded without error). */
export const videoUsable = (video: HTMLVideoElement | null): video is HTMLVideoElement =>
  !!video && !video.error && video.readyState >= HAVE_METADATA;
