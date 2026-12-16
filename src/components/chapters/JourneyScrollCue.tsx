"use client";
// Journey-wide scroll cue: shown whenever the visitor must scroll to continue (during the walk-in, not yet at its stop).
import { copy } from "@/content/copy";
import { useJourney } from "@/hooks/useJourney";
import { ScrollCue } from "@/components/ui/ScrollCue";

export function JourneyScrollCue() {
  const { step, atEnd } = useJourney();
  return <ScrollCue label={copy.scrollCue.label} visible={step === "walkIn" && !atEnd} />;
}
