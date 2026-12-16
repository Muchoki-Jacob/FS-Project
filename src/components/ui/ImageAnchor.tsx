// Centres its content on a spot inside a picture box (e.g. CoverFrame), given as percentages of its width and height.
import type { ReactNode } from "react";

type ImageAnchorProps = {
  xPercent: number;
  yPercent: number;
  /** Stack above the picture's other layers, e.g. for a button that must always take the click. */
  raised?: boolean;
  children: ReactNode;
};

// The anchor itself never takes clicks: only content that opts in (pointer-events-auto, as buttons do) can.
export function ImageAnchor({ xPercent, yPercent, raised = false, children }: ImageAnchorProps) {
  return (
    <div
      className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 ${raised ? "z-10" : ""}`}
      style={{ left: `${xPercent}%`, top: `${yPercent}%` }}
    >
      {children}
    </div>
  );
}
