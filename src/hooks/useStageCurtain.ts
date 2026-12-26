// Ties the events stage's curtain to the scroll while `active`: `runwayRef` is the stretch of page that leads to the stage.
// `onOpen` hears whether it is open yet (pass the same function each time, so the curtain is set up once).
import { useEffect, type RefObject } from "react";
import { followSection } from "@/animations/scrollEngine";
import { createStageCurtain } from "@/animations/stageCurtain";
import { comeAliveToStage } from "@/content/comeAliveMotion";
import { useReducedMotion } from "./useReducedMotion";

type StageCurtain = {
  runwayRef: RefObject<HTMLElement | null>;
  stageRef: RefObject<HTMLElement | null>;
  active: boolean;
  onOpen: (open: boolean) => void;
};

export function useStageCurtain({ runwayRef, stageRef, active, onOpen }: StageCurtain) {
  const calm = useReducedMotion();
  useEffect(() => {
    const runway = runwayRef.current;
    const stage = stageRef.current;
    if (!active || !runway || !stage) return;
    const curtain = createStageCurtain(stage, calm, onOpen);
    // The same smoothing as the move into the stage, so the two run as one.
    return followSection(runway, { smooth: calm ? 0 : comeAliveToStage.smooth, onMeasure: curtain.measure, onProgress: curtain.show });
  }, [runwayRef, stageRef, active, onOpen, calm]);
}
