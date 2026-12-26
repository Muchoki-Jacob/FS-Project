// The hero's photo, covering the screen and held still, dimmed so the words over it read, with its own lights above
// the dim: the big screen shown bright and clear (its Film Sunset logo too), and the festoon bulbs twinkling where they
// hang in the photo. The photo is shown as delivered; the dim and the light are laid over it. With reduced motion the
// bulbs hold still and lit.
import Image from "next/image";
import type { Twinkle } from "@/animations/heroSparkle";
import { Bulbs } from "./Bulbs";

type Box = { readonly x: number; readonly y: number; readonly width: number; readonly height: number };

type HeroBackdropProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Where the photo stays in view when cropped (shares % across and down), as with CSS background-position. */
  focus: { readonly x: number; readonly y: number };
  bulbs: readonly Twinkle[];
  /** The big screen's picture in the photo (shares %). */
  screen: Box;
};

const pct = (share: number) => `${share}%`;
const FULL = 100;

export function HeroBackdrop({ src, alt, width, height, focus, bulbs, screen }: HeroBackdropProps) {
  // The cover box is exactly the photo as drawn (cropped by the screen), so every light sits on its spot in the photo.
  const cover = {
    width: `max(100cqw, calc(100cqh * ${width / height}))`,
    height: `max(100cqh, calc(100cqw * ${height / width}))`,
    left: pct(focus.x),
    top: pct(focus.y),
    transform: `translate(-${pct(focus.x)}, -${pct(focus.y)})`,
  };
  // The same photo again, cut to the big screen and lifted, above the dim.
  const screenCut = `inset(${pct(screen.y)} ${pct(FULL - screen.x - screen.width)} ${pct(FULL - screen.y - screen.height)} ${pct(screen.x)})`;
  return (
    // Its size is what the cover box below is measured against.
    <div className="absolute inset-0 overflow-hidden" style={{ containerType: "size" }}>
      <div className="absolute @container" style={cover}>
        <Image src={src} alt={alt} fill sizes="100vw" loading="eager" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-(--hero-dim)" />
        <Image src={src} alt="" aria-hidden="true" fill sizes="100vw" className="object-cover brightness-(--hero-screen-lift)" style={{ clipPath: screenCut }} />
        <Bulbs bulbs={bulbs} />
        {/* Where the screen is, for the camera that pushes in on it (animations/intoScreen.ts). */}
        <span
          data-big-screen
          aria-hidden="true"
          className="absolute"
          style={{ left: pct(screen.x), top: pct(screen.y), width: pct(screen.width), height: pct(screen.height) }}
        />
      </div>
    </div>
  );
}
