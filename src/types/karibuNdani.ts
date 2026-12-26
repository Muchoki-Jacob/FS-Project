// Shared types for the Karibu ndani experience after "Walk In".

/**
 * hidden: before "Walk In" (the landing alone). walking: "Walk In" was pressed and the clip is not playing yet (it
 * waits on the landing until it can play through). playing: the clip, taking over from the landing. stills: the
 * stills fade one into the next (reduced motion, or the video failed). end: the walk is over (the clip reached the
 * tunnel, the last still has shown, or Skip): the hero takes over.
 */
export type KaribuNdaniPhase = "hidden" | "walking" | "playing" | "stills" | "end";

/** The parts of the experience that its light and sky find (their data-experience-part): the whole stage, a fading layer. */
export type ExperiencePart = "stage" | "layer";

/** One finished walk video (content/walkVideos.ts). */
export type WalkVideo = {
  readonly upTo: number;
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly view: { readonly left: number; readonly top: number; readonly width: number };
  readonly sun: readonly [number, number];
};
