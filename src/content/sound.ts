// The sound that plays through the whole site: its file, how loud, and how gently it comes and goes.

export const siteSound = {
  /** The user's track (given 2026-12-26, in place of the one of 2026-12-22; for the local site for now; its rights to be settled before going live). It repeats. */
  src: "/audio/evening-track.mp3",
  /** Where its music ends (seconds): the file has 6 s of silence after it, so it starts again from here. */
  endsAt: 210.8,
  /** From 0 to 1: under everything else, never in front. */
  volume: 0.28,
  fadeSeconds: 1.2,
} as const;
