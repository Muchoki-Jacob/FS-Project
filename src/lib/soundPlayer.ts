// Plays the site's sound as the shared state says (lib/soundStore.ts), fading in and out; silent while the tab is hidden.
import { siteSound } from "@/content/sound";
import { getSound, soundRefused, subscribeToSound } from "./soundStore";

/** What a browser reports when a sound is stopped before it began: not a failure. */
const INTERRUPTED = "AbortError";

export function startSoundPlayer(): () => void {
  // Made (and downloaded) only once the sound is first on.
  let audio: HTMLAudioElement | null = null;
  let frame = 0;

  const fadeTo = (sound: HTMLAudioElement, goal: number) => {
    cancelAnimationFrame(frame);
    let last = performance.now();
    const step = (now: number) => {
      const move = ((now - last) / 1000 / siteSound.fadeSeconds) * siteSound.volume;
      last = now;
      const left = goal - sound.volume;
      sound.volume = Math.abs(left) <= move ? goal : sound.volume + Math.sign(left) * Math.max(move, 0);
      if (sound.volume !== goal && Math.abs(left) > move) frame = requestAnimationFrame(step);
      else if (goal === 0) sound.pause();
    };
    frame = requestAnimationFrame(step);
  };

  /** Skips the silence at the end of the file. */
  const startAgain = () => {
    if (audio && audio.currentTime >= siteSound.endsAt) audio.currentTime = 0;
  };

  // Called straight from the visitor's press, as browsers only let a sound begin then.
  const follow = () => {
    const { on, hushed } = getSound();
    const visible = document.visibilityState === "visible";
    if (on && !hushed && visible) {
      if (!audio) {
        audio = new Audio(siteSound.src);
        audio.loop = true;
        audio.volume = 0;
        audio.addEventListener("timeupdate", startAgain);
      }
      audio.play().catch((error: unknown) => {
        if (!(error instanceof DOMException) || error.name !== INTERRUPTED) soundRefused();
      });
      fadeTo(audio, siteSound.volume);
    } else if (audio && visible) {
      fadeTo(audio, 0);
    } else if (audio) {
      // A hidden tab draws no frames, so there is no fade to wait for.
      cancelAnimationFrame(frame);
      audio.pause();
    }
  };

  const unsubscribe = subscribeToSound(follow);
  document.addEventListener("visibilitychange", follow);
  return () => {
    unsubscribe();
    document.removeEventListener("visibilitychange", follow);
    cancelAnimationFrame(frame);
    audio?.pause();
  };
}
