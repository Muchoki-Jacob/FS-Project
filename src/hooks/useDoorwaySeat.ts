// Where the "Step In" ticket sits: in the opening between the open doors, clear of both and above the doorstep, on any
// screen. Measured on the picture as it stands once the camera has stopped (`active`), and again when the window changes.
import { useLayoutEffect, useState, type RefObject } from "react";
import { doorOpening, gardenOpenImage } from "@/content/gateScene";
import { doorwaySeat, type Seat } from "@/lib/doorwaySeat";
import { findGateParts } from "@/lib/gateParts";

export function useDoorwaySeat(layerRef: RefObject<HTMLElement | null>, active: boolean): Seat | null {
  const [seat, setSeat] = useState<Seat | null>(null);
  useLayoutEffect(() => {
    if (!active) return;
    const measure = () => {
      const [garden] = layerRef.current ? findGateParts(layerRef.current, "garden") : [];
      if (garden) setSeat(doorwaySeat(garden.getBoundingClientRect(), gardenOpenImage, doorOpening, window.innerHeight));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [layerRef, active]);
  return seat;
}
