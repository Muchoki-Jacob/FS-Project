// React hook that is true once the visitor has opened the gate and the journey has begun.
import { useSyncExternalStore } from "react";
import { isGateOpen, isGateOpenOnServer, subscribeToJourney } from "@/lib/journeyStore";

export function useGateOpen(): boolean {
  return useSyncExternalStore(subscribeToJourney, isGateOpen, isGateOpenOnServer);
}
