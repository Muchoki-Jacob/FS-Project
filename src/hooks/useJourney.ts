// React hook that reads the shared journey state (lib/journeyStore.ts) and re-renders when it changes.
import { useSyncExternalStore } from "react";
import { getJourney, getServerJourney, subscribeToJourney, type JourneyState } from "@/lib/journeyStore";

export function useJourney(): JourneyState {
  return useSyncExternalStore(subscribeToJourney, getJourney, getServerJourney);
}
