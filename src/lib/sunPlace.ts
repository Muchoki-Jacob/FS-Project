// Where the sun is on screen: on its own path (content/sunset.ts) while the landing shows, carried with the clip's
// turn (content/clipPan.ts) as the walk sets off, then held in the clip's own frame once that fills the screen, so it
// stays put in the scene as the camera turns, walks and is steadied. Pure: positions in, a position out.
import { clipPan, clipPanFps } from "@/content/clipPan";
import { narrowSunCatchUp } from "@/content/sunset";
import type { ScreenRect } from "./skyOutline";

const PERCENT = 100;
const smoothstep = (share: number) => share * share * (3 - 2 * share);

/** The clip as drawn now: its frame's box on screen, its pixel width, and the time of the frame shown. */
export type ClipView = { rect: ScreenRect; videoWidth: number; videoHeight: number; time: number };

/** Where the sun was taken into the clip's frame: its point there (video pixels) and its path's place then (percent). */
export type SunAnchor = { video: readonly [number, number]; path: readonly [number, number] };

/** How far distant things in the clip have moved sideways by `time` (video pixels), between frames interpolated. */
export function panAt(time: number): number {
  const at = Math.min(Math.max(time * clipPanFps, 0), clipPan.length - 1);
  const index = Math.floor(at);
  const next = clipPan[Math.min(index + 1, clipPan.length - 1)] ?? 0;
  const here = clipPan[index] ?? 0;
  return here + (next - here) * (at - index);
}

/**
 * The sun's centre on screen. `path` is its place on its own path now (percent of the screen); `clip`, the clip when
 * it shows; `holdFrom`, the video time from which the sun is held in the clip's frame; `anchor`, where it was taken
 * into it (null until then). Returns the point and the anchor to pass back next time.
 */
export function sunPoint(
  path: readonly [number, number],
  screen: { width: number; height: number },
  clip: ClipView | null,
  holdFrom: number,
  anchor: SunAnchor | null,
): { point: [number, number]; anchor: SunAnchor | null } {
  const onScreen: [number, number] = [(path[0] / PERCENT) * screen.width, (path[1] / PERCENT) * screen.height];
  if (!clip) return { point: onScreen, anchor: null };
  const pixel = clip.rect.width / clip.videoWidth;
  // Before it is held: on the screen, carried sideways with the turn at the frame's present size.
  if (clip.time < holdFrom) return { point: [onScreen[0] + panAt(clip.time) * pixel, onScreen[1]], anchor: null };
  const held = anchor ?? {
    video: [(onScreen[0] + panAt(holdFrom) * pixel - clip.rect.left) / pixel, (onScreen[1] - clip.rect.top) / pixel],
    path,
  };
  // A narrow screen shows only the frame's middle, so its sun was taken in left of where a wide one has it: it makes up
  // most of that little by little, so it stays in view and sinks at the tents there too (no difference on a wide screen).
  const behind = (held.path[0] / PERCENT) * clip.videoWidth + panAt(holdFrom) - held.video[0];
  const madeUp = narrowSunCatchUp.share * smoothstep(Math.min((clip.time - holdFrom) / (narrowSunCatchUp.until - holdFrom), 1));
  // Held: the frame's point, moved by the turn since then and by the sun's own path since then (in the frame).
  const x = held.video[0] + behind * madeUp + panAt(clip.time) - panAt(holdFrom) + ((path[0] - held.path[0]) / PERCENT) * clip.videoWidth;
  const y = held.video[1] + ((path[1] - held.path[1]) / PERCENT) * clip.videoHeight;
  return { point: [clip.rect.left + x * pixel, clip.rect.top + y * pixel], anchor: held };
}
