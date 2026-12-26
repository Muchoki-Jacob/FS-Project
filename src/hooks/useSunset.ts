// React hook that runs the light over the landing: golden hour and its sun, until the walk video takes over with the
// whole sunset already in its picture. With the reduced-motion stills it glides on to dusk under them, or on Skip.
import { useEffect, useRef, type RefObject } from "react";
import { startSkyPainter } from "@/animations/skyPainter";
import { createSunsetLight, type SunsetLight } from "@/animations/sunsetLight";
import { karibuNdaniTimings } from "@/content/karibuNdani";
import { sunsetOnStills } from "@/content/sunset";
import type { KaribuNdaniPhase, WalkVideo } from "@/types/karibuNdani";

const DUSK = 1;

type SunsetOptions = {
  phase: KaribuNdaniPhase;
  stillIndex: number;
  usesStills: boolean;
  skipped: boolean;
  walk: WalkVideo | null;
};

/** Returns whether the video now carries the light, so the landing's own sun can go. */
export function useSunset(
  skyRef: RefObject<HTMLDivElement | null>,
  videoRef: RefObject<HTMLVideoElement | null>,
  { phase, stillIndex, usesStills, skipped, walk }: SunsetOptions,
): boolean {
  const lightRef = useRef<SunsetLight | null>(null);
  const inVideo = !usesStills && (phase === "playing" || (phase === "end" && !skipped));
  const sun = usesStills ? null : (walk?.sun ?? null);

  useEffect(() => {
    if (!skyRef.current) return;
    const light = createSunsetLight(skyRef.current);
    lightRef.current = light;
    return () => {
      light.stop();
      lightRef.current = null;
    };
  }, [skyRef]);

  // The sky's colours and the sun are painted only in the open sky, behind everything the pictures show; not at all
  // once the video plays, so the browser has nothing but the video to draw.
  useEffect(() => {
    const light = lightRef.current;
    if (!skyRef.current || !light || inVideo) return;
    return startSkyPainter(skyRef.current, light.progress, sun);
  }, [skyRef, inVideo, sun]);

  useEffect(() => {
    const light = lightRef.current;
    const video = videoRef.current;
    if (!light) return;
    const { skipFade, stillFade } = karibuNdaniTimings;
    if (phase === "playing" && video) return light.followWithLogo(video);
    if (usesStills && (phase === "stills" || phase === "end")) light.glideTo(sunsetOnStills[stillIndex] ?? DUSK, stillFade);
    else if (phase === "end" && skipped) light.glideTo(DUSK, skipFade);
  }, [phase, stillIndex, usesStills, skipped, videoRef]);

  return inVideo;
}
