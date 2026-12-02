"use client";
// TEMPORARY Phase 2 check, not a story chapter: wires scroll progress to the readout and scroll cue.
// Delete when the first real chapters arrive in Phase 3.
import { copy } from "@/content/copy";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { ProgressReadout } from "@/components/ui/ProgressReadout";
import { ScrollCue } from "@/components/ui/ScrollCue";

// Hide the cue just before the very end, where there is nothing left to scroll to.
const CUE_HIDE_AT_PROGRESS = 0.98;
// Enough page length to scroll through and watch the value change.
const SCROLL_TRACK_HEIGHT = "h-[400vh]";

export function DevScrollCheck() {
  const progress = useScrollProgress();

  return (
    <>
      <div className={SCROLL_TRACK_HEIGHT} aria-hidden="true" />
      <ProgressReadout progress={progress} />
      <ScrollCue label={copy.scrollCue.label} visible={progress < CUE_HIDE_AT_PROGRESS} />
    </>
  );
}
