// Site header: the Film Sunset logo on the left, and room for its controls on the right. On the smallest phones (under 23rem) all of it draws in, so nothing touches.
import Image from "next/image";
import type { ReactNode } from "react";

type HeaderProps = {
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
  /** The brand name, read out in place of the logo. */
  logoAlt: string;
  /** A soft light pool behind the logo, for darker scenes (it fades in and out). */
  backed?: boolean;
  /** Shown at the right. */
  children?: ReactNode;
};

const BACKING_FADE_SECONDS = 0.8;
/** The pool turns from pale to dusk over this long. */
const DUSK_FADE_SECONDS = 1.1;
/** Set by the sunset (animations/sunsetLight.ts): 0 the pale pool, 1 its warm dusk glow. */
const DUSK = "var(--logo-dusk, 0)";

export function Header({ logoSrc, logoWidth, logoHeight, logoAlt, backed = false, children }: HeaderProps) {
  return (
    // z-20: above every chapter overlay (z-10), so the header always shows.
    <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between px-[max(1.5rem,env(safe-area-inset-left),env(safe-area-inset-right))] pb-4 max-[23rem]:px-3 pt-[max(1rem,env(safe-area-inset-top))]">
      <div className="relative shrink-0">
        {/* Larger than the logo, so the pool's soft edge fades out well beyond it. */}
        <div
          aria-hidden="true"
          className={`absolute -inset-x-6 -inset-y-4 transition-opacity ${backed ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDuration: `${BACKING_FADE_SECONDS}s` }}
        >
          <div className="absolute inset-0 bg-(image:--logo-backing) transition-opacity" style={{ opacity: `calc(1 - ${DUSK})`, transitionDuration: `${DUSK_FADE_SECONDS}s` }} />
          <div className="absolute inset-0 bg-(image:--logo-backing-dusk) transition-opacity" style={{ opacity: DUSK, transitionDuration: `${DUSK_FADE_SECONDS}s` }} />
        </div>
        <Image src={logoSrc} alt={logoAlt} width={logoWidth} height={logoHeight} preload className="relative h-14 w-auto max-[23rem]:h-10 sm:h-20" />
      </div>
      <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">{children}</div>
    </header>
  );
}
