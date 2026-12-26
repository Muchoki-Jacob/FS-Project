// The Karibu ndani video as a fading layer: silent, inline, no controls, covering the screen.
import type { RefObject } from "react";
import type { ExperiencePart } from "@/types/karibuNdani";
import type { SkyOutlineName } from "@/types/sunset";
import { doorway, gardenAlignment, paintedOpenDoors } from "@/content/gateScene";
import { karibuNdaniVideo, videoOnGate } from "@/content/karibuNdani";
import { gardenToVideo } from "@/lib/walkInView";
import { shapeInPicture } from "@/lib/polygonClip";
import { DoorLift } from "./DoorLift";
import { ExperienceLayer } from "./ExperienceLayer";

type ExperienceVideoProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
  /** Empty until the clip is downloaded. */
  src: string | undefined;
  label: string;
  visible: boolean;
  fadeSeconds: number;
};

// The frame's own box: on "Walk In" it is moved onto the landing's picture, then grows to its place (videoHandOver);
// on a narrow screen it then pans to what matters (videoFocus).
const FRAME: ExperiencePart = "frame";
// Laid over the clip through its turn: its frames, each drawn steadied (videoSteady).
const STEADY: ExperiencePart = "steady";
// Its open sky is measured frame by frame, so the sun sets behind what the clip shows.
const SKY: SkyOutlineName = "clip";

// The video's box is its whole frame, covering the screen and centred (not a screen-sized box cropping it): the parts
// beyond the screen are really there, so the steadying and a phone's pan move them into view, never an empty edge.
const { width, height } = karibuNdaniVideo;
const COVERING = { width: `max(100vw, calc(100dvh * ${width} / ${height}))`, aspectRatio: `${width} / ${height}` };
const COVERING_CLASS = "absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2";
// The clip's first frame is the grounds picture, so its open doors are the painted ones, lifted alike (the hand-over
// moves the lift with the clip's camera and lets it go as the walk sets off).
const LIFT: ExperiencePart = "lift";
const DOOR_LIFTS = paintedOpenDoors.map((door) =>
  shapeInPicture(gardenToVideo(door, doorway, gardenAlignment, videoOnGate), width, height),
);

export function ExperienceVideo({ videoRef, src, label, visible, fadeSeconds }: ExperienceVideoProps) {
  return (
    <ExperienceLayer visible={visible} fadeSeconds={fadeSeconds}>
      {/* preload="auto": fetched as soon as it is mounted (after the landing has loaded), ready by "Walk In". */}
      <div data-experience-part={FRAME} className="absolute inset-0">
        <div className={COVERING_CLASS} style={COVERING}>
          <video ref={videoRef} src={src} data-sky-outline={SKY} aria-label={label} muted playsInline preload="auto" disablePictureInPicture
            className="absolute inset-0 size-full" />
          <canvas data-experience-part={STEADY} aria-hidden="true" className="invisible absolute inset-0 size-full" />
          <DoorLift doors={DOOR_LIFTS} part={LIFT} hidden />
        </div>
      </div>
    </ExperienceLayer>
  );
}
