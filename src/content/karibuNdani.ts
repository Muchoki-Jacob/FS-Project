// The walk after "Step In": the stills shown instead of its video with reduced motion, and every timing. The videos
// themselves are in walkVideos.ts. Files live in public/experience/.
import type { SkyOutlineName } from "@/types/sunset";

type Media = { readonly src: string; readonly width: number; readonly height: number };

/**
 * Reduced motion, or the video cannot play: these fade in over the landing one after another, then the card.
 * `focusX`: what a narrow screen keeps in view across each (share of its width): the tents, then the arch tunnel.
 */
export const karibuNdaniStills: readonly (Media & { readonly sky: SkyOutlineName; readonly focusX: number })[] = [
  { src: "/experience/tents.jpg", width: 1920, height: 1076, sky: "tents", focusX: 0.45 },
  { src: "/experience/arch-tunnel.jpg", width: 1600, height: 1510, sky: "archTunnel", focusX: 0.534 },
];

/** Every timing, in seconds. */
export const karibuNdaniTimings = {
  /** Once the landing has fully loaded, wait this long before fetching the video, so the landing is never slowed. */
  warmDelay: 1,
  /** "Step In": the video's first frame, the same picture, fades in exactly over the landing while it is still. */
  appear: 0.3,
  /** Skip: the sunset glides on to dusk over this long, under the hero fading in. */
  skipFade: 0.6,
  /** If the video still cannot play this long after "Walk In", the stills are shown instead. */
  playableWait: 8,
  /** The stills: each fades in over this long, then holds before the next. */
  stillFade: 1.2,
  stillHold: 1.6,
} as const;
