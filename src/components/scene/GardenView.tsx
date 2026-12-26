// The garden behind the gate: the open-gate picture lined up behind the doorway, with foliage that sways.
import Image from "next/image";
import type { SwayPatch } from "@/lib/gateGeometry";
import type { ShapeInPicture } from "@/lib/polygonClip";
import type { PercentBox } from "@/lib/percentBox";
import type { GatePart } from "@/types/gate";
import { DoorLift } from "./DoorLift";

type GardenViewProps = {
  src: string;
  alt: string;
  box: PercentBox;
  /** Where the garden grows from as the camera moves in (CSS transform-origin), so it stays behind the doorway. */
  origin: string;
  patches: readonly SwayPatch[];
  /** The open doors painted in the picture, lifted to the closed doors' brightness. */
  doorLifts: readonly ShapeInPicture[];
};

// Each patch is a copy of its own bit of the picture under a soft oval mask. Moving the copy a few pixels reads
// as wind in the leaves; the mask fades it into the still picture, so no edge shows.
const SWAY: GatePart = "sway";
const GARDEN: GatePart = "garden";
const PATCH_MASK = "radial-gradient(closest-side, var(--color-ink) 40%, transparent 100%)";

export function GardenView({ src, alt, box, origin, patches, doorLifts }: GardenViewProps) {
  return (
    // The camera move makes it its own layer only while moving (see gateTimeline), so at rest it is drawn sharp.
    <div data-gate-part={GARDEN} className="absolute" style={{ ...box, transformOrigin: origin }}>
      <Image src={src} alt={alt} fill sizes="100vw" preload unoptimized className="object-fill" />
      {patches.map((patch, index) => (
        <div
          key={index}
          data-gate-part={SWAY}
          aria-hidden="true"
          className="absolute origin-bottom"
          style={{
            ...patch.box,
            backgroundImage: `url(${src})`,
            backgroundSize: patch.backgroundSize,
            backgroundPosition: patch.backgroundPosition,
            maskImage: PATCH_MASK,
            WebkitMaskImage: PATCH_MASK,
          }}
        />
      ))}
      <DoorLift doors={doorLifts} />
    </div>
  );
}
