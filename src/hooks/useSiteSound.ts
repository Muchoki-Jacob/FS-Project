// React hook for the site's sound: it begins with the visitor's first press anywhere (browsers allow none before), and
// this returns whether it is on, whether it is heard now, and a switch for it.
import { useEffect, useSyncExternalStore } from "react";
import { startSoundPlayer } from "@/lib/soundPlayer";
import { getServerSound, getSound, startSound, subscribeToSound, toggleSound } from "@/lib/soundStore";

export function useSiteSound() {
  const { on, hushed } = useSyncExternalStore(subscribeToSound, getSound, getServerSound);
  useEffect(() => {
    const stop = startSoundPlayer();
    document.addEventListener("click", startSound, { once: true });
    return () => {
      document.removeEventListener("click", startSound);
      stop();
    };
  }, []);
  return { on, playing: on && !hushed, toggle: toggleSound };
}
