// The crowd close to the big screen, under the same night glow as the hero: the photo dimmed, the screen's frame and
// logo clear above the dim, whatever is chosen shown exactly inside the screen (`children`), and the bulbs twinkling.
// Wide windows: the photo covers the window, the screen a little below the middle. Tall ones (a phone): the photo is
// drawn wider than the window, so the screen is large, and fades into the night above and below.
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { Twinkle } from "@/animations/heroSparkle";
import { Bulbs } from "./Bulbs";

type Box = { readonly x: number; readonly y: number; readonly width: number; readonly height: number };

type CrowdBackdropProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** The big screen's picture in the photo (shares %), and the exact shape of its edge inside that box. */
  screen: Box;
  screenEdge: string;
  /** The screen's frame, a CSS clip shape over the whole photo. */
  frame: string;
  bulbs: readonly Twinkle[];
  /** The camera leans in a little once the visitor has chosen something. */
  near: boolean;
  children: ReactNode;
};

const pct = (share: number) => `${share}%`;
/** The screen's skirt melts into the dark crowd below it. */
const SKIRT_FADE = "linear-gradient(black 71.5%, transparent 78.8%)";
// The photo's box, in shares of the window: its width, and how far down the window the screen's middle sits.
const WIDE = "[--photo-width:max(100cqw,calc(100cqh*var(--photo-shape)))] [--screen-at:52.5cqh] [--top-least:calc(100cqh-var(--photo-width)/var(--photo-shape))] [--top-most:0px]";
const TALL = "portrait:[--photo-width:190cqw] portrait:[--screen-at:48cqh] portrait:[--top-least:-100cqh] portrait:[--top-most:100cqh] portrait:[mask-image:linear-gradient(transparent,black_20%,black_84%,transparent)]";

export function CrowdBackdrop({ src, alt, width, height, screen, screenEdge, frame, bulbs, near, children }: CrowdBackdropProps) {
  const middle = { x: (screen.x + screen.width / 2) / 100, y: (screen.y + screen.height / 2) / 100 };
  const photo = {
    "--photo-shape": width / height,
    width: "var(--photo-width)",
    height: "calc(var(--photo-width) / var(--photo-shape))",
    left: `clamp(calc(100cqw - var(--photo-width)), calc(50cqw - ${middle.x} * var(--photo-width)), 0px)`,
    top: `clamp(var(--top-least), calc(var(--screen-at) - ${middle.y} * var(--photo-width) / var(--photo-shape)), var(--top-most))`,
  } as CSSProperties;
  const screenBox = { left: pct(screen.x), top: pct(screen.y), width: pct(screen.width), height: pct(screen.height) };
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ containerType: "size" }}>
      <div className={`absolute ${WIDE} ${TALL}`} style={photo}>
        <div
          className={`absolute inset-0 @container transition-transform duration-1000 ease-in-out motion-reduce:transition-none ${near ? "scale-105" : ""}`}
          style={{ transformOrigin: `${pct(middle.x * 100)} ${pct(middle.y * 100)}` }}
        >
          <Image src={src} alt={alt} fill sizes="(orientation: portrait) 190vw, 100vw" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-(--crowd-dim)" />
          <div aria-hidden="true" className="absolute inset-0 bg-(image:--crowd-glow-sky)" />
          <div aria-hidden="true" className="absolute inset-0 bg-(image:--crowd-glow-horizon) mix-blend-screen" />
          <Image
            src={src}
            alt=""
            aria-hidden="true"
            fill
            sizes="(orientation: portrait) 190vw, 100vw"
            className="object-cover"
            style={{ clipPath: frame, maskImage: SKIRT_FADE }}
          />
          <div data-big-screen className="absolute overflow-hidden @container-[size]" style={{ ...screenBox, clipPath: screenEdge }}>
            {children}
          </div>
          <Bulbs bulbs={bulbs} />
        </div>
      </div>
    </div>
  );
}
