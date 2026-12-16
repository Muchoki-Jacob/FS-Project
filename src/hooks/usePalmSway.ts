// React hook that keeps the palm trees above the gate's wall swaying (on their canvases in the gate layer) while enabled.
import { useEffect, type RefObject } from "react";
import { startPalmSway } from "@/animations/palmSway";
import { findGateParts } from "@/lib/gateParts";
import type { PalmGroup } from "@/types/gate";

export function usePalmSway(layer: RefObject<HTMLElement | null>, src: string, groups: readonly PalmGroup[], enabled: boolean): void {
  useEffect(() => {
    if (!enabled || !layer.current) return;
    const canvases = findGateParts(layer.current, "palms");
    const stops = groups.flatMap((group, index) => {
      const canvas = canvases[index];
      return canvas instanceof HTMLCanvasElement ? [startPalmSway(canvas, src, group)] : [];
    });
    return () => stops.forEach((stop) => stop());
  }, [layer, src, groups, enabled]);
}
