// React hook that returns the size of the visible page area in CSS pixels, updated on resize.
import { useSyncExternalStore } from "react";
import type { ViewSize } from "@/lib/imageFit";

// A typical desktop window until the browser reports the real one.
const SERVER_SIZE: ViewSize = { width: 1440, height: 900 };

let cachedSize: ViewSize = SERVER_SIZE;

function subscribe(onChange: () => void): () => void {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

// clientWidth/Height match the fixed full-screen layers exactly (they leave out any scrollbar).
// The same object is returned until the size really changes, as useSyncExternalStore requires.
function getSnapshot(): ViewSize {
  const { clientWidth: width, clientHeight: height } = document.documentElement;
  if (width !== cachedSize.width || height !== cachedSize.height) cachedSize = { width, height };
  return cachedSize;
}

function getServerSnapshot(): ViewSize {
  return SERVER_SIZE;
}

export function useViewportSize(): ViewSize {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
