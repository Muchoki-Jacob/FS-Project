// A plain picture stretched over its parent (a box of the picture's shape, e.g. CoverFrame) that fades in and out.
import Image from "next/image";

type BackdropImageProps = {
  src: string;
  alt: string;
  visible: boolean;
  fadeSeconds: number;
  /** Fill the parent by covering it (cropping) rather than stretching. */
  cover?: boolean;
};

export function BackdropImage({ src, alt, visible, fadeSeconds, cover = false }: BackdropImageProps) {
  return (
    // Unoptimised, so these are exactly the pixels the animated scene draws.
    <Image
      src={src}
      alt={alt}
      fill
      sizes="100vw"
      preload
      unoptimized
      className={`${cover ? "object-cover" : "object-fill"} transition-opacity ${visible ? "opacity-100" : "opacity-0"}`}
      style={{ transitionDuration: `${fadeSeconds}s` }}
    />
  );
}
