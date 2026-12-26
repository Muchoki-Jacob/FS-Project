// What the big screen shows for a choice: its picture, or a sunset card with a short note until its video arrives.
import Image from "next/image";

type ScreenPictureProps = {
  picture?: { readonly src: string };
  alt: string;
  /** Shown when there is no picture yet. */
  note: string;
};

export function ScreenPicture({ picture, alt, note }: ScreenPictureProps) {
  if (picture) {
    return <Image src={picture.src} alt={alt} fill sizes="(orientation: portrait) 71vw, 44vw" className="animate-screen-change object-cover" />;
  }
  return (
    <div className="grid size-full animate-screen-change place-items-center bg-night bg-(image:--screen-card)">
      <p className="text-center font-display text-[9cqw] tracking-wide text-cream">{note}</p>
    </div>
  );
}
