"use client";
// Gate chapter (the landing): a round garden gate at golden hour. "Karibu ndani" pushes the camera in as the doors
// swing open onto the garden, where the brand appears; "Walk In" starts the walk-in, which takes over the screen.
import { copy } from "@/content/copy";
import {
  doorMargin, doorThickness, doorway, gardenAlignment, gardenOpenImage, gateClosedImage, gateFocus, gateHeadlineAnchor, gateKeepBottomY, gatePlaqueAnchor,
  holeMargin, palmGroups, seamGlow, seamOverlap, stoneRing, swayRegions,
} from "@/content/gateScene";
import {
  BRAND_FADE_SECONDS, GATE_APPEAR_SECONDS, REDUCED_MOTION_FADE_SECONDS, TEXT_FADE_SECONDS, WALK_IN_BUTTON_DELAY_SECONDS,
} from "@/animations/gateTimeline";
import { useDeviceProfile } from "@/hooks/useDeviceProfile";
import { useGardenSway } from "@/hooks/useGardenSway";
import { useGateSequence } from "@/hooks/useGateSequence";
import { useImagesReady } from "@/hooks/useImagesReady";
import { usePageVisible } from "@/hooks/usePageVisible";
import { usePalmSway } from "@/hooks/usePalmSway";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { doorwayShareOf, shareBoxOf } from "@/lib/gateCamera";
import { layoutGateStage, toGardenPixel, type GateMeasurements } from "@/lib/gateGeometry";
import type { ImageAnchor as Anchor } from "@/types/gate";
import { GateStage } from "@/components/scene/GateStage";
import { BackdropImage } from "@/components/ui/BackdropImage";
import { BrandReveal } from "@/components/ui/BrandReveal";
import { CoverFrame } from "@/components/ui/CoverFrame";
import { ImageAnchor } from "@/components/ui/ImageAnchor";
import { PlaqueButton } from "@/components/ui/PlaqueButton";
import { QuietButton } from "@/components/ui/QuietButton";
import { SceneHeadline } from "@/components/ui/SceneHeadline";

const PERCENT = 100;
const MEASUREMENTS: GateMeasurements = {
  closed: gateClosedImage,
  garden: gardenOpenImage,
  doorway,
  alignment: gardenAlignment,
  doorThickness,
  holeMargin,
  doorMargin,
  seamOverlap,
  seamGlow,
  swayRegions,
  palmGroups,
};
const LAYOUT = layoutGateStage(MEASUREMENTS);
const DOORWAY = doorwayShareOf(doorway, gateClosedImage);
const RING = shareBoxOf(stoneRing, gateClosedImage);
// The garden comes first: nothing is shown until both pictures are ready to draw.
const PRELOAD = [gardenOpenImage.src, gateClosedImage.src];
const [GARDEN_FOCUS_X] = toGardenPixel(gateFocus, doorway, gardenAlignment);
const [, GARDEN_KEEP_BOTTOM_Y] = toGardenPixel([gateFocus[0], gateKeepBottomY], doorway, gardenAlignment);

/** An image measurement as a share (%) of the gate picture's width, for sizes that scale with it. */
const ofWidth = (pixels = 0) => (pixels / gateClosedImage.width) * PERCENT;
const placeOf = ({ centre: [x, y] }: Anchor) => [(x / gateClosedImage.width) * PERCENT, (y / gateClosedImage.height) * PERCENT];

export function GateChapter() {
  const reducedMotion = useReducedMotion();
  const { lowPower } = useDeviceProfile();
  const ready = useImagesReady(PRELOAD);
  const { phase, moving, layerRef, comeIn, walkIn, skip } = useGateSequence({ doorway: DOORWAY, ring: RING, calm: reducedMotion, stillWalkIn: reducedMotion });
  // The garden sways once the camera has stopped in front of the gate (while it moves, swaying costs smoothness).
  // Neither the garden nor the palms sway with reduced motion, nor on weak phones.
  const windy = !reducedMotion && !lowPower;
  useGardenSway(layerRef, swayRegions, phase === "inside" && windy);
  // The palms sway from the first moment until the walk-in covers the gate.
  const pageVisible = usePageVisible();
  usePalmSway(layerRef, gateClosedImage.src, palmGroups, ready && windy && pageVisible && phase !== "walking");

  const [headlineX, headlineY] = placeOf(gateHeadlineAnchor);
  const [plaqueX, plaqueY] = placeOf(gatePlaqueAnchor);
  const closed = phase === "closed";
  const inside = phase === "inside";
  const walking = phase === "walking";
  const fadeSeconds = reducedMotion ? REDUCED_MOTION_FADE_SECONDS : BRAND_FADE_SECONDS;
  const plaqueSize = {
    widthPercent: ofWidth(gatePlaqueAnchor.width),
    heightPercent: ofWidth(gatePlaqueAnchor.height),
    fontSizePercent: ofWidth(gatePlaqueAnchor.fontSize),
  };

  return (
    <>
      {/* The layer is the landing's whole view: once walking, the walk-in moves it as its camera (with reduced motion
          it fades away instead). */}
      <div ref={layerRef} data-gate-part="layer" className={`fixed inset-0 z-10 ${walking ? "pointer-events-none will-change-transform" : ""}`} aria-hidden={walking}>
        <div data-gate-part="surround" aria-hidden="true" className="absolute inset-0 bg-(image:--gate-surround)" />
        <div
          className={`absolute inset-0 transition-opacity ${ready ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDuration: `${GATE_APPEAR_SECONDS}s` }}
          inert={!ready}
        >
          <CoverFrame
            aspectWidth={gateClosedImage.width}
            aspectHeight={gateClosedImage.height}
            focusX={gateFocus[0] / gateClosedImage.width}
            keepBottom={gateKeepBottomY / gateClosedImage.height}
          >
            <GateStage
              closedSrc={gateClosedImage.src}
              gardenSrc={gardenOpenImage.src}
              closedAlt={copy.gate.imageAlt}
              gardenAlt={copy.gate.gardenAlt}
              layout={LAYOUT}
            />
            <ImageAnchor xPercent={headlineX} yPercent={headlineY}>
              <SceneHeadline text={copy.gate.headline} visible={closed} sizePercentOfWidth={ofWidth(gateHeadlineAnchor.fontSize)} fadeSeconds={TEXT_FADE_SECONDS} />
            </ImageAnchor>
            <ImageAnchor xPercent={plaqueX} yPercent={plaqueY} raised>
              <PlaqueButton label={copy.gate.actionLabel} onClick={comeIn} visible={closed} fadeSeconds={TEXT_FADE_SECONDS} {...plaqueSize} />
            </ImageAnchor>
          </CoverFrame>
          {/* Reduced motion: no push and no swing, just a short fade to the garden picture. */}
          {reducedMotion && (
            <div className="pointer-events-none absolute inset-0">
              <CoverFrame
                aspectWidth={gardenOpenImage.width}
                aspectHeight={gardenOpenImage.height}
                focusX={GARDEN_FOCUS_X / gardenOpenImage.width}
                keepBottom={GARDEN_KEEP_BOTTOM_Y / gardenOpenImage.height}
              >
                <div data-gate-part="garden-still" className="absolute inset-0">
                  <BackdropImage src={gardenOpenImage.src} alt={copy.gate.gardenAlt} visible={!closed} fadeSeconds={REDUCED_MOTION_FADE_SECONDS} />
                </div>
              </CoverFrame>
            </div>
          )}
        </div>
      </div>
      <BrandReveal title={copy.gate.brandTitle} tagline={copy.gate.brandTagline} visible={inside} fadeSeconds={fadeSeconds}>
        <PlaqueButton
          label={copy.gate.walkInLabel}
          onClick={walkIn}
          visible={inside}
          fadeSeconds={fadeSeconds}
          fadeInDelaySeconds={reducedMotion ? 0 : WALK_IN_BUTTON_DELAY_SECONDS}
          {...plaqueSize}
        />
      </BrandReveal>
      {moving && (
        <div className="fixed bottom-[max(2rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))] z-20">
          <QuietButton label={copy.gate.skipLabel} onClick={skip} />
        </div>
      )}
    </>
  );
}
