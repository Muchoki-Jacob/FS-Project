"use client";
// Gate chapter: the garden gate at golden hour. "Come In" opens the doors and carries the visitor through them
// into the picnic ground, where the brand appears; "Walk In" walks on toward the screen and starts the journey.
import { useMemo, useState } from "react";
import { copy } from "@/content/copy";
import {
  alwaysVisibleArea, doorsOpenDegrees, doorwayCentre, doorwayOutline, gateDoors, gateHeadlineAnchor, gateImage,
  gateHorizonY, gatePlaqueAnchor, groundsAlignment, groundsDepth, groundsImage, groundsMargin, insidePastGate, walkInShare,
} from "@/content/gateScene";
import { SHOW_WIND_MASK, stillRegions, windRegions, windSettings } from "@/content/gateWind";
import { BRAND_FADE_SECONDS, CROSSFADE_SECONDS, TEXT_FADE_SECONDS, WALK_IN_BUTTON_DELAY_SECONDS } from "@/animations/gateTimeline";
import { createWind } from "@/animations/gateWind";
import { useGateSequence } from "@/hooks/useGateSequence";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useViewportSize } from "@/hooks/useViewportSize";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { fitImage, toPercent, type FitRules } from "@/lib/imageFit";
import { useSceneSlot } from "@/lib/sceneTunnel";
import type { GateSceneData, ImageAnchor as Anchor } from "@/types/gate";
import { GateStage } from "@/components/scene/GateStage";
import { BackdropImage } from "@/components/ui/BackdropImage";
import { BrandReveal } from "@/components/ui/BrandReveal";
import { ImageAnchor } from "@/components/ui/ImageAnchor";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { PlaqueButton } from "@/components/ui/PlaqueButton";
import { QuietButton } from "@/components/ui/QuietButton";
import { SceneHeadline } from "@/components/ui/SceneHeadline";

const DEGREES_TO_RADIANS = Math.PI / 180;
const PERCENT = 100;

const FIT_RULES: FitRules = { content: gateImage.content, focus: doorwayCentre, alwaysVisible: alwaysVisibleArea };
const SCENE: GateSceneData = {
  imageSrc: gateImage.src,
  imageWidth: gateImage.width,
  imageHeight: gateImage.height,
  doors: gateDoors,
  doorwayOutline,
  doorwayCentre,
  grounds: groundsImage,
  groundsAlignment,
  gateHorizonY,
  groundsDepth,
  groundsMargin,
  insidePastGate,
  doorsOpenRadians: doorsOpenDegrees * DEGREES_TO_RADIANS,
  walkInShare,
};

/** An image measurement as a share (%) of the picture's width, for sizes that scale with it. */
const ofWidth = (pixels = 0) => (pixels / gateImage.width) * PERCENT;
const placeOf = (anchor: Anchor) => toPercent(anchor.centre, gateImage.width, gateImage.height);

export function GateChapter() {
  const reducedMotion = useReducedMotion();
  const webgl = useWebGLSupport();
  const view = useViewportSize();
  const fit = fitImage(view, FIT_RULES);
  const [sceneReady, setSceneReady] = useState(false);
  // Reduced motion, or no WebGL to move: each step is a short crossfade between plain pictures instead of a walk.
  const calm = reducedMotion || !webgl;
  const { phase, motion, comeIn, walkIn, skip } = useGateSequence({ doorsOpenRadians: SCENE.doorsOpenRadians, calm });
  const wind = useMemo(
    () =>
      createWind({
        regions: windRegions,
        still: stillRegions,
        settings: windSettings,
        imageWidth: gateImage.width,
        imageHeight: gateImage.height,
        shownHeight: gateImage.content.height,
        reducedMotion,
      }),
    [reducedMotion],
  );

  useSceneSlot(
    webgl && phase !== "open" ? (
      <GateStage scene={SCENE} view={view} fit={fit} motion={motion} wind={wind} showWindMask={SHOW_WIND_MASK} onReady={() => setSceneReady(true)} />
    ) : null,
  );

  if (phase === "open") return null;

  const [headlineX, headlineY] = placeOf(gateHeadlineAnchor);
  const [plaqueX, plaqueY] = placeOf(gatePlaqueAnchor);
  const closed = phase === "closed";
  const inside = phase === "inside";
  // "Walk In" is drawn at the same size on screen as "Come In", but sized against the whole screen.
  const ofScreen = (pixels = 0) => (pixels * fit.scale * PERCENT) / view.width;
  const fadeSeconds = reducedMotion ? CROSSFADE_SECONDS : BRAND_FADE_SECONDS;

  return (
    <>
      {calm && (
        <div className="fixed inset-0">
          <BackdropImage src={groundsImage.src} alt={copy.gate.groundsAlt} visible={phase === "opening" || inside} fadeSeconds={CROSSFADE_SECONDS} cover />
        </div>
      )}
      <ImageFrame fit={fit} imageWidth={gateImage.width} imageHeight={gateImage.height}>
        {/* Shown until the 3D scene has drawn the same picture, and instead of it without WebGL. */}
        <BackdropImage src={gateImage.src} alt={copy.gate.imageAlt} visible={!sceneReady && closed} fadeSeconds={CROSSFADE_SECONDS} />
        <ImageAnchor xPercent={headlineX} yPercent={headlineY}>
          <SceneHeadline text={copy.gate.headline} visible={closed} sizePercentOfWidth={ofWidth(gateHeadlineAnchor.fontSize)} fadeSeconds={TEXT_FADE_SECONDS} />
        </ImageAnchor>
        <ImageAnchor xPercent={plaqueX} yPercent={plaqueY}>
          <PlaqueButton
            label={copy.gate.actionLabel}
            onClick={comeIn}
            visible={closed}
            widthPercent={ofWidth(gatePlaqueAnchor.width)}
            heightPercent={ofWidth(gatePlaqueAnchor.height)}
            fontSizePercent={ofWidth(gatePlaqueAnchor.fontSize)}
            fadeSeconds={TEXT_FADE_SECONDS}
          />
        </ImageAnchor>
      </ImageFrame>
      <BrandReveal title={copy.gate.brandTitle} tagline={copy.gate.brandTagline} visible={inside} fadeSeconds={fadeSeconds}>
        <PlaqueButton
          label={copy.gate.walkInLabel}
          onClick={walkIn}
          visible={inside}
          widthPercent={ofScreen(gatePlaqueAnchor.width)}
          heightPercent={ofScreen(gatePlaqueAnchor.height)}
          fontSizePercent={ofScreen(gatePlaqueAnchor.fontSize)}
          fadeSeconds={fadeSeconds}
          fadeInDelaySeconds={reducedMotion ? 0 : WALK_IN_BUTTON_DELAY_SECONDS}
        />
      </BrandReveal>
      {!closed && (
        <div className="fixed bottom-8 right-6 z-20">
          <QuietButton label={copy.gate.skipLabel} onClick={skip} />
        </div>
      )}
    </>
  );
}
