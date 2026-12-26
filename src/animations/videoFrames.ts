// Calls back once for every new frame of a playing video, with that frame's own time, so anything moved with the clip
// is drawn together with the frame it belongs to. Where the browser cannot (no requestVideoFrameCallback), once per
// screen refresh with the playing time.

/** Calls `onFrame` with each new frame's time (seconds) until the returned function is called. */
export function onEachVideoFrame(video: HTMLVideoElement, onFrame: (time: number) => void): () => void {
  const byFrame = typeof video.requestVideoFrameCallback === "function";
  let stopped = false;
  let request = 0;
  const next = () => {
    if (stopped) return;
    if (byFrame) {
      request = video.requestVideoFrameCallback((_now, frame) => {
        if (stopped) return;
        onFrame(frame.mediaTime);
        next();
      });
    } else {
      request = window.requestAnimationFrame(() => {
        if (stopped) return;
        onFrame(video.currentTime);
        next();
      });
    }
  };
  next();
  return () => {
    stopped = true;
    if (byFrame) video.cancelVideoFrameCallback(request);
    else window.cancelAnimationFrame(request);
  };
}

/** Calls `onThere` once, when the playing `video` has shown the moment `at` (seconds), unless stopped before. */
export function whenVideoReaches(video: HTMLVideoElement, at: number, onThere: () => void): () => void {
  const stop = onEachVideoFrame(video, (time) => {
    if (time < at) return;
    stop();
    onThere();
  });
  return stop;
}
