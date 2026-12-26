// "Walk In": the clip takes over from the landing. Its first frame is laid exactly over the landing's open gate; as the
// clip walks in, the frame grows to fill the screen while the landing around it follows the clip's own camera, so the
// two read as one picture until the clip covers the screen. Driven by the clip's own clock, so it never drifts.
import { gsap } from "gsap";
import { gateClosedImage } from "@/content/gateScene";
import { handOverFeather, karibuNdaniTimings, karibuNdaniVideo, videoCameraTrack, videoOnGate } from "@/content/karibuNdani";
import { findGateParts } from "@/lib/gateParts";
import { boxBetween, cameraAt, cameraTransform, coveringFrame, landingMove, moveBetween, type FrameBox } from "@/lib/walkInView";
import type { ExperiencePart } from "@/types/karibuNdani";
import { smoothstep } from "./easing";
import { onEachVideoFrame } from "./videoFrames";

const PERCENT = 100;
const ORIGIN = "0 0";
const noop = (): void => undefined;

const findPart = (root: ParentNode, part: ExperiencePart) => root.querySelector<HTMLElement>(`[data-experience-part="${part}"]`);

// The clip's first frame on screen: where the landing shows the same picture (measured on the stage as it stands).
function startBox(camera: HTMLElement): FrameBox {
  const stage = camera.getBoundingClientRect();
  const gatePixel = stage.width / gateClosedImage.width;
  return {
    left: stage.left + videoOnGate.offset[0] * gatePixel,
    top: stage.top + videoOnGate.offset[1] * gatePixel,
    width: karibuNdaniVideo.width * videoOnGate.scale * gatePixel,
  };
}

/** Which of the frame's edges ever come onto the screen during the hand-over: only those are softened. */
type ShownEdges = { readonly left: boolean; readonly right: boolean; readonly top: boolean; readonly bottom: boolean };

// The frame moves in a straight line between its first box and the screen-covering one, so an edge that starts beyond
// the screen's edge (or on it) and ends on it never shows. Softening it anyway would blend in a strip of the landing
// that is not the same picture there (on request, 2026-12-18: a rippled band showed along the bottom of the lawn).
function shownEdges(start: FrameBox, height: number, screenWidth: number, screenHeight: number): ShownEdges {
  return {
    left: start.left > 0,
    right: start.left + start.width < screenWidth,
    top: start.top > 0,
    bottom: start.top + height < screenHeight,
  };
}

// Softens the frame's edges while the landing is still around it. A mask only reads opacity: the token is "solid".
function featherMask(share: number, edges: ShownEdges): string {
  const soft = `${share * PERCENT}%`;
  const solid = "var(--color-ink)";
  const across = (direction: string, from: boolean, to: boolean) =>
    `linear-gradient(${direction}, ${from ? "transparent" : solid}, ${solid} ${from ? soft : "0%"}, ${solid} calc(100% - ${to ? soft : "0%"}), ${to ? "transparent" : solid})`;
  return `${across("to right", edges.left, edges.right)}, ${across("to bottom", edges.top, edges.bottom)}`;
}

function setMask(frame: HTMLElement, mask: string): void {
  frame.style.maskImage = mask;
  frame.style.setProperty("-webkit-mask-image", mask);
  frame.style.maskComposite = mask ? "intersect" : "";
  frame.style.setProperty("-webkit-mask-composite", mask ? "source-in" : "");
}

/**
 * Lays the clip's frame (inside the Karibu ndani stage) over the landing's `layer` and keeps the two moving as one
 * while `video` plays, until the frame fills the screen. Returns a function that ends it at once, leaving the frame
 * filling the screen (Skip, a failed video, or leaving the page).
 */
export function startVideoHandOver(layer: HTMLElement, video: HTMLVideoElement): () => void {
  const [camera] = findGateParts(layer, "camera");
  const frame = findPart(document, "frame");
  const lifts = [...document.querySelectorAll<HTMLElement>(`[data-experience-part="${"lift" satisfies ExperiencePart}"]`)];
  // CSS pixels per video pixel in the clip's own (unmoved) box, where the lifts are drawn.
  const liftPixel = (lifts[0]?.parentElement?.offsetWidth ?? 0) / karibuNdaniVideo.width;
  if (!camera || !frame) return noop;
  const { width: videoWidth, height: videoHeight } = karibuNdaniVideo;
  const { innerWidth: screenWidth, innerHeight: screenHeight } = window;
  const start = startBox(camera);
  // Where the video element draws the frame unmoved, which is also where it ends: covering the screen, on every
  // screen (on request, 2026-12-18: a phone too, full screen; animations/videoFocus.ts then pans it to what matters).
  // So at the end the frame needs no move.
  const end = coveringFrame(videoWidth, videoHeight, screenWidth, screenHeight);
  const drawn = end;
  const { to } = karibuNdaniTimings.handOver;
  const { holdUntil, goneBy } = karibuNdaniTimings.doorLift;
  // The growth follows the clip's own zoom (as a share of the zoom it reaches by the end), eased at both ends: it
  // sets off as gently as the clip does and fades out into the clip's own pace, so the two never surge together.
  const zoomByEnd = Math.log(cameraAt(videoCameraTrack, to).zoom);
  let done = false;
  let stopFrames = noop;
  // Once let go it is taken out, not just made clear: a blended layer costs the clip's drawing on every frame.
  const hideLift = () => {
    if (lifts.length) gsap.set(lifts, { opacity: 0, display: "none", clearProps: "transform" });
  };

  const finish = () => {
    if (done) return;
    done = true;
    stopFrames();
    gsap.set([frame, layer], { willChange: "auto" });
    gsap.set(frame, { clearProps: "transform,transformOrigin" });
    hideLift();
    setMask(frame, "");
  };
  // Moved with each frame of the clip as it is shown, so the landing never runs ahead of or behind the picture.
  const apply = (time: number) => {
    const camera = cameraAt(videoCameraTrack, time);
    const at = time >= to ? 1 : smoothstep(Math.min(Math.max(Math.log(camera.zoom) / zoomByEnd, 0), 1));
    const now = boxBetween(start, end, at);
    gsap.set(frame, { ...moveBetween(drawn, now), transformOrigin: ORIGIN, force3D: true });
    gsap.set(layer, { ...landingMove(start, now, camera, videoWidth, videoHeight), transformOrigin: ORIGIN, force3D: true });
    // The lift stays on the clip's open doors (they move with its camera) and lets go as the walk sets off.
    if (time >= goneBy) hideLift();
    else {
      const letGo = smoothstep(Math.min(Math.max((time - holdUntil) / (goneBy - holdUntil), 0), 1));
      for (const lift of lifts) {
        lift.style.transform = cameraTransform(camera, liftPixel);
        lift.style.opacity = `${1 - letGo}`;
      }
    }
    if (at >= 1) finish();
  };
  // Both move as ready-drawn layers (drawn once, not again at every size), and the frame's edges are softened once.
  gsap.set([frame, layer], { willChange: "transform" });
  setMask(frame, featherMask(handOverFeather, shownEdges(start, (start.width * videoHeight) / videoWidth, screenWidth, screenHeight)));
  apply(video.currentTime);
  if (!done) stopFrames = onEachVideoFrame(video, apply);
  return finish;
}
