// A headline written into the scene, in the look every title shares.
import type { Title } from "@/types/content";
import { TitleWords } from "./TitleWords";

// Never smaller than this, however small the picture is drawn.
const MIN_FONT_SIZE = "1.5rem";
// Never larger than this share of the screen's width: on tall screens the picture is drawn wide, and a headline
// scaled with it would crowd the logo above and the stone ring below.
const MAX_FONT_SIZE = "7.6vw";

type SceneHeadlineProps = {
  title: Title;
  visible: boolean;
  /** Font size as a share (%) of the picture's on-screen width. */
  sizePercentOfWidth: number;
  fadeSeconds: number;
};

export function SceneHeadline({ title, visible, sizePercentOfWidth, fadeSeconds }: SceneHeadlineProps) {
  return (
    <h1
      className={`w-max max-w-[90vw] text-center leading-none transition-opacity ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ fontSize: `max(${MIN_FONT_SIZE}, min(${sizePercentOfWidth}cqw, ${MAX_FONT_SIZE}))`, transitionDuration: `${fadeSeconds}s` }}
    >
      <TitleWords {...title} />
    </h1>
  );
}
