// The move from the hero to "Watch it come alive": every number of it. Starts and lengths are shares (0 to 1) of the
// scroll between the two sections, in the order things happen. The events stage is reached in the same way.
import type { IntoScreenPlan } from "@/types/intoScreen";

export const heroToScreen: IntoScreenPlan = {
  /** How far the visitor scrolls from one to the other, in window heights. */
  scroll: 1.6,
  /**
   * Seconds the picture takes to catch up with the scroll, so a mouse wheel's steps never show. The scroll alone leads
   * (on request, 2026-12-21): nothing carries on or springs back by itself, up or down, as on one long page.
   */
  smooth: 0.9,
  /** "Keep scrolling" pressed: seconds for the whole move. */
  pressed: 3.4,
  /** The hero's words and cards slide off sideways, one just after another (`distance` in % of the window's width). */
  leave: { start: 0.02, length: 0.3, stagger: 0.04, distance: 110 },
  /** Meanwhile the camera pushes in on the big screen until it fills the window; it only ever goes forward. */
  zoom: { start: 0.04, length: 0.76 },
  /** Close up, the screen fades away as the camera goes into it... */
  fadeOut: { start: 0.54, length: 0.26 },
  /** ...and the next section appears there, at its full size and in its place. */
  fadeIn: { start: 0.62, length: 0.24 },
  /** The title, the places and the cards fade in last, one after another. */
  arrive: { start: 0.74, length: 0.17, stagger: 0.012 },
  /** With reduced motion: only this soft fade from one section to the other. */
  calmChange: { start: 0.3, length: 0.4 },
  /** From here on the visitor is in the next section, and it can be pressed. */
  arrivedAt: 0.9,
};

/**
 * From "Watch it come alive" into its own screen, to the events stage (on request, 2026-12-26): the same move, but the page
 * goes dark first and the closed curtain comes up out of the dark; it rests there, then the second half of the scroll
 * opens it (content/eventsStage.ts), and the page ends as the light comes on.
 */
export const comeAliveToStage: IntoScreenPlan = {
  ...heroToScreen,
  scroll: 3.4,
  pressed: 6,
  leave: { start: 0.01, length: 0.14, stagger: 0.015, distance: 110 },
  zoom: { start: 0.02, length: 0.34 },
  fadeOut: { start: 0.12, length: 0.13 },
  fadeIn: { start: 0.25, length: 0.12 },
  calmChange: { start: 0.2, length: 0.17 },
  /** As soon as the closed curtain covers the page: a video playing there stops. */
  arrivedAt: 0.37,
};

/** How far "Watch it come alive" holds still before the next move begins, in window heights. */
export const COME_ALIVE_REST = 0.25;

/** "Reserve your evening" pressed: the page glides on to the events by itself (on request, 2026-12-22). In seconds. */
export const glideToEvents = {
  /** The pace, for each window height still to go: the further away, the longer it takes. */
  perWindow: 1.45,
  shortest: 0.8,
  /** With reduced motion: only a quick change. */
  calm: 0.4,
  /** Pressed at the gate or on the walk: once the hero is in, it is seen for this long first. */
  heroSeen: 0.6,
  /** Arrived, the curtain open: the spotlight then goes to the next event on sale. */
  lightAfter: 0.5,
} as const;

/** A choice's pictures on the big screen: how long each is held, seconds, before the next glides in (its movement: --animate-slide-in in globals.css). */
export const screenSlides = { hold: 4.8 } as const;
