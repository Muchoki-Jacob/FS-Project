// A see-through canvas laid exactly over one group of palms in the gate picture; the palm sway draws on it.
import type { PercentBox } from "@/lib/percentBox";
import type { GatePart } from "@/types/gate";

const PALMS: GatePart = "palms";

type PalmSwayProps = {
  /** The palms' box, as a share of the stage. */
  box: PercentBox;
};

// It starts empty, so until (or unless) the sway starts the still palms in the picture underneath show.
export function PalmSway({ box }: PalmSwayProps) {
  return <canvas data-gate-part={PALMS} aria-hidden="true" className="pointer-events-none absolute" style={box} />;
}
