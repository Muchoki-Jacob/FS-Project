// The hero's moment cards in their row. On a wide screen they stand in one straight line (on request), always found from
// the first card on: each time they have slid off the screen, the row goes back to its start. On a smaller one they lie
// on a curved track: as the row scrolls sideways, each card sinks and turns by how far it is from the row's middle, so
// they swing past along an arc like a wheel turning. Pressing a card at the side brings it to the middle.
import { heroArc, heroMoments } from "@/content/hero";

/** Lays every card of `row` in its place now and on each scroll or resize; returns a stop function. */
export function startMomentArc(row: HTMLElement): () => void {
  const straight = window.matchMedia(heroArc.straightFrom);
  let frame = 0;

  const place = () => {
    frame = 0;
    if (straight.matches) {
      for (const card of Array.from(row.children) as HTMLElement[]) card.style.translate = card.style.rotate = "";
      return;
    }
    const middle = row.getBoundingClientRect().left + row.clientWidth / 2;
    for (const [index, card] of (Array.from(row.children) as HTMLElement[]).entries()) {
      const box = card.getBoundingClientRect();
      // How far from the middle, in card widths: 0 at the middle, ±1 one card along.
      const away = (box.left + box.width / 2 - middle) / box.width;
      // Each card a little off the curve by its own amount, so the row reads as a loose wave, not a drawn arc.
      const lift = heroMoments[index]?.lift ?? 0;
      card.style.translate = `0 ${heroArc.sink * away * away + lift}px`;
      card.style.rotate = `${heroArc.turn * away}deg`;
    }
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(place);
  };
  // A mouse cannot swipe the row, and its wheel scrolls the page on: pressing a card at the side brings it to the middle.
  const press = (event: MouseEvent) => {
    const card = Array.from(row.children).find((child) => child.contains(event.target as Node));
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  const open = () => {
    const start = row.children[straight.matches ? heroArc.straightStartCard : heroArc.startCard] as HTMLElement | undefined;
    if (!start) return;
    const box = start.getBoundingClientRect();
    const rowLeft = row.getBoundingClientRect().left;
    const left = row.scrollLeft + box.left - rowLeft - (row.clientWidth - box.width) / 2;
    row.scrollTo({ left, behavior: "instant" });
  };
  // Out of sight, so the visitor never sees the row jump; whichever way they come back, it stands at its start.
  const outOfSight = new IntersectionObserver(([entry]) => {
    if (straight.matches && !entry.isIntersecting) open();
  });

  open();
  place();
  row.addEventListener("scroll", schedule, { passive: true });
  row.addEventListener("click", press);
  window.addEventListener("resize", schedule);
  straight.addEventListener("change", open);
  outOfSight.observe(row);
  return () => {
    cancelAnimationFrame(frame);
    row.removeEventListener("scroll", schedule);
    row.removeEventListener("click", press);
    window.removeEventListener("resize", schedule);
    straight.removeEventListener("change", open);
    outOfSight.disconnect();
  };
}
