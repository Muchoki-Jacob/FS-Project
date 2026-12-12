// Centres its content on a spot inside an ImageFrame, given as percentages of the picture's width and height.
import type { ReactNode } from "react";

type ImageAnchorProps = {
  xPercent: number;
  yPercent: number;
  children: ReactNode;
};

export function ImageAnchor({ xPercent, yPercent, children }: ImageAnchorProps) {
  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${xPercent}%`, top: `${yPercent}%` }}>
      {children}
    </div>
  );
}
