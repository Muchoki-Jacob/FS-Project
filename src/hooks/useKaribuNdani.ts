// React hook that runs the experience after "Step In": the finished walk video taking over from the landing's open gate
// and walking on into the lantern tunnel (or the stills, with reduced motion or when the video cannot play), then
// handing on to the hero; and Skip (the Escape key; its button was removed on request, 2026-12-22).
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { playVideo, primeVideo } from "@/animations/karibuNdaniPlayer";
import { playStills } from "@/animations/stillsSequence";
import { whenVideoReaches } from "@/animations/videoFrames";
import { prepareWalkHandOver } from "@/animations/walkHandOver";
import { onWalkInComplete } from "@/animations/walkInComplete";
import { karibuNdaniStills, karibuNdaniTimings } from "@/content/karibuNdani";
import { heroComesInAt } from "@/content/walkVideos";
import { isPastWalk, type JourneyStep } from "@/lib/journeyStore";
import { findGateParts } from "@/lib/gateParts";
import type { KaribuNdaniPhase, WalkVideo } from "@/types/karibuNdani";
import { useEscapeKey } from "./useEscapeKey";

type Playback = "walking" | "playing" | "stills" | "end";

const noop = (): void => undefined;

type KaribuNdaniOptions = {
  step: JourneyStep;
  /** Reduced motion: no walk and no video, the stills fade in instead. */
  calm: boolean;
  /** The walk video for this screen's shape (null until the page knows its size). */
  walk: WalkVideo | null;
  /** It is downloaded in full: warm it up at its start so its first play is as smooth as a replay. */
  loaded: boolean;
};

export function useKaribuNdani(videoRef: RefObject<HTMLVideoElement | null>, { step, calm, walk, loaded }: KaribuNdaniOptions) {
  const [playback, setPlayback] = useState<Playback>("walking");
  const [stillIndex, setStillIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const stopRef = useRef<() => void>(noop);
  // The hero keeps the walk where it ended (under it, covered), so nothing behind the hero changes as it fades in.
  const walking = step === "walkIn" || isPastWalk(step);
  const usesStills = calm || videoFailed;

  // Only before "Step In": on a slow connection the video may arrive after it, and the warm-up, which rewinds the video,
  // would then stop the walk just as it starts.
  useEffect(() => {
    const video = videoRef.current;
    if (!loaded || calm || walking || !video) return;
    return primeVideo(video);
  }, [loaded, calm, walking, videoRef]);

  useEffect(() => {
    if (!walking) return;
    let stopShow = noop;
    let stopWaiting = noop;
    const finish = () => {
      setPlayback("end");
      onWalkInComplete();
    };
    const showStills = () => {
      stopShow = playStills(0, karibuNdaniStills.length, karibuNdaniTimings, (index) => {
        setStillIndex(index);
        setPlayback("stills");
      }, finish);
    };
    const [layer] = findGateParts(document, "layer");
    const video = videoRef.current;
    // The video is laid over the landing at once, still unseen: it shows once it plays.
    const handOver = !calm && layer && video && walk ? prepareWalkHandOver(layer, video, walk) : null;
    if (!handOver || !video) showStills();
    else {
      stopShow = playVideo(video, {
        onPlaying: () => {
          handOver.start();
          // The hero dissolves in while the camera is still moving into the tunnel; the video plays on beneath it.
          stopWaiting = whenVideoReaches(video, heroComesInAt, finish);
          setPlayback("playing");
        },
        onEnded: finish,
        onFail: () => {
          stopWaiting();
          handOver.stop();
          setVideoFailed(true);
          showStills();
        },
      }, karibuNdaniTimings.playableWait);
    }
    stopRef.current = () => {
      stopWaiting();
      stopShow();
    };
    return () => stopRef.current();
  }, [walking, calm, walk, videoRef]);

  // Skip: the walk stops where it is and the hero fades in over it.
  const skip = useCallback(() => {
    stopRef.current();
    setSkipped(true);
    setPlayback("end");
    onWalkInComplete();
  }, []);

  const phase = phaseOf(walking, playback, usesStills);
  const moving = phase === "walking" || phase === "playing" || phase === "stills";
  useEscapeKey(moving, skip);

  return { phase, stillIndex, usesStills, skipped };
}

// Before "Step In" nothing shows; after it, the playback says how far along.
function phaseOf(walking: boolean, playback: Playback, usesStills: boolean): KaribuNdaniPhase {
  if (!walking) return "hidden";
  // With reduced motion there is no walk: the stills begin at once.
  if (playback === "walking" && usesStills) return "stills";
  return playback;
}
