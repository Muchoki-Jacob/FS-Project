// Shared journey state that the landing and the walk-in both need: which step the visitor is on, and whether the
// walk-in has reached its stop at the glowing arch.

/** gate: closed or opening. inside: the open gate and "Walk In". walkIn: the walk after "Walk In" (or its stop). */
export type JourneyStep = "gate" | "inside" | "walkIn";

export type JourneyState = {
  readonly step: JourneyStep;
  /** The walk-in has reached its stop at the glowing arch. */
  readonly atEnd: boolean;
};

type Listener = () => void;

const INITIAL: JourneyState = { step: "gate", atEnd: false };
const listeners = new Set<Listener>();
let state: JourneyState = INITIAL;

function update(changes: Partial<JourneyState>): void {
  const next = { ...state, ...changes };
  if ((Object.keys(changes) as (keyof JourneyState)[]).every((key) => next[key] === state[key])) return;
  state = next;
  listeners.forEach((listener) => listener());
}

/** The doors are open: the brand and "Walk In" show. */
export const reachInside = () => update({ step: "inside" });
export const beginWalkIn = () => update({ step: "walkIn" });
export const markAtEnd = (atEnd: boolean) => update({ atEnd });

export function subscribeToJourney(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const getJourney = (): JourneyState => state;
// Every visit starts at the closed gate.
export const getServerJourney = (): JourneyState => INITIAL;
