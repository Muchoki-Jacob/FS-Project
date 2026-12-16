"use client";
// The walk-in's stage, laid over the landing (which stays on screen and is itself moved as the camera): the dusk tint
// and dimming over the lawn, the tents picture that comes sharp as the camera reaches the tents, and a soft vignette.
// It is see-through, so the walk is one take in one place. Its parts are moved from animations/.
import Image from "next/image";
import { useLayoutEffect, useRef, type RefObject } from "react";
import type { WalkInStageParts } from "@/animations/walkInDraw";
import { tentsDuskImage } from "@/content/walkIn";

/** The vignette darkens only the outer part of the screen. */
const VIGNETTE = "radial-gradient(ellipse at center, transparent 55%, var(--color-walk-in-vignette) 100%)";
const OVERLAY_CLASS = "pointer-events-none absolute inset-0 opacity-0";

type WalkInStageProps = {
  /** Filled with the stage's parts once they exist, for the player to draw on. */
  partsRef: RefObject<WalkInStageParts | null>;
  visible: boolean;
  /** How long the stage takes to appear (0: at once, on the same frame as "Walk In"). */
  fadeSeconds: number;
};

export function WalkInStage({ partsRef, visible, fadeSeconds }: WalkInStageProps) {
  const tentsRef = useRef<HTMLDivElement>(null);
  const duskTintRef = useRef<HTMLDivElement>(null);
  const duskDimRef = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const [tents, duskTint, duskDim, vignette] = [tentsRef.current, duskTintRef.current, duskDimRef.current, vignetteRef.current];
    if (!tents || !duskTint || !duskDim || !vignette) return;
    partsRef.current = { tents, duskTint, duskDim, vignette };
    return () => {
      partsRef.current = null;
    };
  }, [partsRef]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-15 select-none overflow-hidden transition-opacity ${visible ? "opacity-100" : "opacity-0"}`}
      style={{ transitionDuration: `${fadeSeconds}s` }}
    >
      <div ref={duskTintRef} className={`${OVERLAY_CLASS} bg-linear-to-b from-walk-in-dusk-from to-walk-in-dusk-to`} />
      <div ref={duskDimRef} className={`${OVERLAY_CLASS} bg-walk-in-dim`} />
      <div
        ref={tentsRef}
        className="invisible absolute top-0 left-0 opacity-0 will-change-transform"
        style={{ maskComposite: "intersect", WebkitMaskComposite: "source-in" }}
      >
        <Image src={tentsDuskImage.src} alt="" fill sizes="100vw" preload unoptimized draggable={false} className="object-fill" />
      </div>
      <div ref={vignetteRef} className={OVERLAY_CLASS} style={{ background: VIGNETTE }} />
    </div>
  );
}
