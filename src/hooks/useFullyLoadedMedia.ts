// React hook that downloads a media file in full once `enabled`, and gives a local address for it, so playback never
// waits on the network mid-way (the first play is then as smooth as a replay). Falls back to the file's own address.
import { useEffect, useState } from "react";

export function useFullyLoadedMedia(src: string | undefined, enabled: boolean): string | undefined {
  const [local, setLocal] = useState<string>();

  useEffect(() => {
    if (!enabled || !src) return;
    const abort = new AbortController();
    let address = "";
    fetch(src, { signal: abort.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`${response.status}`);
        return response.blob();
      })
      .then((blob) => {
        address = URL.createObjectURL(blob);
        setLocal(address);
      })
      .catch(() => {
        if (!abort.signal.aborted) setLocal(src);
      });
    return () => {
      abort.abort();
      setLocal(undefined);
      if (address) URL.revokeObjectURL(address);
    };
  }, [src, enabled]);

  return local;
}
