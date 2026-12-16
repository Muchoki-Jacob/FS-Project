// React hook that runs the landing gate: closed, "Karibu ndani" (camera push, doors swing open), inside (brand text
// and "Walk In"), then walking: the walk-in takes over the screen (with reduced motion the gate fades over it).
import { useCallback, useEffect, useRef, useState } from "react";
import { createCameraRig } from "@/animations/gateCamera";
import { playCalmWalkIn, playGateOpening, setDoorsAjar, type GateStep } from "@/animations/gateTimeline";
import type { DoorwayShare, ShareBox } from "@/lib/gateCamera";
import { beginWalkIn, reachInside } from "@/lib/journeyStore";
import { useEscapeKey } from "./useEscapeKey";
import { useScrollLock } from "./useScrollLock";

export type GatePhase = "closed" | "opening" | "inside" | "walking";

type GateSequenceOptions = {
  /** The doorway and its stone ring on the stage: the camera works out where to stop when "Karibu ndani" is pressed. */
  doorway: DoorwayShare;
  ring: ShareBox;
  /** Short fades instead of movement (reduced motion). */
  calm: boolean;
  /** The walk-in is its still end frame (reduced motion): "Walk In" fades the gate away over it. */
  stillWalkIn: boolean;
};

export function useGateSequence({ doorway, ring, calm, stillWalkIn }: GateSequenceOptions) {
  const [phase, setPhase] = useState<GatePhase>("closed");
  /** The full-screen gate layer: the timeline finds the stage's moving parts inside it. */
  const layerRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef<GateStep | null>(null);

  function comeIn() {
    const layer = layerRef.current;
    if (!layer) return;
    setPhase("opening");
    stepRef.current = playGateOpening(layer, createCameraRig(layer, doorway, ring), calm, () => {
      stepRef.current = null;
      setPhase("inside");
      reachInside();
    });
  }

  function walkIn() {
    const layer = layerRef.current;
    if (!layer) return;
    setPhase("walking");
    beginWalkIn();
    if (stillWalkIn) stepRef.current = playCalmWalkIn(layer, () => (stepRef.current = null));
  }

  // Skip (button or Escape) jumps to the end of the step that is playing.
  const skip = useCallback(() => stepRef.current?.finish(), []);
  const moving = phase === "opening";

  // Scrolling stays locked until the visitor walks in: from then on, scrolling moves the walk-in.
  useScrollLock(phase !== "walking");
  useEscapeKey(moving, skip);
  useEffect(() => () => stepRef.current?.cancel(), []);
  // The doors rest slightly ajar from the first frame (a still pose, so reduced motion keeps it too).
  useEffect(() => {
    if (layerRef.current) setDoorsAjar(layerRef.current);
  }, []);

  return { phase, moving, layerRef, comeIn, walkIn, skip };
}
