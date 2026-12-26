// The finished walk after "Step In": one video for each screen shape, with the steady camera, the gate, the sunset, the
// nightfall and the push into the tunnel already in the picture, so the page only has to play it (on request, 2026-12-26).
// Made from the delivered clip by karibu-ndani/finishing/, whose numbers these must match.
import type { WalkVideo } from "@/types/karibuNdani";

/**
 * `upTo`: the widest screen it is for (width over height); the first that fits is used, and only that one is fetched.
 * `view`: what its first frame shows, in gate-closed pixels, so it can be laid exactly over the landing.
 * `sun`: where the sun stands in that first frame, in gate-closed pixels: the landing's own sun settles there.
 */
export const walkVideos: readonly WalkVideo[] = [
  { upTo: 0.6, src: "/experience/walk-tall.mp4", width: 720, height: 1560, view: { left: 800, top: -600, width: 1266 }, sun: [1927, -130] },
  { upTo: 0.87, src: "/experience/walk-mid.mp4", width: 960, height: 1280, view: { left: 716, top: -20, width: 1434 }, sun: [1900, 150] },
  { upTo: Infinity, src: "/experience/walk-wide.mp4", width: 1920, height: 1080, view: { left: -49, top: 0, width: 2978 }, sun: [2460, 225] },
];

/** The hero starts to dissolve in at this moment of the video, while the camera is still moving into the tunnel (seconds). */
export const heroComesInAt = 10.7;

/** How much of what a screen crops from the video's height is taken from the top (0.5: evenly), so the arch's tip stays in. */
export const cropFromTop = 0.25;

/**
 * The video starts exactly over the landing's picture, then grows to cover the screen while the camera in it walks in
 * (seconds after it starts playing): one plain move that the browser can run without the page's help.
 */
export const growToScreen = { after: 0.4, lasts: 2.8 } as const;
