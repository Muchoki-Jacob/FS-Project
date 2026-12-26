// The landing gate as one stage seen by one camera: the garden, the two doors, then the wall with its doorway.
// Moving the whole stage is the camera moving, so everything in it moves together.
import type { GateStageLayout } from "@/lib/gateGeometry";
import type { GatePart } from "@/types/gate";
import { GardenView } from "./GardenView";
import { GateDoor } from "./GateDoor";
import { GateWall } from "./GateWall";
import { PalmSway } from "./PalmSway";

// How far the viewer stands from the doors for their 3D swing, as a share of the stage's width (cqw). Close
// enough that the far edge visibly shrinks as it swings away, far enough that it never looks distorted.
const PERSPECTIVE = "90cqw";

type GateStageProps = {
  closedSrc: string;
  gardenSrc: string;
  closedAlt: string;
  gardenAlt: string;
  layout: GateStageLayout;
};

const CAMERA: GatePart = "camera";

// The doors sit under the wall: as they swing inwards the wall hides whatever passes behind the stone ring. The
// palms' canvases lie on the wall picture, over its own palms.
// The stage starts as its own layer, so the first frames of the push are not spent drawing it. It is only a
// picture, so it never takes a click: the button above it always does.
export function GateStage({ closedSrc, gardenSrc, closedAlt, gardenAlt, layout }: GateStageProps) {
  return (
    <div data-gate-part={CAMERA} className="pointer-events-none absolute inset-0 will-change-transform" style={{ transformOrigin: layout.doorwayCentre }}>
      <GardenView src={gardenSrc} alt={gardenAlt} box={layout.gardenBox} origin={layout.gardenOrigin} patches={layout.swayPatches}
        doorLifts={layout.doorLifts} />
      <div className="absolute inset-0" style={{ perspective: PERSPECTIVE, perspectiveOrigin: layout.doorwayCentre }}>
        <GateDoor src={closedSrc} side="left" layout={layout.leftDoor} />
        <GateDoor src={closedSrc} side="right" layout={layout.rightDoor} />
      </div>
      <GateWall src={closedSrc} alt={closedAlt} holeMask={layout.holeMask} />
      {layout.palmBoxes.map((box, index) => (
        <PalmSway key={index} box={box} />
      ))}
      {/* The picture's top and bottom edges melt into the colours around it, seen only when a narrow phone's
          camera pulls back past them. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3%] bg-linear-to-b from-gate-sky-edge to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[8%] bg-linear-to-t from-gate-lawn-edge to-transparent" />
    </div>
  );
}
