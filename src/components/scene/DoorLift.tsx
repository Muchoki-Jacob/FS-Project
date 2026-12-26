// Lifts the open doors painted in a picture (the grounds picture, the clip) back to the closed gate's brightness:
// light laid over the picture inside each door's outline, so the picture itself stays as delivered.
import type { ShapeInPicture } from "@/lib/polygonClip";
import type { ExperiencePart } from "@/types/karibuNdani";

type DoorLiftProps = {
  /** Each door's outline in the picture's own box. */
  doors: readonly ShapeInPicture[];
  /** Set where something moves or fades the lift (the clip's, by animations/videoHandOver.ts). */
  part?: ExperiencePart;
  /** Hidden until something shows it. */
  hidden?: boolean;
};

// A colour-dodge of the lift grey multiplies what is beneath by one even factor, so the wood keeps its own hue. Each
// door is blended on its own and only as large as the door: a blend is redrawn over its whole box on every frame of
// the clip (one lift over the whole frame cost the walk's first seconds smoothness, measured 2026-12-18), and shapes
// blended inside a moved or faded group only blend with that group (the doors showed as flat grey).
export function DoorLift({ doors, part, hidden = false }: DoorLiftProps) {
  return doors.map(({ box, clip, pictureMiddle }) => (
    <div
      key={clip}
      data-experience-part={part}
      aria-hidden="true"
      className={`absolute bg-door-lift mix-blend-color-dodge ${hidden ? "opacity-0" : ""}`}
      style={{ ...box, clipPath: clip, transformOrigin: pictureMiddle }}
    />
  ));
}
