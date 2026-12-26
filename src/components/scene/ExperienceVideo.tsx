// The finished walk video as a fading layer: silent, inline, no controls, covering the screen. Everything the visitor
// sees is in the video itself, so nothing is laid over it or redrawn while it plays.
import type { CSSProperties, RefObject } from "react";
import { cropFromTop } from "@/content/walkVideos";
import type { WalkVideo } from "@/types/karibuNdani";
import { ExperienceLayer } from "./ExperienceLayer";

const HALF = 0.5;

type ExperienceVideoProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
  walk: WalkVideo;
  /** Empty until the video is downloaded. */
  src: string | undefined;
  label: string;
  visible: boolean;
  fadeSeconds: number;
};

// Its box is the whole picture, covering the screen, not a screen-sized box cropping it: at first it is moved onto the
// landing (animations/walkHandOver.ts), and the parts beyond the screen are then really there.
function coveringBox({ width, height }: WalkVideo): CSSProperties {
  const across = `max(100vw, 100dvh * ${width / height})`;
  const down = `max(100dvh, 100vw * ${height / width})`;
  return {
    width: across,
    height: down,
    left: `calc((100vw - ${across}) * ${HALF})`,
    top: `calc((100dvh - ${down}) * ${cropFromTop})`,
  };
}

export function ExperienceVideo({ videoRef, walk, src, label, visible, fadeSeconds }: ExperienceVideoProps) {
  return (
    <ExperienceLayer visible={visible} fadeSeconds={fadeSeconds}>
      {/* preload="auto": fetched as soon as it is mounted (after the landing has loaded), ready by "Step In". */}
      <video
        ref={videoRef}
        src={src}
        aria-label={label}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        className="absolute max-w-none will-change-transform"
        style={coveringBox(walk)}
      />
    </ExperienceLayer>
  );
}
