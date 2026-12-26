// The site's sound switch: a djembe drum (on request, 2026-12-22). On, it is orange, taps gently and gives off sound
// waves; off, it is grey with a line through it.
import { ICON_BUTTON_CLASS } from "./buttonStyles";

type SoundButtonProps = {
  on: boolean;
  /** Whether it is heard now: on, and not waiting for a video. The drum only moves then. */
  playing: boolean;
  onToggle: () => void;
  /** What it switches, for screen readers, which also say whether it is on. */
  label: string;
  /** Shown under a resting pointer: what a press does now. */
  hint: string;
};

export function SoundButton({ on, playing, onToggle, label, hint }: SoundButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={on}
      title={hint}
      onClick={onToggle}
      className={`${ICON_BUTTON_CLASS} ${on ? "border-accent text-accent" : "border-cream/50 text-cream"}`}
    >
      <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-6 sm:size-7">
        <g className={`${on ? "" : "opacity-80"} ${playing ? "animate-drum-tap" : ""}`}>
          {/* The skin, the goblet body, then its ropes and waist. */}
          <ellipse cx="22" cy="10" rx="13" ry="4.2" fill="currentColor" fillOpacity="0.55" />
          <path d="M9 10c0 11 8 13 8 19 0 6-2.5 9-3.5 13h17c-1-4-3.5-7-3.5-13 0-6 8-8 8-19" />
          <path d="m10.5 16 5 7 6.5-8.5 6.5 8.5 5-7M17 29h10" strokeWidth="1.8" />
        </g>
        {on ? (
          <>
            <path d="M41 15q4 5 0 11" className={playing ? "animate-sound-wave" : ""} />
            <path d="M45 11q7 9 0 19" className={playing ? "animate-sound-wave [animation-delay:0.25s]" : ""} />
          </>
        ) : (
          <path d="M7 43 41 5" strokeWidth="3.2" />
        )}
      </svg>
    </button>
  );
}
