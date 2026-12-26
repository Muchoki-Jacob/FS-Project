// Plays a video on the big screen while `active` (its section is in view and the tab is open), and tells what it is doing.
// The visitor pressed for it, so it starts with sound; a browser that refuses that gets it silent, with sound one press away.
import { useEffect, useRef, useState, type RefObject } from "react";
import { hushSound } from "@/lib/soundStore";

export type ScreenVideoState = "loading" | "playing" | "paused" | "ended" | "failed";

/** What a browser calls its refusal to start a video with sound. */
const REFUSED = "NotAllowedError";

function start(video: HTMLVideoElement) {
  video.play().catch((error: unknown) => {
    if (!(error instanceof DOMException) || error.name !== REFUSED || video.muted) return;
    video.muted = true;
    video.play().catch(() => undefined);
  });
}

export function useScreenVideo(videoRef: RefObject<HTMLVideoElement | null>, active: boolean) {
  const [state, setState] = useState<ScreenVideoState>("loading");
  const [muted, setMuted] = useState(false);
  /** Paused by the visitor (or played to its end): it then never starts again by itself. */
  const held = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !active) return;
    if (!held.current) start(video);
    // Also when it is taken off the screen, so no sound is ever left playing.
    return () => video.pause();
  }, [videoRef, active]);

  // The site's own sound waits while this one is heard.
  const heard = active && state === "playing" && !muted;
  useEffect(() => {
    if (!heard) return;
    hushSound(true);
    return () => hushSound(false);
  }, [heard]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    held.current = !video.paused;
    if (video.paused) start(video);
    else video.pause();
  };
  const toggleSound = () => {
    const video = videoRef.current;
    if (video) video.muted = !video.muted;
  };
  const events = {
    onPlaying: () => setState("playing"),
    onPause: () => setState((now) => (now === "loading" ? now : "paused")),
    onEnded: () => {
      held.current = true;
      setState("ended");
    },
    onError: () => setState("failed"),
    onVolumeChange: () => setMuted(Boolean(videoRef.current?.muted)),
  };
  return { state, muted, togglePlay, toggleSound, events };
}
