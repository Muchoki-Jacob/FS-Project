// React hook that moves through `count` pictures one after another, for ever, while `active`; `next` moves on at once (and the
// wait starts afresh). `before` is the picture just left, still showing beneath the new one.
import { useCallback, useEffect, useState } from "react";

const MS_PER_SECOND = 1000;

export function useSlides(count: number, holdSeconds: number, active: boolean) {
  const [{ now, before }, setShown] = useState<{ now: number; before: number | null }>({ now: 0, before: null });
  const next = useCallback(() => setShown(({ now: last }) => ({ now: (last + 1) % count, before: last })), [count]);

  useEffect(() => {
    if (!active || count < 2) return;
    const timer = window.setTimeout(next, holdSeconds * MS_PER_SECOND);
    return () => window.clearTimeout(timer);
  }, [active, count, holdSeconds, next, now]);

  return { now, before, next };
}
