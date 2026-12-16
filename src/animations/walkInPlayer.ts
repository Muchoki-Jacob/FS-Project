// Plays the walk-in: after "Walk In" it plays by itself, timed with requestAnimationFrame; any scroll, swipe, key or
// mouse drag of the visitor's takes over, and the page's scroll then scrubs the walk both ways. One progress value p
// is smoothed toward its target every frame.
import { DRAG_SCROLL_RATE, PLAY_FOLLOW, SCROLL_FOLLOW, SKIP_FOLLOW, WALK_IN_SECONDS } from "@/content/walkIn";
import { watchSectionProgress } from "./scrollEngine";

const MS_PER_SECOND = 1000;
/** Keys that scroll the page. */
const SCROLL_KEYS = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]);
const SETTLED = 3e-4;

type Mode = "play" | "scroll" | "skip";

export type WalkInPlayer = { readonly skip: () => void; readonly stop: () => void };

type PlayerOptions = {
  /** The page section whose scroll scrubs the walk. */
  section: HTMLElement;
  /** Where the visitor can drag with a mouse. */
  dragArea: HTMLElement;
  /** Called every frame with the progress (0 to 1). */
  onFrame: (p: number) => void;
};

export function createWalkInPlayer({ section, dragArea, onFrame }: PlayerOptions): WalkInPlayer {
  let mode: Mode = "play";
  let p = 0;
  let target = 0;
  let scrolled = 0;
  let playStart = performance.now();
  let frame = 0;

  const range = () => section.offsetHeight - window.innerHeight;
  // While playing, the page scrolls along with the walk, so the visitor can take over from where it is.
  const scrollTo = (share: number) => window.scrollTo({ top: section.offsetTop + share * range(), behavior: "instant" });

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (mode === "play") target = Math.min((now - playStart) / (WALK_IN_SECONDS * MS_PER_SECOND), 1);
    if (mode === "scroll") target = scrolled;
    const follow = mode === "play" ? PLAY_FOLLOW : mode === "skip" ? SKIP_FOLLOW : SCROLL_FOLLOW;
    p += (target - p) * follow;
    if (Math.abs(target - p) < SETTLED) p = target;
    if (mode !== "scroll") scrollTo(p);
    // Once played (or skipped) to the end, scrolling back plays it in reverse.
    if (mode !== "scroll" && p >= 1) mode = "scroll";
    onFrame(p);
  };

  const takeOver = () => {
    mode = "scroll";
  };
  const onKey = (event: KeyboardEvent) => {
    if (SCROLL_KEYS.has(event.key)) takeOver();
  };
  let dragY: number | null = null;
  const onPointerDown = (event: PointerEvent) => {
    takeOver();
    if (event.pointerType === "mouse") dragY = event.clientY;
  };
  const onPointerMove = (event: PointerEvent) => {
    if (dragY === null) return;
    window.scrollBy({ top: (dragY - event.clientY) * DRAG_SCROLL_RATE, behavior: "instant" });
    dragY = event.clientY;
  };
  const endDrag = () => {
    dragY = null;
  };

  const stopWatching = watchSectionProgress(section, (progress) => {
    scrolled = progress;
  });
  window.addEventListener("wheel", takeOver, { passive: true });
  window.addEventListener("touchstart", takeOver, { passive: true });
  window.addEventListener("keydown", onKey);
  dragArea.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", endDrag);
  playStart = performance.now();
  frame = requestAnimationFrame(tick);

  return {
    skip: () => {
      mode = "skip";
      target = 1;
    },
    stop: () => {
      cancelAnimationFrame(frame);
      stopWatching();
      window.removeEventListener("wheel", takeOver);
      window.removeEventListener("touchstart", takeOver);
      window.removeEventListener("keydown", onKey);
      dragArea.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
    },
  };
}
