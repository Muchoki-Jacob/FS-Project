// A moment of the evening as a photo card: a snapshot with a soft cream edge, its title and one line under it (and an
// optional action). It rises in after `delay` seconds (fades only, with reduced motion). It stands upright, as tall as
// the others in its row; only the one touched, or under the pointer, tilts and lifts a little.
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

type MomentCardProps = {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  line: string;
  /** Degrees: how far the card tilts while touched or under the pointer. */
  tilt: number;
  /** Seconds before it rises in. */
  delay: number;
  /** Optional action under the line, such as a link. */
  children?: ReactNode;
};

/** The photo's shape on every card, so they line up whatever their own shape. */
const PHOTO_SHAPE = "aspect-[4/3]";

export function MomentCard({ src, width, height, alt, title, line, tilt, delay, children }: MomentCardProps) {
  return (
    <figure className="h-full animate-moment-rise opacity-0" style={{ animationDelay: `${delay}s` }}>
      <div
        className="h-full rounded-2xl bg-cream/90 p-2 shadow-(--moment-shadow) transition-[rotate,translate] duration-500 ease-out hover:rotate-(--tilt) hover:-translate-y-1.5 active:rotate-(--tilt) active:-translate-y-1.5"
        style={{ "--tilt": `${tilt}deg` } as CSSProperties}
      >
        <div className={`relative overflow-hidden rounded-xl ${PHOTO_SHAPE}`}>
          <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 16rem, 66vw" className="size-full object-cover" />
        </div>
        <figcaption className="px-2 pb-1.5 pt-3">
          <p className="font-display text-2xl leading-none tracking-wide text-ink">{title}</p>
          <p className="mt-1 font-body text-sm leading-snug text-ink/75">{line}</p>
          {children && <div className="mt-3">{children}</div>}
        </figcaption>
      </div>
    </figure>
  );
}
