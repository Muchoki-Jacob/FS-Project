// React hook that runs the experience after "Walk In": the clip taking over from the landing's open gate and walking on
// past the hedge arch into the lantern tunnel, diving into its light (or the stills, with reduced motion or when the
// clip cannot play), then handing on to the hero; and Skip (the Escape key; its button was removed
// on request, 2026-12-22), which goes straight to the hero.
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { playPart, primeVideo } from "@/animations/karibuNdaniPlayer";
import { playStills } from "@/animations/stillsSequence";
import { startTunnelDive } from "@/animations/tunnelDive";
import { startVideoFocus } from "@/animations/videoFocus";
import { onWalkInComplete } from "@/animations/walkInComplete";
import { startVideoHandOver } from "@/animations/videoHandOver";
import { startVideoSteady } from "@/animations/videoSteady";
import { karibuNdaniStills, karibuNdaniTimings, videoPart } from "@/content/karibuNdani";
import { isPastWalk, type JourneyStep } from "@/lib/journeyStore";
import { findGateParts } from "@/lib/gateParts";
import type { KaribuNdaniPhase } from "@/types/karibuNdani";
import { useEscapeKey } from "./useEscapeKey";

type Playback = "walking" | "playing" | "stills" | "end";

const noop = (): void => undefined;

type KaribuNdaniOptions = {
  step: JourneyStep;
  /** Reduced motion: no walk and no video, the stills fade in instead. */
  calm: boolean;
  /** The clip is downloaded in full: warm it up at its start so its first play is as smooth as a replay. */
  loaded: boolean;
};

export function useKaribuNdani(videoRef: RefObject<HTMLVideoElement | null>, { step, calm, loaded }: KaribuNdaniOptions) {
  const [playback, setPlayback] = useState<Playback>("walking");
  const [stillIndex, setStillIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const stopRef = useRef<() => void>(noop);
  const stopPrimeRef = useRef<() => void>(noop);
  // The hero keeps the walk where it ended (under it, covered), so nothing behind the hero changes as it fades in.
  const walking = step === "walkIn" || isPastWalk(step);
  const usesStills = calm || videoFailed;

  useEffect(() => {
    const video = videoRef.current;
    if (!loaded || calm || !video) return;
    stopPrimeRef.current = primeVideo(video, videoPart.from);
    return () => stopPrimeRef.current();
  }, [loaded, calm, videoRef]);

  useEffect(() => {
    if (!walking) return;
    stopPrimeRef.current();
    let stopHandOver = noop;
    let stopSteady = noop;
    let stopFocus = noop;
    let stopDive = noop;
    let stopShow = noop;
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
    const playVideo = () => {
      const video = videoRef.current;
      if (!video) return showStills();
      stopShow = playPart(video, videoPart, {
        onPlaying: () => {
          stopSteady = startVideoSteady(video);
          stopFocus = startVideoFocus(video);
          // The hero dissolves in while the camera is still moving into the tunnel.
          stopDive = startTunnelDive(video, finish);
          setPlayback("playing");
        },
        // The clip has ended; the push into the tunnel goes on by itself until the hero covers it.
        onStopped: finish,
        onFail: () => {
          stopHandOver();
          stopSteady();
          stopFocus();
          stopDive();
          setVideoFailed(true);
          showStills();
        },
      }, karibuNdaniTimings.playableWait);
    };
    // The clip's first frame is laid over the landing at once, still hidden: it shows once it plays.
    const [layer] = findGateParts(document, "layer");
    const video = videoRef.current;
    if (calm) showStills();
    else {
      if (layer && video) stopHandOver = startVideoHandOver(layer, video);
      playVideo();
    }
    stopRef.current = () => {
      stopHandOver();
      stopSteady();
      stopFocus();
      stopDive();
      stopShow();
    };
    return () => stopRef.current();
  }, [walking, calm, videoRef]);

  // Skip: the walk stops where it is and the hero fades in over it.
  const skip = useCallback(() => {
    stopRef.current();
    videoRef.current?.pause();
    setSkipped(true);
    setPlayback("end");
    onWalkInComplete();
  }, [videoRef]);

  const phase = phaseOf(walking, playback, usesStills);
  const moving = phase === "walking" || phase === "playing" || phase === "stills";
  useEscapeKey(moving, skip);

  return { phase, stillIndex, usesStills, skipped };
}

// Before "Walk In" nothing shows; after it, the playback says how far along.
function phaseOf(walking: boolean, playback: Playback, usesStills: boolean): KaribuNdaniPhase {
  if (!walking) return "hidden";
  // With reduced motion there is no walk: the stills begin at once.
  if (playback === "walking" && usesStills) return "stills";
  return playback;
}
