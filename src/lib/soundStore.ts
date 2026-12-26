// Shared state of the site's sound: whether it is on, and whether something with its own sound is playing over it.

export type SoundState = {
  readonly on: boolean;
  /** A video with sound is playing on the big screen: the site's sound waits. */
  readonly hushed: boolean;
};

type Listener = () => void;

const INITIAL: SoundState = { on: false, hushed: false };
/** Remembers on this device that the visitor turned the sound off, so it never starts by itself again. */
const CHOICE_KEY = "film-sunset-sound";
const OFF = "off";
const listeners = new Set<Listener>();
let state: SoundState = INITIAL;

function update(changes: Partial<SoundState>): void {
  const next = { ...state, ...changes };
  if (next.on === state.on && next.hushed === state.hushed) return;
  state = next;
  listeners.forEach((listener) => listener());
}

// A browser may refuse storage (private windows): the choice then lasts for this visit only.
let choice: string | null = null;
function readChoice(): string | null {
  try {
    return localStorage.getItem(CHOICE_KEY) ?? choice;
  } catch {
    return choice;
  }
}
function saveChoice(value: string): void {
  choice = value;
  try {
    localStorage.setItem(CHOICE_KEY, value);
  } catch {
    // Kept in `choice` above.
  }
}

/** Starts the sound by itself, unless the visitor has turned it off before. */
export function startSound(): void {
  if (readChoice() !== OFF) update({ on: true });
}
export function toggleSound(): void {
  saveChoice(state.on ? OFF : "on");
  update({ on: !state.on });
}
/** The browser would not play it: the icon must not claim otherwise. */
export const soundRefused = () => update({ on: false });
export const hushSound = (hushed: boolean) => update({ hushed });

export function subscribeToSound(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
export const getSound = (): SoundState => state;
export const getServerSound = (): SoundState => INITIAL;
