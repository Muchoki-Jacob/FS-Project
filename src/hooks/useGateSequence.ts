// React hook that runs the gate sequence: closed, "Come In" (doors open, camera travels in), inside (brand
// text and "Walk In"), walking toward the screen, then open (handed over to the Arrival chapter).
import { useCallback, useEffect, useRef, useState } from "react";
import { createGateMotion, playGateOpening, playWalkIn, type GateStep } from "@/animations/gateTimeline";
import { markGateOpen } from "@/lib/journeyStore";
import { useEscapeKey } from "./useEscapeKey";
import { useScrollLock } from "./useScrollLock";

export type GatePhase = "closed" | "opening" | "inside" | "walking" | "open";

type GateSequenceOptions = {
  doorsOpenRadians: number;
  /** Short crossfades instead of movement (reduced motion, or no WebGL to move). */
  calm: boolean;
};

export function useGateSequence({ doorsOpenRadians, calm }: GateSequenceOptions) {
  const [phase, setPhase] = useState<GatePhase>("closed");
  const [motion] = useState(createGateMotion);
  const stepRef = useRef<GateStep | null>(null);

  // Skip (button or Escape) works from any step once the visitor has chosen to come in.
  const finish = useCallback(() => {
    stepRef.current?.cancel();
    stepRef.current = null;
    setPhase("open");
    markGateOpen();
  }, []);

  function comeIn() {
    setPhase("opening");
    stepRef.current = playGateOpening(motion, doorsOpenRadians, calm, () => {
      stepRef.current = null;
      setPhase("inside");
    });
  }

  function walkIn() {
    setPhase("walking");
    stepRef.current = playWalkIn(motion, calm, finish);
  }

  // Scrolling stays locked until the visitor has walked in, so each step has one clear action.
  useScrollLock(phase !== "open");
  useEscapeKey(phase !== "closed" && phase !== "open", finish);
  useEffect(() => () => stepRef.current?.cancel(), []);

  return { phase, motion, comeIn, walkIn, skip: finish };
}
