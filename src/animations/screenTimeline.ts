// Screen chapter timeline: maps scroll progress to the screen lighting up and its text card appearing.
import { rangeProgress } from "./progressMath";

// The screen brightens over the first half of the chapter.
const GLOW_START = 0;
const GLOW_END = 0.5;
// The card appears once the screen is mostly lit, and stays until the end of the page.
const CARD_SHOW_FROM = 0.35;

export type ScreenFrame = {
  /** 0 = screen dark, 1 = fully lit. A brightness change, not movement, so it is the same with reduced motion. */
  glow: number;
  cardVisible: boolean;
};

export function screenFrameAt(progress: number): ScreenFrame {
  return {
    glow: rangeProgress(progress, GLOW_START, GLOW_END),
    cardVisible: progress >= CARD_SHOW_FROM,
  };
}
