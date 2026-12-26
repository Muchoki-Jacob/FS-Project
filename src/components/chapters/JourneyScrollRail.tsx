"use client";
// The journey's scrollbar: shows from the hero on, where the page begins to scroll.
import { ScrollRail } from "@/components/ui/ScrollRail";
import { useJourney } from "@/hooks/useJourney";

export function JourneyScrollRail() {
  const { scrollReady } = useJourney();
  return <ScrollRail shown={scrollReady} />;
}
