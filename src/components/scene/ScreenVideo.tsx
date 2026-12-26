"use client";
// A choice's video on the big screen: only the part of its frame that holds the picture, filling the screen. Pressing the
// screen pauses and plays it; a small button turns its sound off and on. Its cover shows while it loads and at its end.
import Image from "next/image";
import { useRef } from "react";
import { useScreenVideo } from "@/hooks/useScreenVideo";
import type { ScreenClip, ScreenVideoWords } from "@/types/comeAlive";

type ScreenVideoProps = {
  clip: ScreenClip;
  name: string;
  words: ScreenVideoWords;
  /** Whether it may play now: its section is in view. */
  active: boolean;
};

const pct = (share: number) => `${share * 100}%`;
const PILL = "rounded-full bg-(--place-glass) font-label font-semibold text-cream";

export function ScreenVideo({ clip, name, words, active }: ScreenVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { state, muted, togglePlay, toggleSound, events } = useScreenVideo(videoRef, active);
  const { part } = clip;
  const placed = { width: pct(clip.width / part.width), left: pct(-part.x / part.width), top: pct(-part.y / part.height) };
  const waiting = state === "loading" || state === "failed";
  const covered = waiting || state === "ended";
  const notice = { loading: words.loading, playing: null, paused: words.play, ended: words.again, failed: words.failed }[state];
  return (
    <div className="absolute inset-0 animate-screen-change overflow-hidden bg-night">
      <video
        ref={videoRef}
        src={clip.src}
        aria-label={name}
        playsInline
        preload="auto"
        disablePictureInPicture
        className="absolute h-auto max-w-none"
        style={placed}
        {...events}
      />
      <Image
        src={clip.cover}
        alt=""
        fill
        sizes="(orientation: portrait) 71vw, 44vw"
        className={`object-cover transition-opacity duration-700 ${covered ? "" : "opacity-0"}`}
      />
      <button
        type="button"
        disabled={waiting}
        aria-label={`${state === "playing" ? words.pause : state === "ended" ? words.again : words.play}: ${name}`}
        onClick={togglePlay}
        className={`absolute inset-0 grid cursor-pointer justify-items-center transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cream ${state === "playing" ? "" : state === "paused" ? "items-center bg-ink/50" : "items-start bg-ink/25 pt-[4%]"}`}
      >
        {notice && (
          <span className={`${PILL} px-5 py-2.5 text-sm`}>{notice}</span>
        )}
      </button>
      {!covered && (
        <button type="button" onClick={toggleSound} className="absolute left-1/2 top-0 min-h-11 -translate-x-1/2 cursor-pointer px-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cream">
          <span className={`${PILL} px-3 py-1 text-xs`}>{muted ? words.soundOn : words.soundOff}</span>
        </button>
      )}
    </div>
  );
}
