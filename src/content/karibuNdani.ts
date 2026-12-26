// The Karibu ndani experience after "Walk In": the clip that walks on from the landing's own open gate, how its first
// frame lies on the landing, how its camera moves while the landing is still around it, the stills for reduced motion,
// and every timing. Files live in public/experience/ and are served as delivered.
import type { SkyOutlineName } from "@/types/sunset";

type Media = { readonly src: string; readonly width: number; readonly height: number };

/**
 * The one-take walk (delivered 2026-12-17): from the open gate, through the doorway, across the lawn past the tents,
 * into the lantern-lit hedge arch. Silent, 11.97 s at 30 frames a second. Its first frame IS the landing's open-gate
 * picture (grounds-open), so it takes over with no visible cut.
 */
export const karibuNdaniVideo: Media = { src: "/experience/karibu-ndani-arch.mp4", width: 1920, height: 1080 };

/**
 * The part shown, in seconds. On request (2026-12-19) the walk no longer stops at the arch: it plays on through the
 * clip's own end, into the mouth of the lantern tunnel, and the tunnel dive takes it into the hero (see tunnelDive).
 * `to` is the clip's last frame; `settleFrom` equal to it means no braking.
 */
export const videoPart = { from: 0, to: 11.9, settleFrom: 11.9 } as const;

/**
 * The moment the whole hedge arch is in view (where the walk used to come to rest): the sunset has reached dusk here,
 * and a wide window has slid its frame up to keep the arch's tip in view by `archFramedBy`.
 */
export const archMoment = { reached: 9.7, archFramedBy: 8.7 } as const;

/**
 * Into the tunnel, one zoom that never pauses (on request, 2026-12-22). The clip's own camera brakes from 10 s and stands
 * still from 11.2 s (`clipPace`, measured on its frames: [video seconds, zoom pace]), which was felt as a pause at the
 * tunnel. So from `from` the push adds just what the clip loses: together they keep `pace.from`, the pace of the walk, and
 * speed up smoothly to `pace.to`. At `handOver` the hero starts to dissolve in, and the push goes on under it for `lasts`
 * seconds, past the clip's end, until the hero covers it. `towards` is the tunnel's glowing middle, a share of the
 * clip's frame. A pace is how much the view grows a second (its natural logarithm).
 */
export const tunnelDive = {
  from: 9.75,
  handOver: 10.7,
  lasts: 2.6,
  pace: { from: 0.27, to: 1.15 },
  clipPace: [[9.75, 0.27], [10, 0.25], [10.5, 0.12], [10.75, 0.06], [11.2, 0]],
  towards: [0.56, 0.64],
} as const;

/**
 * Where the clip's first frame lies on the landing, in gate-closed pixels (matched on thousands of points of the
 * wall and ring): gateClosedPixel = scale * videoPixel + offset.
 */
export const videoOnGate = { scale: 1.1026, offset: [373.0, 461.1] } as const;

/**
 * The clip's own camera while the landing is still around it, measured on its wall (a flat plane, so this is exact):
 * at `time` (seconds), a first-frame pixel p is at zoom * (p - centre) + centre + shift (video pixels), centre being
 * the frame's middle. Still until 0.5 s, then walking straight in, faster and faster. Between rows it is interpolated.
 */
export const videoCameraTrack: readonly { readonly time: number; readonly zoom: number; readonly shift: readonly [number, number] }[] = [
  { time: 0.5, zoom: 1, shift: [0, 0] },
  { time: 0.667, zoom: 1.0083, shift: [0.9, 0.2] },
  { time: 0.833, zoom: 1.0247, shift: [2.3, -0.5] },
  { time: 1, zoom: 1.0519, shift: [4.8, -1.6] },
  { time: 1.167, zoom: 1.0914, shift: [8.5, -3.2] },
  { time: 1.333, zoom: 1.1432, shift: [13.5, -5.4] },
  { time: 1.5, zoom: 1.206, shift: [19.7, -8.1] },
  { time: 1.667, zoom: 1.276, shift: [26.8, -11.2] },
  { time: 1.833, zoom: 1.3504, shift: [34.3, -14.6] },
  { time: 2, zoom: 1.429, shift: [42.4, -18.1] },
  { time: 2.167, zoom: 1.5123, shift: [51, -21.9] },
  { time: 2.333, zoom: 1.6005, shift: [60.1, -25.9] },
  { time: 2.5, zoom: 1.6936, shift: [69.7, -30.1] },
];

/**
 * Reduced motion, or the video cannot play: these fade in over the landing one after another, then the card.
 * `focusX`: what a narrow screen keeps in view across each (share of its width): the tents, then the arch tunnel.
 */
export const karibuNdaniStills: readonly (Media & { readonly sky: SkyOutlineName; readonly focusX: number })[] = [
  { src: "/experience/tents.jpg", width: 1920, height: 1076, sky: "tents", focusX: 0.45 },
  { src: "/experience/arch-tunnel.jpg", width: 1600, height: 1510, sky: "archTunnel", focusX: 0.534 },
];

/**
 * What a narrow (portrait) screen follows across the clip once it covers the screen (on request, 2026-12-18: a phone
 * shows the walk full screen, so only part of each frame's width fits): [video seconds, share of the frame's width],
 * read from the clip. The way ahead through the doorway, along the tents as they pass, the turn toward the hedge arch
 * on the right, and the arch tunnel's middle as the walk stops (0.615 across the stopping frame). Between keys it
 * runs on a smooth curve; it starts at the middle, where the hand-over leaves the frame.
 * It arrives at the stop's framing before the clip starts braking (8.7 s) and holds still through the braking, as on a
 * laptop (on request, 2026-12-18): in slow motion each frame of the clip stays up to 0.3 s, so the picture moves in
 * small steps, and a pan gliding on under it made those steps read as shaking. The clip's own camera then brings the
 * arch from right of the middle into it as it stops.
 */
export const videoFocusTrack: readonly (readonly [number, number])[] = [
  [2.3, 0.5],
  [3.5, 0.52],
  [5, 0.6],
  [6.5, 0.74],
  [7.5, 0.72],
  [8.5, 0.615],
];

/**
 * The hedge arch in the clip's stopping frame (9.7 s), shares of the frame: its pointed tip and where its path leaves
 * the frame. The arch is framed by it on every window shape (on request, 2026-12-18): a wide window, which shows the
 * frame's whole width but crops its height, slides to it in the second before `archMoment.archFramedBy`, so the tip
 * stays in view with this margin above it, the path below as far as it allows.
 */
export const stoppingArch = { tip: 0.046, path: 0.95, margin: 0.025 };

/** Every timing, in seconds. */
export const karibuNdaniTimings = {
  /** Once the landing has fully loaded, wait this long before fetching the video, so the landing is never slowed. */
  warmDelay: 1,
  /**
   * "Walk In": the clip's first frame fades in exactly over the landing (the same picture, so only the doors' last
   * few pixels change) while the clip is still standing.
   */
  appear: 0.3,
  /**
   * The view grows from the landing's framing to fill the screen while the clip walks in, until this video time.
   * The landing around it follows the clip's own camera, so no edge shows. Ends inside the track above. The growth
   * keeps pace with the clip's own zoom (gentle as the clip sets off from 0.5 s, fading out as it ends), so the two
   * never surge against each other.
   */
  handOver: { to: 2.3 },
  /**
   * The lift on the clip's open doors (they are painted as dark as in the grounds picture; see paintedOpenDoors in
   * gateScene.ts) holds them at the closed gate's brightness as the walk sets off, then lets go between these video
   * times, as the golden light from the sun's side comes up over the doorway and the doors pass out of view.
   */
  doorLift: { holdUntil: 1.3, goneBy: 2.1 },
  /** Skip: the sunset glides on to dusk over this long, under the hero fading in. */
  skipFade: 0.6,
  /** If the video still cannot play this long after "Walk In", the stills are shown instead. */
  playableWait: 8,
  /** The stills: each fades in over this long, then holds before the next. */
  stillFade: 1.2,
  stillHold: 1.6,
} as const;

/**
 * While the landing is still around the clip, its edges are softened over this share of its size, so the one-pixel
 * difference between the two never shows as a line. Set once (redrawing it every frame would cost smoothness) and
 * removed when the hand-over ends, its edges then at the screen's edges.
 */
export const handOverFeather = 0.015;
