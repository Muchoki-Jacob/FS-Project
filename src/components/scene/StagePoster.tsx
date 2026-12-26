// An event's poster on the stage: lying flat on the floor as a round picture, or standing up in full in the light
// (styles/events-stage.css moves it, from the `data-place` of the event around it).
import Image from "next/image";
import type { EventPoster } from "@/types/content";

type StagePosterProps = {
  poster: EventPoster;
};

export function StagePoster({ poster }: StagePosterProps) {
  return (
    <div className="stage-poster absolute z-1">
      <Image src={poster.src} alt={poster.alt} width={poster.width} height={poster.height} sizes="(orientation: portrait) 86vw, 33vw" className="block size-full max-w-none" />
    </div>
  );
}
