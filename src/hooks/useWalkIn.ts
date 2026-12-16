// React hook that runs the walk-in once "Walk In" is pressed: it measures the landing as it is on screen, plans the
// walk from there, and the player draws it every frame and marks the stop at the tents. With reduced motion there is
// no walk: the tents close-up shows, still.
import { useEffect, useRef, type RefObject } from "react";
import { clearWalkIn, drawWalkInFrame, sizeWalkInStage, type LandingParts, type WalkInStageParts } from "@/animations/walkInDraw";
import { planWalkIn, walkInFrameAt } from "@/animations/walkInFrame";
import { createWalkInPlayer, type WalkInPlayer } from "@/animations/walkInPlayer";
import { WALK_IN_TEXT_AT } from "@/content/walkIn";
import { findGateParts } from "@/lib/gateParts";
import { markAtEnd } from "@/lib/journeyStore";

type WalkInOptions = {
  /** "Walk In" has been pressed. */
  started: boolean;
  /** Reduced motion: the end frame, still. */
  calm: boolean;
};

const START = 0;
const END = 1;

export function useWalkIn(
  sectionRef: RefObject<HTMLElement | null>,
  partsRef: RefObject<WalkInStageParts | null>,
  { started, calm }: WalkInOptions,
): { skip: () => void } {
  const playerRef = useRef<WalkInPlayer | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const parts = partsRef.current;
    const [layer] = findGateParts(document, "layer");
    const [camera] = layer ? findGateParts(layer, "camera") : [];
    const [garden] = layer ? findGateParts(layer, "garden") : [];
    if (!started || !section || !parts || !layer || !camera || !garden) return;
    // Everything on the stage but the garden lies in the wall's plane.
    const landing: LandingParts = { layer, wallParts: Array.from(camera.children).filter((child): child is HTMLElement => child instanceof HTMLElement && child !== garden) };

    let p = calm ? END : START;
    // Measured with the landing where it stopped, before the walk moves it.
    const measure = () => {
      clearWalkIn(landing);
      const plan = planWalkIn(garden.getBoundingClientRect(), { width: window.innerWidth, height: window.innerHeight });
      return { plan, tentsWidth: sizeWalkInStage(parts, landing, plan) };
    };
    let layout = measure();
    const draw = () => drawWalkInFrame(parts, landing, walkInFrameAt(layout.plan, p), layout.tentsWidth);
    const remeasure = () => {
      layout = measure();
      draw();
    };
    window.addEventListener("resize", remeasure);
    draw();

    if (calm) {
      markAtEnd(true);
      return () => window.removeEventListener("resize", remeasure);
    }
    const player = createWalkInPlayer({
      section,
      dragArea: document.body,
      onFrame: (next) => {
        p = next;
        draw();
        markAtEnd(p > WALK_IN_TEXT_AT);
      },
    });
    playerRef.current = player;
    return () => {
      player.stop();
      playerRef.current = null;
      window.removeEventListener("resize", remeasure);
    };
  }, [sectionRef, partsRef, started, calm]);

  return { skip: () => playerRef.current?.skip() };
}
