// Site header: the Film Sunset logo on the left. (The Tickets button is left out for now; see docs/features.md.)
import Image from "next/image";

type HeaderProps = {
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
  /** The brand name, read out in place of the logo. */
  logoAlt: string;
};

export function Header({ logoSrc, logoWidth, logoHeight, logoAlt }: HeaderProps) {
  return (
    // z-20: above every chapter overlay (z-10), so the header always shows.
    <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center px-[max(1.5rem,env(safe-area-inset-left))] pb-4 pt-[max(1rem,env(safe-area-inset-top))]">
      <Image
        src={logoSrc}
        alt={logoAlt}
        width={logoWidth}
        height={logoHeight}
        preload
        className="h-14 w-auto sm:h-20"
      />
    </header>
  );
}
