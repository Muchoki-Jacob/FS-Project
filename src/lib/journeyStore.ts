// Shared journey state that the landing, the walk, the hero and the section after it all need: which step the visitor is on.

/**
 * gate: closed or opening. inside: the open gate and "Walk In". walkIn: the walk after "Walk In", into the tunnel.
 * hero: through the tunnel, the hero ("What is Film Sunset"). comeAlive: scrolled on into its screen, "Watch it come alive".
 * events: on through that screen, the events stage.
 */
export type JourneyStep = "gate" | "inside" | "walkIn" | "hero" | "comeAlive" | "events";

/** On the way to the events by the header's button: pressed before the hero (the walk plays first), or on the scrolled page. */
export type Heading = "fromGate" | "fromPage" | null;

export type JourneyState = {
  readonly step: JourneyStep;
  readonly heading: Heading;
  /** The hero has come in fully and the page can be scrolled on. */
  readonly scrollReady: boolean;
};

type Listener = () => void;

const INITIAL: JourneyState = { step: "gate", heading: null, scrollReady: false };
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
export const enterHero = () => update({ step: "hero" });
export const freeScroll = () => update({ scrollReady: true });

/**
 * Two scrolled moves tell where the visitor is, and in a quick scroll both run at once, so each speaks only of its own
 * two sections: the first never calls the visitor back from the events, nor the second past the hero.
 */
export const placeAtComeAlive = (arrived: boolean) => {
  if (!arrived) update({ step: "hero" });
  else if (state.step === "hero") update({ step: "comeAlive" });
};
export const placeAtEvents = (arrived: boolean) => {
  if (arrived && state.step === "comeAlive") update({ step: "events" });
  else if (!arrived && state.step === "events") update({ step: "comeAlive" });
};

/** "Reserve your evening" pressed: the journey carries the visitor on to the events by itself, from wherever they are. */
export const headForEvents = () => {
  if (isPastWalk(state.step)) update({ heading: "fromPage" });
  else update({ heading: "fromGate", step: "walkIn" });
};
/** Arrived, or the visitor took over on the way. */
export const endHeading = () => update({ heading: null });

/** The walk is over: the hero is coming in, or the visitor is past it (`scrollReady` says when the page scrolls). */
export const isPastWalk = (step: JourneyStep): boolean => step === "hero" || step === "comeAlive" || step === "events";

export function subscribeToJourney(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const getJourney = (): JourneyState => state;
// Every visit starts at the closed gate.
export const getServerJourney = (): JourneyState => INITIAL;
