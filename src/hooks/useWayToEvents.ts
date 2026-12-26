// Carries the visitor on to the events once the header's button is pressed, from wherever they are: gently through the
// sections still ahead. Their own scroll or touch takes over at any moment.
import { useEffect } from "react";
import { scrollThrough, windowsTo } from "@/animations/scrollEngine";
import { glideToEvents } from "@/content/comeAliveMotion";
import { endHeading } from "@/lib/journeyStore";
import { EVENTS_RUNWAY_ID } from "@/lib/sectionIds";
import { useJourney } from "./useJourney";
import { useReducedMotion } from "./useReducedMotion";

export function useWayToEvents(): void {
  const { scrollReady: ready, heading } = useJourney();
  const calm = useReducedMotion();
  // Before the hero the page cannot scroll yet: the walk through the grounds plays first, as after "Walk In".
  useEffect(() => {
    if (!heading || !ready) return;
    const go = () => {
      const seconds = calm ? glideToEvents.calm : Math.max(windowsTo(EVENTS_RUNWAY_ID) * glideToEvents.perWindow, glideToEvents.shortest);
      scrollThrough(EVENTS_RUNWAY_ID, seconds, endHeading);
    };
    const wait = window.setTimeout(go, heading === "fromGate" ? glideToEvents.heroSeen * 1000 : 0);
    return () => window.clearTimeout(wait);
  }, [heading, ready, calm]);
}
