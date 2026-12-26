// Plays the finished walk video from its start to its end: warmed up before it is needed, started only when it can play
// through. Reports when it ends or cannot play (the stills take over then). Muted and inline, so browsers allow it to
// start without sound or controls.

/** HTMLMediaElement.HAVE_ENOUGH_DATA: the browser expects to play on without stopping to load. */
const HAVE_ENOUGH_DATA = 4;
const MS_PER_SECOND = 1000;
/** How long the video plays unseen to warm up (its first moments are still, so nothing is missed). */
const PRIME_SECONDS = 0.25;

type PlayHandlers = {
  /** Its first frames are on screen. */
  onPlaying: () => void;
  /** It has ended and holds its last frame. */
  onEnded: () => void;
  /** It failed to load, refused to play, or was not ready in time. */
  onFail: () => void;
};

/**
 * Warms `video` up before it is needed: once it can play through, plays it unseen for a moment and puts it back at
 * its start, so the browser has its decoder running and frames drawn, and the first real play starts as smoothly as a
 * replay. Returns a function that stops the warm-up (call it before playing for real).
 */
export function primeVideo(video: HTMLVideoElement): () => void {
  let timer = 0;
  let stopped = false;
  const rewind = () => {
    if (stopped) return;
    video.pause();
    video.currentTime = 0;
  };
  const warm = () => {
    if (stopped) return;
    video.play().then(() => {
      timer = window.setTimeout(rewind, PRIME_SECONDS * MS_PER_SECOND);
    }, rewind);
  };
  if (video.readyState >= HAVE_ENOUGH_DATA) warm();
  else video.addEventListener("canplaythrough", warm, { once: true });
  return () => {
    stopped = true;
    window.clearTimeout(timer);
    video.removeEventListener("canplaythrough", warm);
  };
}

/**
 * Plays `video` from its start as soon as it can play through (at once if it already can), giving up after
 * `waitSeconds`. Returns a stop function (Skip, or leaving the page), after which no handler is called.
 */
export function playVideo(video: HTMLVideoElement, handlers: PlayHandlers, waitSeconds: number): () => void {
  let started = false;
  let settled = false;

  const settle = () => {
    settled = true;
    window.clearTimeout(deadline);
    video.removeEventListener("canplaythrough", start);
    video.removeEventListener("ended", end);
    video.removeEventListener("error", fail);
  };
  const play = () => {
    if (settled) return;
    video.play().then(() => !settled && handlers.onPlaying(), fail);
  };
  function start() {
    if (started || settled) return;
    started = true;
    window.clearTimeout(deadline);
    if (video.currentTime === 0 && !video.seeking) return play();
    video.addEventListener("seeked", play, { once: true });
    video.currentTime = 0;
  }
  function end() {
    if (settled) return;
    settle();
    handlers.onEnded();
  }
  function fail() {
    if (settled) return;
    settle();
    video.pause();
    handlers.onFail();
  }

  const deadline = window.setTimeout(() => !started && fail(), waitSeconds * MS_PER_SECOND);
  video.addEventListener("canplaythrough", start);
  video.addEventListener("ended", end);
  video.addEventListener("error", fail);
  if (video.error) fail();
  else if (video.readyState >= HAVE_ENOUGH_DATA) start();

  return () => {
    if (settled) return;
    settle();
    video.pause();
  };
}
