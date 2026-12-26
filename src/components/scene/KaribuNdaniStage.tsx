// The Karibu ndani stage, laid over the landing: the finished walk video (its first frame laid exactly over the
// landing's open gate, see animations/walkHandOver.ts) and the stills for reduced motion, each fading in over what is below. Nothing shows before "Walk In".
import type { RefObject } from "react";
import { karibuNdaniStills, karibuNdaniTimings } from "@/content/karibuNdani";
import type { ExperiencePart, KaribuNdaniPhase, WalkVideo } from "@/types/karibuNdani";
import { ExperiencePicture } from "./ExperiencePicture";
import { ExperienceVideo } from "./ExperienceVideo";

const STAGE: ExperiencePart = "stage";

type KaribuNdaniStageProps = {
  phase: KaribuNdaniPhase;
  /** The still on top while the stills play (with reduced motion, or after the video failed). */
  stillIndex: number;
  usesStills: boolean;
  /** Skip was pressed: the clip's held frame fades in over whatever shows. */
  skipped: boolean;
  /** Reduced motion: no video at all. */
  calm: boolean;
  videoRef: RefObject<HTMLVideoElement | null>;
  /** The walk video for this screen's shape. */
  walk: WalkVideo | null;
  /** The video's local address once it is downloaded in full (until then the video waits, empty). */
  videoSrc: string | undefined;
  labels: { video: string; stills: readonly string[] };
};

export function KaribuNdaniStage({ phase, stillIndex, usesStills, skipped, calm, videoRef, walk, videoSrc, labels }: KaribuNdaniStageProps) {
  const { appear, skipFade, stillFade } = karibuNdaniTimings;
  const shown = phase === "playing" || phase === "stills" || phase === "end";

  return (
    // The evening grade is laid on the whole stage (animations/sunsetLight.ts), for the stills; the video has it in its picture.
    <div data-experience-part={STAGE} className="pointer-events-none fixed inset-0 z-12" aria-hidden={phase === "hidden"}>
      {!calm && walk && (
        <ExperienceVideo
          videoRef={videoRef}
          walk={walk}
          src={videoSrc}
          label={labels.video}
          visible={!usesStills && (phase === "playing" || phase === "end")}
          fadeSeconds={skipped ? skipFade : appear}
        />
      )}
      {karibuNdaniStills.map((still, index) => (
        <ExperiencePicture
          key={still.src}
          src={still.src}
          alt={labels.stills[index]}
          sky={still.sky}
          focusX={still.focusX}
          visible={usesStills && shown && stillIndex >= index}
          fadeSeconds={skipped ? skipFade : stillFade}
        />
      ))}
    </div>
  );
}
