// Quiet scroll hint: a line with a dot drifting down, shown while the visitor must scroll to continue.

type ScrollCueProps = {
  /** Read by screen readers only. */
  label: string;
  visible: boolean;
};

export function ScrollCue({ label, visible }: ScrollCueProps) {
  return (
    <div
      aria-hidden={!visible}
      className={`fixed bottom-8 left-1/2 z-10 -translate-x-1/2 transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="sr-only">{label}</span>
      <div className="relative h-12 w-px bg-cream/40">
        <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 rounded-full bg-cream motion-safe:animate-scroll-cue" />
      </div>
    </div>
  );
}
