// One full-screen layer of the Karibu ndani experience that fades in and out. Its frame covers the screen on every
// screen, a phone too (on request, 2026-12-18: full screen, no blurred bands).
import type { ReactNode } from "react";
import type { ExperiencePart } from "@/types/karibuNdani";

// The fading layer itself: animations/skyReader.ts reads its opacity to know whether its picture is showing.
const LAYER: ExperiencePart = "layer";

type ExperienceLayerProps = {
  visible: boolean;
  fadeSeconds: number;
  /** The frame itself (a picture or the video), covering the screen. */
  children: ReactNode;
};

/** A picture covering the screen (cropping what does not fit). */
export const FRAME_FIT_CLASS = "absolute inset-0 size-full object-cover";

export function ExperienceLayer({ visible, fadeSeconds, children }: ExperienceLayerProps) {
  return (
    <div
      data-experience-part={LAYER}
      className={`absolute inset-0 overflow-hidden transition-opacity ${visible ? "opacity-100" : "opacity-0"}`}
      style={{ transitionDuration: `${fadeSeconds}s` }}
    >
      {children}
    </div>
  );
}
