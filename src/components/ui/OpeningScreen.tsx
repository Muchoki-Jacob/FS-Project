// The opening screen: the logo alone on plain navy while the page's first pictures load; then it fades away onto the page
// beneath. Its movement is in styles/opening-screen.css and in the logo file, so it plays before any script.
import Image from "next/image";

type OpeningScreenProps = {
  logo: { readonly src: string; readonly width: number; readonly height: number };
  logoAlt: string;
  /** The page beneath is ready: fade away. */
  gone: boolean;
  fadeSeconds: number;
};

export function OpeningScreen({ logo, logoAlt, gone, fadeSeconds }: OpeningScreenProps) {
  return (
    // z-40: over everything, the header too, until the page is ready.
    <div className={`opening-screen fixed inset-0 z-40 grid place-items-center bg-night ${gone ? "is-gone" : ""}`} style={{ transitionDuration: `${fadeSeconds}s` }}>
      <Image {...logo} alt={logoAlt} preload unoptimized className="opening-logo h-auto w-[min(62vw,26rem)]" />
    </div>
  );
}
