"use client";
// Karibu ndani chapter: "Walk In" hands over to the clip, whose first frame is the landing's own open gate: it walks on
// through the doorway, past the tents and the lantern-lit hedge arch, and pushes on into the tunnel, while the sun
// sets from golden hour to dusk; the hero dissolves in over the push. Reduced motion, or a video that cannot play:
// stills fade in instead.
import { useRef } from "react";
import { copy } from "@/content/copy";
import { karibuNdaniTimings } from "@/content/karibuNdani";
import { useFullyLoadedMedia } from "@/hooks/useFullyLoadedMedia";
import { useSunset } from "@/hooks/useSunset";
import { SunsetSky } from "@/components/scene/SunsetSky";
import { useJourney } from "@/hooks/useJourney";
import { useKaribuNdani } from "@/hooks/useKaribuNdani";
import { useLandingLoaded } from "@/hooks/useLandingLoaded";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWalkVideo } from "@/hooks/useWalkVideo";
import { KaribuNdaniStage } from "@/components/scene/KaribuNdaniStage";

const text = copy.karibuNdani;
const LABELS = { video: text.label, stills: text.stillsAlt };

export function KaribuNdaniChapter() {
  const { step } = useJourney();
  const calm = useReducedMotion();
  // The video is fetched only once the landing has loaded, so the landing is never slowed.
  const warm = useLandingLoaded(karibuNdaniTimings.warmDelay);
  // Downloaded in full first, so even the first play never waits on the network (reduced motion: never needed).
  // Only the one made for this screen's shape.
  const walk = useWalkVideo(step !== "gate" && step !== "inside");
  const videoSrc = useFullyLoadedMedia(walk?.src, warm && !calm);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { phase, stillIndex, usesStills, skipped } = useKaribuNdani(videoRef, { step, calm, walk, loaded: !!videoSrc });
  // Golden hour on the landing; the video then carries the sunset in its own picture.
  const skyRef = useRef<HTMLDivElement>(null);
  const lightInVideo = useSunset(skyRef, videoRef, { phase, stillIndex, usesStills, skipped, walk });

  return (
    <section aria-label={text.label}>
      <SunsetSky skyRef={skyRef} gone={lightInVideo} fadeSeconds={karibuNdaniTimings.appear} />
      {(warm || phase !== "hidden") && (
        <KaribuNdaniStage
          phase={phase}
          stillIndex={stillIndex}
          usesStills={usesStills}
          skipped={skipped}
          calm={calm}
          videoRef={videoRef}
          walk={walk}
          videoSrc={videoSrc}
          labels={LABELS}
        />
      )}
    </section>
  );
}
