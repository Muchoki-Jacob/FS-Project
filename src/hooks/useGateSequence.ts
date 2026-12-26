// React hook that runs the landing gate: closed, "Karibu ndani" (camera push, doors swing open), inside (brand text
// and "Walk In"), then walking: the Karibu ndani video takes over the screen (components/chapters/KaribuNdaniChapter).
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { createCameraRig, type CameraRig } from "@/animations/gateCamera";
import { playGateOpening, setDoorsAjar, type GateStep } from "@/animations/gateTimeline";
import type { DoorwayShare, ShareBox } from "@/lib/gateCamera";
import { beginWalkIn, reachInside } from "@/lib/journeyStore";
import { useEscapeKey } from "./useEscapeKey";
import { useJourney } from "./useJourney";
import { useScrollLock } from "./useScrollLock";

export type GatePhase = "closed" | "opening" | "inside" | "walking";

type GateSequenceOptions = {
  /** The doorway and its stone ring on the stage: the camera works out where to stop when "Karibu ndani" is pressed. */
  doorway: DoorwayShare;
  ring: ShareBox;
  /** Short fades instead of movement (reduced motion). */
  calm: boolean;
  /** The brand text shown once the doors are open: the camera stops with the whole stone ring below it. */
  brandTextRef: RefObject<HTMLDivElement | null>;
};

export function useGateSequence({ doorway, ring, calm, brandTextRef }: GateSequenceOptions) {
  const [phase, setPhase] = useState<GatePhase>("closed");
  /** The full-screen gate layer: the timeline finds the stage's moving parts inside it. */
  const layerRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef<GateStep | null>(null);
  const rigRef = useRef<CameraRig | null>(null);
  const measureTextBottom = useCallback(() => brandTextRef.current?.getBoundingClientRect().bottom ?? 0, [brandTextRef]);

  function comeIn() {
    const layer = layerRef.current;
    if (!layer) return;
    setPhase("opening");
    // The text is laid out (still unseen) before it fades in, so its lower edge can be measured now.
    const rig = createCameraRig(layer, doorway, ring, measureTextBottom());
    rigRef.current = rig;
    stepRef.current = playGateOpening(layer, rig, calm, () => {
      stepRef.current = null;
      setPhase("inside");
      reachInside();
    });
  }

  function walkIn() {
    setPhase("walking");
    beginWalkIn();
  }

  // Escape jumps to the end of the step that is playing (the Skip button was removed on request, 2026-12-22).
  const skip = useCallback(() => stepRef.current?.finish(), []);
  const moving = phase === "opening";

  // Up to the hero every step is played, not scrolled; from the hero on the page scrolls.
  const { step: journeyStep, scrollReady } = useJourney();
  useScrollLock(!scrollReady);
  useEscapeKey(moving, skip);
  useEffect(() => () => stepRef.current?.cancel(), []);
  // The doors rest slightly ajar from the first frame (a still pose, so reduced motion keeps it too).
  useEffect(() => {
    if (layerRef.current) setDoorsAjar(layerRef.current);
  }, []);

  // The header's button may start the walk too (lib/journeyStore.ts).
  const left = journeyStep !== "gate" && journeyStep !== "inside";
  // A phone turned sideways, or a window resized, once the camera has set off: the gate is framed again for the new shape.
  // Listening from the opening on, so it goes before "Step In" is seated in that picture (useDoorwaySeat).
  const framed = phase !== "closed" && !left;
  useLayoutEffect(() => {
    if (!framed) return;
    const refit = () => rigRef.current?.refit(measureTextBottom());
    window.addEventListener("resize", refit);
    return () => window.removeEventListener("resize", refit);
  }, [framed, measureTextBottom]);
  return { phase: left ? "walking" : phase, layerRef, comeIn, walkIn };
}
