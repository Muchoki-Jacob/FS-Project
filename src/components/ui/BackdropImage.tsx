// A plain picture filling its parent: the stand-in while the 3D scene loads, and the scene itself without WebGL.
import Image from "next/image";

type BackdropImageProps = {
  src: string;
  alt: string;
  visible: boolean;
  fadeSeconds: number;
  /** Crop to fill the parent (a full-screen picture) instead of stretching to it (an ImageFrame). */
  cover?: boolean;
};

export function BackdropImage({ src, alt, visible, fadeSeconds, cover = false }: BackdropImageProps) {
  return (
    // Unoptimised, so these are exactly the pixels the 3D scene draws and the hand-over cannot be seen.
    <Image
      src={src}
      alt={alt}
      fill
      priority
      unoptimized
      className={`${cover ? "object-cover" : "object-fill"} transition-opacity ${visible ? "opacity-100" : "opacity-0"}`}
      style={{ transitionDuration: `${fadeSeconds}s` }}
    />
  );
}
