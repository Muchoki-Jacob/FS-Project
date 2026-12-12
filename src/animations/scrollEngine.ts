// Scroll engine: turns scroll position into progress values from 0 to 1, for the whole page or one section.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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

/** Re-measure every trigger, e.g. after scrolling is unlocked and the page size changes. */
export function refreshScrollEngine(): void {
  ensureRegistered();
  ScrollTrigger.refresh();
}
