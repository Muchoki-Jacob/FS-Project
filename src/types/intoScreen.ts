// Types for the move from one section to the next through its big screen (animations/intoScreen.ts).

/** A stretch of the move: where it starts and how long it lasts, as shares (0 to 1) of the scroll between the sections. */
export type Stretch = { readonly start: number; readonly length: number };

/** Every number of one such move. */
export type IntoScreenPlan = {
  /** How far the visitor scrolls from one section to the other, in window heights. */
  readonly scroll: number;
  /** Seconds the picture takes to catch up with the scroll. */
  readonly smooth: number;
  /** "Keep scrolling" pressed: seconds for the whole move. */
  readonly pressed: number;
  readonly leave: Stretch & { readonly stagger: number; readonly distance: number };
  readonly zoom: Stretch;
  readonly fadeOut: Stretch;
  readonly fadeIn: Stretch;
  readonly arrive: Stretch & { readonly stagger: number };
  readonly calmChange: Stretch;
  /** From here on the visitor is in the next section, and it can be pressed. */
  readonly arrivedAt: number;
};
