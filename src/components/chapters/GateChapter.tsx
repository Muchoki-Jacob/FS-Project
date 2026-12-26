"use client";
// Gate chapter (the landing): a round garden gate at golden hour. "Karibu ndani" pushes the camera in as the doors
// swing open onto the garden, where the brand appears; "Step In" starts the Karibu ndani video (KaribuNdaniChapter).
import { useRef } from "react";
import { brandLogoSunrise } from "@/content/brand";
import { copy } from "@/content/copy";
import {
  doorMargin, doorThickness, doorway, gardenAlignment, gardenOpenImage, gateClosedImage, paintedOpenDoors, gateFocus, gateHeadlineAnchor, gateKeepBottomY, gateButtonTop,
  holeMargin, palmGroups, seamGlow, seamOverlap, stoneRing, swayRegions,
} from "@/content/gateScene";
import {
  BRAND_FADE_SECONDS, GATE_APPEAR_SECONDS, GATE_LONGEST_WAIT_SECONDS, OPENING_SHORTEST_SECONDS, REDUCED_MOTION_FADE_SECONDS, TEXT_FADE_SECONDS, WALK_IN_BUTTON_DELAY_SECONDS,
} from "@/animations/gateTimeline";
import { useDeviceProfile } from "@/hooks/useDeviceProfile";
import { useDoorwaySeat } from "@/hooks/useDoorwaySeat";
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
import { DoorwaySeat } from "@/components/ui/DoorwaySeat";
import { GateButton } from "@/components/ui/GateButton";
import { ImageAnchor } from "@/components/ui/ImageAnchor";
import { OpeningScreen } from "@/components/ui/OpeningScreen";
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
  paintedDoors: paintedOpenDoors,
};
const LAYOUT = layoutGateStage(MEASUREMENTS);
const DOORWAY = doorwayShareOf(doorway, gateClosedImage);
const RING = shareBoxOf(stoneRing, gateClosedImage);
// The opening screen covers the gate until both pictures are ready to draw.
const PRELOAD = [gardenOpenImage.src, gateClosedImage.src];
const [GARDEN_FOCUS_X] = toGardenPixel(gateFocus, doorway, gardenAlignment);
const [, GARDEN_KEEP_BOTTOM_Y] = toGardenPixel([gateFocus[0], gateKeepBottomY], doorway, gardenAlignment);

/** An image measurement as a share (%) of the gate picture's width, for sizes that scale with it. */
const ofWidth = (pixels = 0) => (pixels / gateClosedImage.width) * PERCENT;
const placeOf = ({ centre: [x, y] }: Pick<Anchor, "centre">) => [(x / gateClosedImage.width) * PERCENT, (y / gateClosedImage.height) * PERCENT];

export function GateChapter() {
  const reducedMotion = useReducedMotion();
  const { lowPower } = useDeviceProfile();
  const ready = useImagesReady(PRELOAD, GATE_LONGEST_WAIT_SECONDS, OPENING_SHORTEST_SECONDS);
  const brandTextRef = useRef<HTMLDivElement>(null);
  const { phase, layerRef, comeIn, walkIn } = useGateSequence({ doorway: DOORWAY, ring: RING, calm: reducedMotion, brandTextRef });
  // The garden sways once the camera has stopped in front of the gate (while it moves, swaying costs smoothness).
  // Neither the garden nor the palms sway with reduced motion, nor on weak phones.
  const windy = !reducedMotion && !lowPower;
  useGardenSway(layerRef, swayRegions, phase === "inside" && windy);
  // The palms sway from the first moment until the visitor walks in.
  const pageVisible = usePageVisible();
  usePalmSway(layerRef, gateClosedImage.src, palmGroups, ready && windy && pageVisible && phase !== "walking");

  const [headlineX, headlineY] = placeOf(gateHeadlineAnchor);
  const [buttonX, buttonY] = placeOf({ centre: gateButtonTop });
  const closed = phase === "closed";
  const inside = phase === "inside";
  const seat = useDoorwaySeat(layerRef, inside);
  const fadeSeconds = reducedMotion ? REDUCED_MOTION_FADE_SECONDS : BRAND_FADE_SECONDS;

  return (
    <>
      <OpeningScreen logo={brandLogoSunrise} logoAlt={copy.brandName} gone={ready} fadeSeconds={GATE_APPEAR_SECONDS} />
      {/* The landing's whole view: after "Step In" the walk video is laid over it (animations/walkHandOver.ts). */}
      <div ref={layerRef} data-gate-part="layer" className="fixed inset-0 z-10">
        <div data-gate-part="surround" aria-hidden="true" className="absolute inset-0 bg-(image:--gate-surround)" />
        <div className="absolute inset-0" inert={!ready}>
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
              <SceneHeadline title={copy.gate.headline} visible={closed} sizePercentOfWidth={ofWidth(gateHeadlineAnchor.fontSize)} fadeSeconds={TEXT_FADE_SECONDS} />
            </ImageAnchor>
            <ImageAnchor xPercent={buttonX} yPercent={buttonY} raised below>
              <GateButton label={copy.gate.actionLabel} onClick={comeIn} visible={closed} fadeSeconds={TEXT_FADE_SECONDS} inviting />
            </ImageAnchor>
          </CoverFrame>
          {/* Reduced motion: no push and no swing. A short fade to a still of the garden, which then fades away onto
              the stage, already set at its stop (the same framing as with motion, the arch below the brand text). */}
          {reducedMotion && (
            <div className="pointer-events-none absolute inset-0">
              <CoverFrame
                aspectWidth={gardenOpenImage.width}
                aspectHeight={gardenOpenImage.height}
                focusX={GARDEN_FOCUS_X / gardenOpenImage.width}
                keepBottom={GARDEN_KEEP_BOTTOM_Y / gardenOpenImage.height}
              >
                <div data-gate-part="garden-still" className="absolute inset-0">
                  <BackdropImage src={gardenOpenImage.src} alt={copy.gate.gardenAlt} visible={phase === "opening"} fadeSeconds={REDUCED_MOTION_FADE_SECONDS} />
                </div>
              </CoverFrame>
            </div>
          )}
        </div>
      </div>
      <BrandReveal textRef={brandTextRef} title={copy.gate.brandTitle} tagline={copy.gate.brandTagline} visible={inside} fadeSeconds={fadeSeconds}>
        {seat && (
          <DoorwaySeat seat={seat}>
            <GateButton
              label={copy.gate.walkInLabel}
              onClick={walkIn}
              visible={inside}
              fadeSeconds={fadeSeconds}
              fadeInDelaySeconds={reducedMotion ? 0 : WALK_IN_BUTTON_DELAY_SECONDS}
            />
          </DoorwaySeat>
        )}
      </BrandReveal>
    </>
  );
}
