// A choice's pictures on the big screen, one gliding softly over the last, each drifting closer very slowly while it shows.
// The next one is already loaded beneath, so nothing ever blinks. Pressing the screen moves on at once. Reduced motion: they only
// fade, and only when pressed.
import Image from "next/image";
import { screenSlides } from "@/content/comeAliveMotion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSlides } from "@/hooks/useSlides";
import type { ScreenPhoto } from "@/types/comeAlive";

type ScreenSlidesProps = {
  photos: readonly ScreenPhoto[];
  /** What the pictures show, and the words for moving on, read out. */
  name: string;
  nextLabel: string;
  /** Whether they may move now: the section is in view. */
  active: boolean;
};

export function ScreenSlides({ photos, name, nextLabel, active }: ScreenSlidesProps) {
  const calm = useReducedMotion();
  const { now, before, next } = useSlides(photos.length, screenSlides.hold, active && !calm);
  const coming = (now + 1) % photos.length;
  const layerOf = (index: number) => (index === now ? "z-2 animate-slide-in" : index === before ? "z-1" : "z-0 opacity-0");
  return (
    <div className="absolute inset-0 animate-screen-change overflow-hidden bg-night">
      {photos.map((photo, index) =>
        index === now || index === before || index === coming ? (
          <div key={photo.src} className={`absolute inset-0 ${layerOf(index)}`}>
            <Image
              src={photo.src}
              alt={index === now ? `${name}: ${photo.alt}` : ""}
              fill
              sizes="(orientation: portrait) 80vw, 48vw"
              className={`object-cover ${index === now || index === before ? "animate-slide-drift" : ""}`}
            />
          </div>
        ) : null,
      )}
      {photos.length > 1 && (
        <button type="button" aria-label={`${nextLabel}: ${name}`} onClick={next} className="absolute inset-0 z-3 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cream" />
      )}
    </div>
  );
}
