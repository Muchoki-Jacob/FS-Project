// The events stage's curtain: its cloth and drapes, cut out of the user's picture of a red theatre curtain (2026-12-26), how
// it hangs once open, and when each thing happens as the scroll opens it.
import type { CurtainPlan, CurtainShape } from "@/types/eventsStage";

const STAGE = "/images/events/stage";

/** One half of the closed curtain; the other half is its mirror. */
export const curtainCloth = `${STAGE}/curtain.webp`;
/** The tied drape at the left, with its gold tassel; the right one is its mirror. */
export const stageDrape = { src: `${STAGE}/drape.webp`, width: 312, height: 2292 } as const;

/** Tied where the picture's own drapes are tied, so the two fall together. */
export const curtainShape: CurtainShape = { tie: 0.66, keptAtTop: 0.17, keptAtTie: 0.02, keptAtFoot: 0.09 };

export const curtainPlan: CurtainPlan = {
  /** The first half of the scroll goes into the big screen and rests before the closed curtain (comeAliveMotion.ts). */
  opens: { start: 0.5, length: 0.5 },
  title: { start: 0.1, length: 0.65 },
  lightOut: { start: 0, length: 0.45 },
  cueOut: { start: 0, length: 0.2 },
  openAt: 0.8,
};
