"use client";
// Arrival chapter: after the gate opens, scrolling walks the camera across the lawn toward the screen as the sun sets to dusk.
import { useMemo, useRef } from "react";
import { copy } from "@/content/copy";
import { arrivalFrameAt } from "@/animations/arrivalTimeline";
import { createParallax } from "@/animations/pointerParallax";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSectionProgress } from "@/hooks/useSectionProgress";
import { useSceneSlot } from "@/lib/sceneTunnel";
import type { CssToken } from "@/types/scene";
import { CameraRig } from "@/components/scene/CameraRig";
import { Ground } from "@/components/scene/Ground";
import { Sky } from "@/components/scene/Sky";
import { TextCard } from "@/components/ui/TextCard";

// How much scrolling this chapter takes: the walk spans two screens of scrolling.
const SECTION_LENGTH = "300vh";
// Golden hour at the gate, deepening to the dusk of the reference image.
const SKY_STOPS: readonly CssToken[] = ["--color-sky-gold", "--color-sunset-orange", "--color-dusk"];

export function ArrivalChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useSectionProgress(sectionRef);
  const reducedMotion = useReducedMotion();
  const frame = arrivalFrameAt(progress, reducedMotion);
  const parallax = useMemo(() => createParallax(reducedMotion), [reducedMotion]);

  useSceneSlot(
    <>
      <Sky stops={SKY_STOPS} mix={frame.skyMix} />
      <CameraRig position={frame.cameraPosition} lookAt={frame.cameraLookAt} parallax={parallax} />
      <Ground />
    </>,
  );

  return (
    <section ref={sectionRef} style={{ height: SECTION_LENGTH }}>
      <div className="sticky top-0 flex h-screen items-center justify-center px-6">
        <TextCard body={copy.arrival.body} visible={frame.cardVisible} />
      </div>
    </section>
  );
}
