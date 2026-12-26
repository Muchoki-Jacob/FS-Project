// The brand, revealed in the scene: a large cream title and a smaller line beneath it, with the next action in the scene below.
import type { ReactNode, RefObject } from "react";
import type { Title } from "@/types/content";
import { TitleWords } from "./TitleWords";

// Sizes follow the screen's width, within readable limits. The title is kept compact enough that the gate's whole
// stone arch fits below it on a laptop screen; on a low window (a phone held sideways) it stays clear of the header.
const TITLE_SIZE = "clamp(2.5rem, min(14cqw, 24vh - 3.4rem), 6rem)";
const TAGLINE_SIZE = "clamp(1rem, 1.9cqw, 1.6rem)";

type BrandRevealProps = {
  title: Title;
  tagline: string;
  visible: boolean;
  fadeSeconds: number;
  /** The action, in a place and with a fade of its own. */
  children: ReactNode;
  /** The title and tagline's own box (without the padding around it), for a scene that must keep clear of it. */
  textRef?: RefObject<HTMLDivElement | null>;
};

// The text sits in the sky; the action finds its own place ("Step In" stands between the open doors).
// On a tablet's width the title starts below the header, which would otherwise cover its ends.
// A warm shadow close under the letters (text-shadow-lift) keeps cream lettering readable over the bright sky.
export function BrandReveal({ title, tagline, visible, fadeSeconds, children, textRef }: BrandRevealProps) {
  return (
    <div className="@container pointer-events-none fixed inset-0 z-14 flex flex-col items-center justify-between pb-[max(4vh,env(safe-area-inset-bottom))] pt-[5vh] max-sm:portrait:pt-16 [@media(min-width:40rem)_and_(max-width:72rem)_and_(min-height:30rem)]:pt-16" inert={!visible}>
      <div
        className={`flex flex-col items-center px-(--space-lg) py-(--space-lg) text-center text-cream text-shadow-lift transition-opacity ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDuration: `${fadeSeconds}s` }}
      >
        <div ref={textRef} className="flex flex-col items-center gap-(--space-sm)">
          <h2 className="leading-none" style={{ fontSize: TITLE_SIZE }}>
            <TitleWords {...title} />
          </h2>
          <p className="font-body font-semibold" style={{ fontSize: TAGLINE_SIZE }}>
            {tagline}
          </p>
        </div>
      </div>
      {children}
    </div>
  );
}
