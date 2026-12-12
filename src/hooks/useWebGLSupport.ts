// React hook that says whether WebGL is available. It cannot change during a visit.
import { useSyncExternalStore } from "react";
import { supportsWebGL } from "@/lib/webgl";

function subscribe(): () => void {
  return () => {};
}

// The server cannot know; assume WebGL until the browser has checked, so nothing flashes the fallback.
function getServerSnapshot(): boolean {
  return true;
}

export function useWebGLSupport(): boolean {
  return useSyncExternalStore(subscribe, supportsWebGL, getServerSnapshot);
}
