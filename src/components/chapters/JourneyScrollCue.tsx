"use client";
// Journey-wide scroll cue: shown whenever the visitor must scroll to continue (gate open, end not reached).
import { copy } from "@/content/copy";
import { useGateOpen } from "@/hooks/useGateOpen";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { ScrollCue } from "@/components/ui/ScrollCue";

// Hide the cue just before the very end, where there is nothing left to scroll to.
const CUE_HIDE_AT_PROGRESS = 0.98;

export function JourneyScrollCue() {
  const gateOpen = useGateOpen();
  const progress = useScrollProgress();

  return (
    <ScrollCue label={copy.scrollCue.label} visible={gateOpen && progress < CUE_HIDE_AT_PROGRESS} />
  );
}
