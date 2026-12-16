// One door half, cut from the closed-gate picture along its round edge and the centre seam. It swings on its outer edge.
import Image from "next/image";
import type { DoorLayout } from "@/lib/doorLayout";
import type { DoorSide, GatePart } from "@/types/gate";

type GateDoorProps = {
  src: string;
  side: DoorSide;
  layout: DoorLayout;
};

// The edge strip stands at right angles to the face, along the seam, so it is edge-on (unseen) while the door is
// shut and widens into view as the door turns: the door's thickness, lit by the sunset.
const EDGE_TURN = { left: "rotateY(-90deg)", right: "rotateY(90deg)" } as const;
const EDGE_PLACE = {
  left: { left: "100%", transformOrigin: "left center" },
  right: { right: "100%", transformOrigin: "right center" },
} as const;

// The turning box is its own small 3D space: the face (its own small box holding the whole picture, offset so its
// pixels land exactly where the wall's do) and the edge turn together. The face turns its back once past 90
// degrees, so it can never show from behind.
export function GateDoor({ src, side, layout }: GateDoorProps) {
  const door: GatePart = `${side}-door`;
  const leaf: GatePart = `${side}-leaf`;
  const shade: GatePart = `${side}-shade`;
  return (
    <div
      data-gate-part={door}
      aria-hidden="true"
      className="absolute transform-3d"
      style={{ ...layout.box, transformOrigin: layout.hinge }}
    >
      <div data-gate-part={leaf} className="absolute inset-0 overflow-hidden backface-hidden" style={{ clipPath: layout.clip }}>
        <div className="absolute" style={layout.image}>
          <Image src={src} alt="" fill sizes="100vw" preload unoptimized className="object-fill" />
        </div>
        {/* Softens the bright light painted along the seam: the wood's colour, strongest at the seam edge. */}
        <div
          className={`absolute inset-y-0 from-door-wood to-transparent ${side === "left" ? "right-0 bg-linear-to-l" : "left-0 bg-linear-to-r"}`}
          style={layout.seamGlow}
        />
        {/* Darkens the door as it turns away from the light. */}
        <div data-gate-part={shade} className="absolute inset-0 bg-ink opacity-0" />
      </div>
      <div
        data-gate-part={leaf}
        className={`absolute inset-y-0 from-door-edge-lit to-door-edge ${side === "left" ? "bg-linear-to-r" : "bg-linear-to-l"}`}
        style={{ width: layout.edgeWidth, transform: EDGE_TURN[side], ...EDGE_PLACE[side] }}
      />
    </div>
  );
}
