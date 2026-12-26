// Ties the move from one section into the next, through its big screen, to the scroll while `active`. `runwayRef` is the
// stretch of page scrolled through; `sectionRef` the section reached; `fromId` the one it is reached from. `onPlace`
// hears whether the visitor is in the next section yet (pass the same function each time, so the move is set up once).
import { useEffect, type RefObject } from "react";
import { createIntoScreen } from "@/animations/intoScreen";
import { followSection } from "@/animations/scrollEngine";
import type { IntoScreenPlan } from "@/types/intoScreen";
import { useReducedMotion } from "./useReducedMotion";

type IntoScreen = {
  runwayRef: RefObject<HTMLElement | null>;
  sectionRef: RefObject<HTMLElement | null>;
  fromId: string;
  plan: IntoScreenPlan;
  active: boolean;
  onPlace: (arrived: boolean) => void;
};

export function useIntoScreen({ runwayRef, sectionRef, fromId, plan, active, onPlace }: IntoScreen) {
  const calm = useReducedMotion();
  useEffect(() => {
    const runway = runwayRef.current;
    const section = sectionRef.current;
    const from = document.getElementById(fromId);
    if (!active || !runway || !section || !from) return;
    const move = createIntoScreen(from, section, plan, calm);
    return followSection(runway, {
      smooth: calm ? 0 : plan.smooth,
      onMeasure: move.measure,
      onProgress: (progress) => {
        move.show(progress);
        onPlace(progress >= plan.arrivedAt);
      },
    });
  }, [runwayRef, sectionRef, fromId, plan, active, onPlace, calm]);
}
