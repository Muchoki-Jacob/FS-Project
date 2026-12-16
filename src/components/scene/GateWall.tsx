// The gate's wall, stone ring and sky: the closed-gate picture with the doorway cut out, so the garden shows through.
import Image from "next/image";

type GateWallProps = {
  src: string;
  alt: string;
  /** A CSS mask that makes the doorway see-through. */
  holeMask: string;
};

export function GateWall({ src, alt, holeMask }: GateWallProps) {
  return (
    <div className="absolute inset-0" style={{ maskImage: holeMask, WebkitMaskImage: holeMask }}>
      {/* Unoptimised, so the wall and the doors draw exactly the same pixels and meet without a seam. */}
      <Image src={src} alt={alt} fill sizes="100vw" preload unoptimized className="object-fill" />
    </div>
  );
}
