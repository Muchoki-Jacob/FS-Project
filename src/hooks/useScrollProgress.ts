// React hook that returns the live page scroll progress (0 to 1) from the shared scroll engine.
import { useSyncExternalStore } from "react";
import {
  getScrollProgress,
  getServerScrollProgress,
  subscribeToScrollProgress,
} from "@/animations/scrollEngine";

export function useScrollProgress(): number {
  return useSyncExternalStore(subscribeToScrollProgress, getScrollProgress, getServerScrollProgress);
}
