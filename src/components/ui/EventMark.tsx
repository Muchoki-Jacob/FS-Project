// The button over an event lying on the stage floor: its name under it, and its date and status until an event is chosen.
// In the light its poster and details carry the name instead.
import type { StageState } from "@/types/content";

type EventMarkProps = {
  name: string;
  /** Its date and whether tickets are on sale. */
  status: string;
  state: StageState;
  /** It can be chosen: the curtain is open. */
  ready: boolean;
  onChoose: () => void;
};

export function EventMark({ name, status, state, ready, onChoose }: EventMarkProps) {
  return (
    <button
      type="button"
      aria-expanded={state === "lit"}
      disabled={!ready}
      onClick={onChoose}
      className="stage-mark group pointer-events-auto absolute -translate-x-1/2 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
    >
      <span className={`absolute left-1/2 top-[92%] block w-max max-w-[max(100%,8.5rem)] -translate-x-1/2 text-center transition-opacity duration-300 ${state === "lit" ? "opacity-0" : ""} font-label text-(length:--stage-label-size) font-semibold leading-tight`}>
        <span className={`block font-display text-[1.45em] font-normal leading-none tracking-wide ${state === "aside" ? "text-cream/75" : "text-cream group-hover:text-accent"}`}>{name}</span>
        <span className={`block transition-opacity duration-300 text-cream/90 ${state === "aside" ? "opacity-0" : ""}`}>{status}</span>
      </span>
    </button>
  );
}
