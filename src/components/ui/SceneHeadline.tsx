// A headline written into the scene: warm italic serif in dark brown, with a soft cream glow for readability.

// Never smaller than this, however small the picture is drawn.
const MIN_FONT_SIZE = "1.25rem";

type SceneHeadlineProps = {
  text: string;
  visible: boolean;
  /** Font size as a share (%) of the picture's on-screen width. */
  sizePercentOfWidth: number;
  fadeSeconds: number;
};

export function SceneHeadline({ text, visible, sizePercentOfWidth, fadeSeconds }: SceneHeadlineProps) {
  return (
    <h1
      className={`w-max max-w-[90vw] text-center font-display font-bold italic leading-tight text-cocoa text-shadow-glow transition-opacity ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ fontSize: `max(${MIN_FONT_SIZE}, ${sizePercentOfWidth}cqw)`, transitionDuration: `${fadeSeconds}s` }}
    >
      {text}
    </h1>
  );
}
