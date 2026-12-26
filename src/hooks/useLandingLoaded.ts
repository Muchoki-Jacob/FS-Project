// React hook that becomes true a short while after the page has fully loaded, so heavy follow-on media (the Karibu
// ndani video) is only fetched once the landing has everything it needs.
import { useEffect, useState } from "react";

const MS_PER_SECOND = 1000;

export function useLandingLoaded(delaySeconds: number): boolean {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let timer = 0;
    const wait = () => {
      timer = window.setTimeout(() => setLoaded(true), delaySeconds * MS_PER_SECOND);
    };
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });
    return () => {
      window.removeEventListener("load", wait);
      window.clearTimeout(timer);
    };
  }, [delaySeconds]);

  return loaded;
}
