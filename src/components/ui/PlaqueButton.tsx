// A button (or, given an href, a link) styled as a brass plaque: gold gradient, thin darker rim, cut corners and
// small-caps serif lettering.

// Large enough to read and to tap on any screen, however small the picture is drawn.
const MIN_FONT_SIZE = "1.1rem";
const MIN_WIDTH = "9rem";
const MIN_HEIGHT = "2.75rem";

type PlaqueButtonProps = {
  label: string;
  /** An action on this page, or `href` to go somewhere else. */
  onClick?: () => void;
  href?: string;
  visible: boolean;
  /** Width, height and font size as shares (%) of the picture's on-screen width. */
  widthPercent: number;
  heightPercent: number;
  fontSizePercent: number;
  fadeSeconds: number;
  /** Wait this long before fading in (never before fading out), e.g. so text above is read first. */
  fadeInDelaySeconds?: number;
};

export function PlaqueButton({ label, onClick, href, visible, widthPercent, heightPercent, fontSizePercent, fadeSeconds, fadeInDelaySeconds = 0 }: PlaqueButtonProps) {
  const look = {
    inert: !visible,
    className: `pointer-events-auto inline-block min-w-max cursor-pointer font-display font-semibold text-ink drop-shadow-md transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream ${
      visible ? "opacity-100" : "opacity-0"
    }`,
    style: {
      width: `max(${MIN_WIDTH}, ${widthPercent}cqw)`,
      height: `max(${MIN_HEIGHT}, ${heightPercent}cqw)`,
      fontSize: `max(${MIN_FONT_SIZE}, ${fontSizePercent}cqw)`,
      transitionDuration: `${fadeSeconds}s`,
      transitionDelay: `${visible ? fadeInDelaySeconds : 0}s`,
    },
  };
  // The cut-corner shape is on the inner layers, so the focus ring on the button itself is never clipped.
  const plaque = (
    <span className="plaque-shape block size-full bg-plaque-rim p-(--plaque-rim)">
      <span className="plaque-shape flex size-full items-center justify-between bg-linear-to-b from-plaque-light via-plaque to-plaque-deep px-[0.7em]">
        <span aria-hidden="true" className="size-[0.22em] rounded-full bg-plaque-rim" />
        <span className="small-caps whitespace-nowrap tracking-wide">{label}</span>
        <span aria-hidden="true" className="size-[0.22em] rounded-full bg-plaque-rim" />
      </span>
    </span>
  );
  return href ? (
    <a href={href} {...look}>
      {plaque}
    </a>
  ) : (
    <button type="button" onClick={onClick} {...look}>
      {plaque}
    </button>
  );
}
