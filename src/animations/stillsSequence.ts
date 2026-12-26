// Steps through a row of stills on a timer (reduced motion, or the video cannot play): each is shown, fades in, holds,
// then the next follows; after the last has faded in, onDone is called.

const MS_PER_SECOND = 1000;

type StillsTimings = { readonly stillFade: number; readonly stillHold: number };

/**
 * Shows stills `from` to `count - 1` in turn by calling onShow with each index. Returns a stop function, after which
 * nothing more is called.
 */
export function playStills(
  from: number,
  count: number,
  { stillFade, stillHold }: StillsTimings,
  onShow: (index: number) => void,
  onDone: () => void,
): () => void {
  const timers: number[] = [];
  const step = (stillFade + stillHold) * MS_PER_SECOND;
  for (let index = from; index < count; index += 1) {
    // The first one is shown at once (on the next tick, never in the middle of the caller's own work).
    timers.push(window.setTimeout(() => onShow(index), (index - from) * step));
  }
  const lastShownAt = (count - 1 - from) * step;
  timers.push(window.setTimeout(onDone, lastShownAt + stillFade * MS_PER_SECOND));
  return () => timers.forEach((timer) => window.clearTimeout(timer));
}
