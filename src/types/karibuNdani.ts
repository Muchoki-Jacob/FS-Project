// Shared types for the Karibu ndani experience after "Walk In".

/**
 * hidden: before "Walk In" (the landing alone). walking: "Walk In" was pressed and the clip is not playing yet (it
 * waits on the landing until it can play through). playing: the clip, taking over from the landing. stills: the
 * stills fade one into the next (reduced motion, or the video failed). end: the walk is over (the clip reached the
 * tunnel, the last still has shown, or Skip): the hero takes over.
 */
export type KaribuNdaniPhase = "hidden" | "walking" | "playing" | "stills" | "end";

/**
 * The parts of the experience that its animations find (their data-experience-part): the whole stage (the evening
 * grade is laid on it, and the push into the tunnel), the fading layers, the clip's frame, the canvas its
 * steadied frames are drawn on and the lift on its open doors.
 */
export type ExperiencePart = "stage" | "layer" | "frame" | "steady" | "lift";
