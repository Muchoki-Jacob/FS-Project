// A still of the Karibu ndani experience (shown with reduced motion, or when the video cannot play) as a fading layer.
import Image from "next/image";
import type { SkyOutlineName } from "@/types/sunset";
import { ExperienceLayer, FRAME_FIT_CLASS } from "./ExperienceLayer";

const PERCENT = 100;

type ExperiencePictureProps = {
  src: string;
  alt: string;
  /** Which measured sky outline is this picture's (the sun is drawn only in its sky). */
  sky: SkyOutlineName;
  /** What a narrow screen keeps in view across the picture (share of its width), as it crops the sides. */
  focusX: number;
  visible: boolean;
  fadeSeconds: number;
};

export function ExperiencePicture({ src, alt, sky, focusX, visible, fadeSeconds }: ExperiencePictureProps) {
  // Served as delivered. Loaded eagerly, but the experience only mounts once the landing has loaded, so they never
  // compete with it.
  return (
    <ExperienceLayer visible={visible} fadeSeconds={fadeSeconds}>
      <Image
        src={src}
        alt={alt}
        data-sky-outline={sky}
        fill
        sizes="100vw"
        unoptimized
        loading="eager"
        className={FRAME_FIT_CLASS}
        style={{ objectPosition: `${focusX * PERCENT}% 50%` }}
      />
    </ExperienceLayer>
  );
}
