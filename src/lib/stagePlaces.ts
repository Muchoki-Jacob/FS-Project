// Where the events lie across the events stage (shares, %, of its width), between the drapes at its sides.

const MIDDLE = 50;
/**
 * How much of the stage's width the events are spread over, on a wide window and on a narrow one (a phone): lying before
 * one is chosen, and, further out, waiting while another has the light.
 */
const SPREAD = { wide: { lying: 84, waiting: 120 }, narrow: { lying: 92, waiting: 124 } } as const;

export type StagePlace = {
  /** Where it lies, and where it stands up in the light. */
  readonly slot: number;
  /** Where it steps back to while another has the light. */
  readonly wait: number;
  readonly narrowSlot: number;
  readonly narrowWait: number;
  /** The side of its poster with room for its details. */
  readonly detailsSide: "left" | "right";
};

/** The place of event `index` of `count`: evenly spread across the floor. */
export function stagePlace(index: number, count: number): StagePlace {
  const share = (index + 0.5) / count - 0.5;
  const at = (spread: number) => MIDDLE + share * spread;
  return {
    slot: at(SPREAD.wide.lying),
    wait: at(SPREAD.wide.waiting),
    narrowSlot: at(SPREAD.narrow.lying),
    narrowWait: at(SPREAD.narrow.waiting),
    detailsSide: share > 0 ? "left" : "right",
  };
}

/** Where the light goes: the event in it, or the empty middle. `aim` is how far that is from the middle. */
export function lightPlace(place: StagePlace | undefined): { to: number; narrowTo: number; aim: number } {
  if (!place) return { to: MIDDLE, narrowTo: MIDDLE, aim: 0 };
  return { to: place.slot, narrowTo: place.narrowSlot, aim: place.slot - MIDDLE };
}
