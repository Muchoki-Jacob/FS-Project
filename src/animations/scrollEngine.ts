// Scroll engine: turns scroll position into progress values from 0 to 1, for the whole page or one section.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EASE } from "./easing";

type ProgressListener = () => void;

const listeners = new Set<ProgressListener>();
let progress = 0;
let pageTrigger: ScrollTrigger | null = null;
let registered = false;

function ensureRegistered(): void {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

function setProgress(next: number): void {
  if (next === progress) return;
  progress = next;
  listeners.forEach((listener) => listener());
}

// One ScrollTrigger for the whole page, created lazily so it only ever runs in the browser.
function startPageTrigger(): void {
  ensureRegistered();
  // Measured from scroll position 0 to the maximum scroll, so no element's height matters
  // (<html> is height: 100%, so using it as the trigger gives a zero-length range).
  pageTrigger = ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => setProgress(self.progress),
    onRefresh: (self) => setProgress(self.progress),
  });
  setProgress(pageTrigger.progress);
}

function stopPageTrigger(): void {
  pageTrigger?.kill();
  pageTrigger = null;
}

export function subscribeToScrollProgress(listener: ProgressListener): () => void {
  if (listeners.size === 0) startPageTrigger();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) stopPageTrigger();
  };
}

export function getScrollProgress(): number {
  return progress;
}

// The server has no scroll position, so it always renders the top of the page.
export function getServerScrollProgress(): number {
  return 0;
}

/**
 * Progress through one section: 0 when its top reaches the top of the screen,
 * 1 when its bottom reaches the bottom of the screen. Returns a function that stops watching.
 */
export function watchSectionProgress(
  section: HTMLElement,
  onProgress: (sectionProgress: number) => void,
): () => void {
  ensureRegistered();
  const trigger = ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => onProgress(self.progress),
    onRefresh: (self) => onProgress(self.progress),
  });
  onProgress(trigger.progress);
  return () => trigger.kill();
}

type FollowOptions = {
  /** Seconds the progress takes to catch up with the scroll (0: exactly with it). */
  smooth: number;
  /** Called before the first progress and whenever sizes change. */
  onMeasure: () => void;
  onProgress: (progress: number) => void;
};

/** Follows the scroll through one section, smoothed, from 0 to 1. Returns a function that stops. */
export function followSection(section: HTMLElement, { smooth, onMeasure, onProgress }: FollowOptions): () => void {
  ensureRegistered();
  const at = { progress: 0 };
  const show = () => onProgress(at.progress);
  const tween = gsap.to(at, {
    progress: 1,
    ease: "none",
    onUpdate: show,
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: smooth || true,
      onRefresh: () => {
        onMeasure();
        show();
      },
    },
  });
  onMeasure();
  show();
  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

/** Stops the scroll that is under way, if any: only one runs at a time. */
let stopScrolling = (): void => undefined;

/** How far it is from here to the end of one stretch of the page (by its id), in window heights. */
export function windowsTo(id: string): number {
  const stretch = document.getElementById(id);
  return stretch ? Math.max(stretch.getBoundingClientRect().bottom / window.innerHeight - 1, 0) : 0;
}

/**
 * Scrolls to the end of one stretch of the page (by its id) at an even, gentle pace; the visitor's own scroll takes over
 * at once, and `onTakenOver` hears of it.
 */
export function scrollThrough(id: string, seconds: number, onTakenOver?: () => void): void {
  const stretch = document.getElementById(id);
  if (!stretch) return;
  stopScrolling();
  const at = { y: window.scrollY };
  const end = at.y + stretch.getBoundingClientRect().bottom - window.innerHeight;
  const tween = gsap.to(at, { y: end, duration: seconds, ease: EASE.even, onUpdate: () => window.scrollTo(0, at.y), onComplete: () => release() });
  const release = () => {
    window.removeEventListener("wheel", takeOver);
    window.removeEventListener("touchstart", takeOver);
  };
  const stop = () => {
    tween.kill();
    release();
  };
  const takeOver = () => {
    stop();
    onTakenOver?.();
  };
  stopScrolling = stop;
  window.addEventListener("wheel", takeOver, { passive: true });
  window.addEventListener("touchstart", takeOver, { passive: true });
}

/** Re-measure every trigger, e.g. after scrolling is unlocked and the page size changes. */
export function refreshScrollEngine(): void {
  ensureRegistered();
  ScrollTrigger.refresh();
}
