// Types for the events stage's curtain (animations/stageCurtain.ts, lib/curtainDrawing.ts).
import type { Stretch } from "./intoScreen";

/** How the open curtain hangs: shares (0 to 1) of the stage's height, and of its own half of the stage. */
export type CurtainShape = {
  /** The height it is tied at. */
  readonly tie: number;
  /** How much of its half it still covers at the top, at the tie and at its foot. */
  readonly keptAtTop: number;
  readonly keptAtTie: number;
  readonly keptAtFoot: number;
};

/** The curtain's opening, in shares (0 to 1): `opens` of the whole scroll to the stage, the rest of the opening itself. */
export type CurtainPlan = {
  readonly opens: Stretch;
  /** The title goes from the middle of the closed curtain up to its place. */
  readonly title: Stretch;
  /** The light on the closed curtain goes out, and "Keep scrolling" with it. */
  readonly lightOut: Stretch;
  readonly cueOut: Stretch;
  /** From here on the stage's light is on and the visitor can choose an event. */
  readonly openAt: number;
};
