// React hook that runs the sunset over the journey: golden hour on the landing, then, after "Walk In", the sun setting
// and the evening coming in with the clip frame by frame to dusk at the arch (or gliding there under the reduced-motion stills, or on Skip).
import { useEffect, useRef, type RefObject } from "react";
import { startSkyPainter } from "@/animations/skyPainter";
import { createSunsetLight, sunsetAtClipTime, type SunsetLight } from "@/animations/sunsetLight";
import { karibuNdaniTimings } from "@/content/karibuNdani";
import { sunsetOnStills } from "@/content/sunset";
import type { KaribuNdaniPhase } from "@/types/karibuNdani";

const DUSK = 1;

type SunsetOptions = {
  phase: KaribuNdaniPhase;
  stillIndex: number;
  usesStills: boolean;
  skipped: boolean;
};

export function useSunset(
  skyRef: RefObject<HTMLDivElement | null>,
  videoRef: RefObject<HTMLVideoElement | null>,
  { phase, stillIndex, usesStills, skipped }: SunsetOptions,
): void {
  const lightRef = useRef<SunsetLight | null>(null);

  useEffect(() => {
    if (!skyRef.current) return;
    const light = createSunsetLight(skyRef.current);
    // The sky's colours and the sun are painted only in the open sky, behind everything the pictures and the clip show.
    const stopMask = startSkyPainter(skyRef.current, light.progress);
    lightRef.current = light;
    return () => {
      light.stop();
      stopMask();
      lightRef.current = null;
    };
  }, [skyRef]);

  useEffect(() => {
    const light = lightRef.current;
    const video = videoRef.current;
    if (!light) return;
    const { skipFade, stillFade } = karibuNdaniTimings;
    if (phase === "playing" && video) return light.followClip(video);
    if (phase === "stills") light.glideTo(sunsetOnStills[stillIndex] ?? DUSK, stillFade);
    else if (phase === "end") {
      if (usesStills || skipped || !video) light.glideTo(usesStills ? (sunsetOnStills[stillIndex] ?? DUSK) : DUSK, usesStills ? stillFade : skipFade);
      else light.set(sunsetAtClipTime(video.currentTime));
    }
  }, [phase, stillIndex, usesStills, skipped, videoRef]);
}
