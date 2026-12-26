// Types for "Watch it come alive", the section after the hero.

/** Something the visitor can put on the big screen: a place Film Sunset has been, or a part of the night. */
export type Choice = { readonly id: string; readonly name: string };

/** A picture for the big screen, and what it shows, for those who cannot see it. */
export type ScreenPhoto = { readonly src: string; readonly alt: string };

/** A video for the big screen. `cover` is its still, shown while it loads and once it has ended. `part` is where the picture itself lies in its frame (px), as wide in shape as the screen. */
export type ScreenClip = {
  readonly src: string;
  readonly cover: string;
  readonly width: number;
  readonly part: { readonly x: number; readonly y: number; readonly width: number; readonly height: number };
};

/** The words on the big screen's video. */
export type ScreenVideoWords = {
  readonly loading: string;
  readonly failed: string;
  readonly play: string;
  readonly pause: string;
  readonly again: string;
  readonly soundOn: string;
  readonly soundOff: string;
};
