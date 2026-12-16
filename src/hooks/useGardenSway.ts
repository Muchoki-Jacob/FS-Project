// React hook that keeps the garden's foliage patches (inside the gate layer) swaying while `enabled` is true.
import { useEffect, type RefObject } from "react";
import { startGardenSway } from "@/animations/gardenSway";
import type { SwayRegion } from "@/types/gate";

export function useGardenSway(layer: RefObject<HTMLElement | null>, regions: readonly SwayRegion[], enabled: boolean): void {
  useEffect(() => {
    if (!enabled || !layer.current) return;
    return startGardenSway(layer.current, regions);
  }, [layer, regions, enabled]);
}
