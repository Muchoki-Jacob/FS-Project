// Keeps a highlight lying exactly behind the pressed button of a row, gliding there when another is pressed (the glide
// itself is a CSS transition on the highlight), and slides a row too long for the window so the pressed one is in the middle.
import { useLayoutEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "./useReducedMotion";

const PRESSED = '[aria-pressed="true"]';

export function useGlidingMark(rowRef: RefObject<HTMLElement | null>, markRef: RefObject<HTMLElement | null>, chosen: string) {
  const calm = useReducedMotion();
  const shown = useRef(false);
  useLayoutEffect(() => {
    const row = rowRef.current;
    const mark = markRef.current;
    if (!row || !mark) return;
    const place = (glide: boolean) => {
      const button = row.querySelector<HTMLElement>(PRESSED);
      mark.style.opacity = button ? "1" : "0";
      if (button) {
        // Coming back from hidden, or after a resize, it appears in its place instead of flying in from the last one.
        if (!glide) mark.style.transition = "none";
        mark.style.transform = `translateX(${button.offsetLeft}px)`;
        mark.style.width = `${button.offsetWidth}px`;
        if (!glide) {
          void mark.offsetWidth;
          mark.style.transition = "";
        }
      }
      shown.current = Boolean(button);
      return button;
    };
    const centre = (button: HTMLElement | null, behavior: ScrollBehavior) => {
      if (button) row.scrollTo({ left: button.offsetLeft + button.offsetWidth / 2 - row.clientWidth / 2, behavior });
    };
    centre(place(shown.current), calm ? "auto" : "smooth");
    let first = true;
    const resized = new ResizeObserver(() => {
      if (!first) centre(place(false), "auto");
      first = false;
    });
    resized.observe(row);
    return () => resized.disconnect();
  }, [rowRef, markRef, chosen, calm]);
}
