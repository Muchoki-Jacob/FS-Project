// The single hook where the journey goes on after the Karibu ndani walk: called as the walk reaches the tunnel (or the
// last still has shown, or on Skip). Through the tunnel comes the hero. The scrolling after it is set up only once the
// hero has come in: measuring the page takes a moment, and in the middle of the zoom that was felt as a pause.
import { heroTimings } from "@/content/hero";
import { enterHero, freeScroll, getJourney, isPastWalk } from "@/lib/journeyStore";

const MS_PER_SECOND = 1000;

export function onWalkInComplete(): void {
  if (isPastWalk(getJourney().step)) return;
  enterHero();
  window.setTimeout(freeScroll, heroTimings.scrollAfter * MS_PER_SECOND);
}
