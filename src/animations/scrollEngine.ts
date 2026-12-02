// Scroll engine: turns the page scroll position into one shared progress value from 0 (top) to 1 (bottom).
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type ProgressListener = () => void;

const listeners = new Set<ProgressListener>();
let progress = 0;
let trigger: ScrollTrigger | null = null;

function setProgress(next: number): void {
  if (next === progress) return;
  progress = next;
  listeners.forEach((listener) => listener());
}

// One ScrollTrigger for the whole page, created lazily so it only ever runs in the browser.
function start(): void {
  gsap.registerPlugin(ScrollTrigger);
  // Measured from scroll position 0 to the maximum scroll, so no element's height matters
  // (<html> is height: 100%, so using it as the trigger gives a zero-length range).
  trigger = ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => setProgress(self.progress),
    onRefresh: (self) => setProgress(self.progress),
  });
  setProgress(trigger.progress);
}

function stop(): void {
  trigger?.kill();
  trigger = null;
}

export function subscribeToScrollProgress(listener: ProgressListener): () => void {
  if (listeners.size === 0) start();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) stop();
  };
}

export function getScrollProgress(): number {
  return progress;
}

// The server has no scroll position, so it always renders the top of the page.
export function getServerScrollProgress(): number {
  return 0;
}
