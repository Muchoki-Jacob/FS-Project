// Site header: the Film Sunset logo on the left (its letters turn from navy to cream as the evening comes), and room for its controls on the right. On the smallest phones (under 23rem) all of it draws in, so nothing touches.
import Image from "next/image";
import type { ReactNode } from "react";

type Logo = { readonly src: string; readonly width: number; readonly height: number };

type HeaderProps = {
  /** For bright scenes. */
  logo: Logo;
  /** The same logo for dark scenes. */
  nightLogo: Logo;
  /** The brand name, read out in place of the logo. */
  logoAlt: string;
  /** Shown at the right. */
  children?: ReactNode;
};

/** The one logo turns into the other over this long. */
const DUSK_FADE_SECONDS = 1.1;
/** Set by the sunset (animations/sunsetLight.ts): 0 a bright scene, 1 from dusk on. */
const DUSK = "var(--logo-dusk, 0)";
const LOGO_CLASS = "h-14 w-auto transition-opacity max-[23rem]:h-10 sm:h-20";

export function Header({ logo, nightLogo, logoAlt, children }: HeaderProps) {
  const transitionDuration = `${DUSK_FADE_SECONDS}s`;
  return (
    // z-20: above every chapter overlay (z-10), so the header always shows.
    <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between px-[max(1.5rem,env(safe-area-inset-left),env(safe-area-inset-right))] pb-4 max-[23rem]:px-3 pt-[max(1rem,env(safe-area-inset-top))]">
      <div className="relative shrink-0">
        <Image {...logo} alt={logoAlt} preload unoptimized className={LOGO_CLASS} style={{ opacity: `calc(1 - ${DUSK})`, transitionDuration }} />
        <Image {...nightLogo} alt="" preload unoptimized className={`absolute inset-0 ${LOGO_CLASS}`} style={{ opacity: DUSK, transitionDuration }} />
      </div>
      <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">{children}</div>
    </header>
  );
}
