// Keeps the page's own scrollbar in step with the page, and lets its handle be dragged or its track be pressed.
import { useEffect, type RefObject } from "react";

/** The handle never gets shorter than this (px), so it stays easy to take hold of. */
const SHORTEST = 48;

export function useScrollRail(railRef: RefObject<HTMLElement | null>, handleRef: RefObject<HTMLElement | null>, shown: boolean) {
  useEffect(() => {
    const rail = railRef.current;
    const handle = handleRef.current;
    if (!shown || !rail || !handle) return;
    const page = document.documentElement;
    /** Where on the handle it was taken hold of (px from its top); null: not held. */
    let held: number | null = null;
    const handleLength = () => Math.max(SHORTEST, (rail.clientHeight * window.innerHeight) / page.scrollHeight);
    /** How far the page can scroll (px). */
    const reach = () => Math.max(1, page.scrollHeight - window.innerHeight);

    const draw = () => {
      const length = handleLength();
      handle.style.height = `${length}px`;
      handle.style.transform = `translateY(${(window.scrollY / reach()) * (rail.clientHeight - length)}px)`;
    };
    const follow = (y: number) => {
      const top = y - rail.getBoundingClientRect().top - (held ?? 0);
      window.scrollTo(0, (top / (rail.clientHeight - handleLength())) * reach());
    };
    const take = (event: PointerEvent) => {
      const box = handle.getBoundingClientRect();
      const onHandle = event.clientY >= box.top && event.clientY <= box.bottom;
      held = onHandle ? event.clientY - box.top : box.height / 2;
      rail.setPointerCapture(event.pointerId);
      event.preventDefault();
      follow(event.clientY);
    };
    const drag = (event: PointerEvent) => {
      if (held !== null) follow(event.clientY);
    };
    const letGo = () => {
      held = null;
    };

    // The page grows as it unlocks, which may come after this starts.
    const grown = new ResizeObserver(draw);
    grown.observe(document.body);
    draw();
    const listening = new AbortController();
    const { signal } = listening;
    window.addEventListener("scroll", draw, { passive: true, signal });
    window.addEventListener("resize", draw, { signal });
    rail.addEventListener("pointerdown", take, { signal });
    rail.addEventListener("pointermove", drag, { signal });
    rail.addEventListener("pointerup", letGo, { signal });
    rail.addEventListener("pointercancel", letGo, { signal });
    return () => {
      grown.disconnect();
      listening.abort();
    };
  }, [railRef, handleRef, shown]);
}
