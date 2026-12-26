// The events stage's one spotlight, from its lamp (StageLamp): its beam (a soft cone with a brighter one inside) and the pool
// where it lands. How it swings and reaches is in styles/events-stage.css.
import type { CSSProperties } from "react";

type SpotlightProps = {
  on: boolean;
  /** It is on an event, which stands at the stage's `--to`; otherwise it rests on the empty middle. */
  held: boolean;
  /** Counts the choices, so the reach plays afresh for each. */
  turns: number;
};

const cone = (lampHalf: string, spread: number) => ({ "--lamp-half": lampHalf, "--spread": spread }) as CSSProperties;
const WIDE_CONE = cone("20px", 1);
const INNER_CONE = cone("10px", 0.6);

export function Spotlight({ on, held, turns }: SpotlightProps) {
  return (
    <div
      aria-hidden="true"
      data-on={on || undefined}
      data-held={held || undefined}
      data-reach={held ? (turns % 2 ? "a" : "b") : undefined}
      className="stage-light pointer-events-none absolute inset-0"
    >
      <div className="absolute inset-0 blur-[5px]">
        <div className="stage-cone absolute inset-0" style={WIDE_CONE} />
        <div className="stage-cone absolute inset-0 opacity-70" style={INNER_CONE} />
      </div>
      <div className="stage-pool absolute -translate-1/2 rounded-full blur-[2px]" />
    </div>
  );
}
