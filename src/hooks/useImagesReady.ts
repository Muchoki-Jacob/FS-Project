// React hook that becomes true once every picture in `sources` has downloaded and decoded, ready to draw at once,
// or after `longestWaitSeconds` at the latest (a slow or failed picture never keeps the page waiting for good), and never
// before `shortestWaitSeconds`.
import { useEffect, useState } from "react";

const MS_PER_SECOND = 1000;

export function useImagesReady(sources: readonly string[], longestWaitSeconds: number, shortestWaitSeconds: number): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let current = true;
    const showAnyway = window.setTimeout(() => setReady(true), longestWaitSeconds * MS_PER_SECOND);
    // A picture that fails to load still counts as settled, so the page is never stuck waiting.
    const settled = sources.map((source) => {
      const image = new Image();
      image.src = source;
      return image.decode().catch(() => undefined);
    });
    let shortest = 0;
    const stayed = new Promise<void>((resolve) => {
      shortest = window.setTimeout(resolve, shortestWaitSeconds * MS_PER_SECOND);
    });
    Promise.all([stayed, ...settled]).then(() => {
      if (current) setReady(true);
    });
    return () => {
      current = false;
      window.clearTimeout(showAnyway);
      window.clearTimeout(shortest);
    };
  }, [sources, longestWaitSeconds, shortestWaitSeconds]);

  return ready;
}
