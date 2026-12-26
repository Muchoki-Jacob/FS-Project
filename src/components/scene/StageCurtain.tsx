// The front of the events stage: the red curtain's cloth, the light on it while it is closed, the stage's gold front edge,
// and the tied drapes at the sides, which always stay. The cloth is drawn on the canvas (animations/stageCurtain.ts).
import Image from "next/image";
import { stageDrape } from "@/content/eventsStage";

export function StageCurtain() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <canvas data-stage-cloth className="stage-cloth absolute left-0 top-0 w-full" />
      <div data-stage-closed-light className="absolute inset-0 mix-blend-screen blur-[7px]">
        <div className="stage-closed-light absolute inset-0" />
      </div>
      <div className="stage-edge absolute inset-x-0 bottom-0" />
      <Image {...stageDrape} alt="" unoptimized className="stage-drape absolute left-0 top-0" />
      <Image {...stageDrape} alt="" unoptimized className="stage-drape absolute right-0 top-0 -scale-x-100" />
    </div>
  );
}
