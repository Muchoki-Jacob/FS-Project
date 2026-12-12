// A button styled as a brass plaque: gold gradient, thin darker rim, cut corners and small-caps serif lettering.

// Large enough to read and to tap on any screen, however small the picture is drawn.
const MIN_FONT_SIZE = "1.1rem";
const MIN_WIDTH = "9rem";
const MIN_HEIGHT = "2.75rem";

type PlaqueButtonProps = {
  label: string;
  onClick: () => void;
  visible: boolean;
  /** Width, height and font size as shares (%) of the picture's on-screen width. */
  widthPercent: number;
  heightPercent: number;
  fontSizePercent: number;
  fadeSeconds: number;
  /** Wait this long before fading in (never before fading out), e.g. so text above is read first. */
  fadeInDelaySeconds?: number;
};

export function PlaqueButton({ label, onClick, visible, widthPercent, heightPercent, fontSizePercent, fadeSeconds, fadeInDelaySeconds = 0 }: PlaqueButtonProps) {
  return (
    // The cut-corner shape is on the inner layers, so the focus ring on the button itself is never clipped.
    <button
      type="button"
      onClick={onClick}
      inert={!visible}
      className={`pointer-events-auto font-display font-semibold text-ink drop-shadow-md transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        width: `max(${MIN_WIDTH}, ${widthPercent}cqw)`,
        height: `max(${MIN_HEIGHT}, ${heightPercent}cqw)`,
        fontSize: `max(${MIN_FONT_SIZE}, ${fontSizePercent}cqw)`,
        transitionDuration: `${fadeSeconds}s`,
        transitionDelay: `${visible ? fadeInDelaySeconds : 0}s`,
      }}
    >
      <span className="plaque-shape block size-full bg-plaque-rim p-(--plaque-rim)">
        <span className="plaque-shape flex size-full items-center justify-between bg-linear-to-b from-plaque-light via-plaque to-plaque-deep px-[0.7em]">
          <span aria-hidden="true" className="size-[0.22em] rounded-full bg-plaque-rim" />
          <span className="small-caps tracking-wide">{label}</span>
          <span aria-hidden="true" className="size-[0.22em] rounded-full bg-plaque-rim" />
        </span>
      </span>
    </button>
  );
}
