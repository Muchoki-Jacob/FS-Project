"use client";
// The walk-in: after "Walk In", one continuous take in the same place: the camera walks on through the landing's own
// doorway, across the lawn to the tents as dusk settles, and stops close to them, where "Karibu ndani" and Continue
// appear. It plays by itself in a few seconds; scrolling or dragging scrubs it both ways. With reduced motion it is
// the end frame, still.
import { useRef } from "react";
import { onWalkInComplete } from "@/animations/walkInComplete";
import type { WalkInStageParts } from "@/animations/walkInDraw";
import { copy } from "@/content/copy";
import { WALK_IN_SCROLL_SCREENS } from "@/content/walkIn";
import { useJourney } from "@/hooks/useJourney";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWalkIn } from "@/hooks/useWalkIn";
import { WalkInStage } from "@/components/scene/WalkInStage";
import { ActionButton } from "@/components/ui/ActionButton";
import { QuietButton } from "@/components/ui/QuietButton";
import { TextCard } from "@/components/ui/TextCard";

const SCREEN_HEIGHT_PERCENT = 100;
/** With reduced motion the end frame fades in over the gate; otherwise the stage takes over on the same frame. */
const CALM_FADE_SECONDS = 1.2;

export function WalkInChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const partsRef = useRef<WalkInStageParts | null>(null);
  const { step, atEnd } = useJourney();
  const calm = useReducedMotion();
  const started = step === "walkIn";
  const { skip } = useWalkIn(sectionRef, partsRef, { started, calm });
  const screens = started ? (calm ? 1 : WALK_IN_SCROLL_SCREENS) : 0;

  return (
    <section ref={sectionRef} aria-label={copy.walkIn.label} style={{ height: `${screens * SCREEN_HEIGHT_PERCENT}vh` }}>
      {/* Mounted once the doors are open, so the pictures are loaded before "Walk In". */}
      {step !== "gate" && <WalkInStage partsRef={partsRef} visible={started} fadeSeconds={calm ? CALM_FADE_SECONDS : 0} />}
      {started && (
        <div className="pointer-events-none fixed inset-0 z-16 flex items-end justify-center px-6 pb-[12vh]">
          <div className={atEnd ? "pointer-events-auto" : ""}>
            <TextCard heading={copy.walkIn.welcome} visible={atEnd}>
              <ActionButton label={copy.walkIn.continueLabel} onClick={onWalkInComplete} />
            </TextCard>
          </div>
        </div>
      )}
      {started && !calm && !atEnd && (
        <div className="fixed bottom-[max(2rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))] z-20">
          <QuietButton label={copy.walkIn.skipLabel} onClick={skip} />
        </div>
      )}
    </section>
  );
}
