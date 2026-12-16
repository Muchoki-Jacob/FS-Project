// React hook that becomes true once every picture in `sources` has downloaded and decoded, ready to draw at once.
import { useEffect, useState } from "react";

export function useImagesReady(sources: readonly string[]): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let current = true;
    // A picture that fails to load still counts as settled, so the page is never stuck waiting.
    const settled = sources.map((source) => {
      const image = new Image();
      image.src = source;
      return image.decode().catch(() => undefined);
    });
    Promise.all(settled).then(() => {
      if (current) setReady(true);
    });
    return () => {
      current = false;
    };
  }, [sources]);

  return ready;
}
