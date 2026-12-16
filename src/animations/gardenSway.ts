// Garden sway: the distant trees and bunting seen through the gate drift gently to and fro, slowly and forever.
import { gsap } from "gsap";
import { findGateParts } from "@/lib/gateParts";
import type { SwayRegion } from "@/types/gate";
import { EASE } from "./easing";

const PERCENT = 100;
const RADIANS_TO_DEGREES = 180 / Math.PI;
/** Share of each sway that moves the whole patch; the rest leans it from its base, so the tops move most. */
const SLIDE_SHARE = 0.4;
/** Every other region starts swinging the other way, so they never move in step. */
const OPPOSITE_SIDES = 2;

/**
 * Starts the sway on each foliage patch in `layer` (in the order of `regions`) and returns a function that stops it.
 * Each patch leans about its bottom edge (CSS transform-origin) between two sides, one full sway per `periodSeconds`.
 * It starts from rest (the middle of its sway), so nothing jumps when the sway begins.
 */
export function startGardenSway(layer: HTMLElement, regions: readonly SwayRegion[]): () => void {
  const tweens = findGateParts(layer, "sway").flatMap((patch, index) => {
    const region = regions[index];
    if (!region) return [];
    const [radiusX, radiusY] = region.radius;
    const slide = ((region.amplitude * SLIDE_SHARE) / (2 * radiusX)) * PERCENT;
    const lean = Math.atan((region.amplitude * (1 - SLIDE_SHARE)) / (2 * radiusY)) * RADIANS_TO_DEGREES;
    const half = region.periodSeconds / 2;
    const tween = gsap.fromTo(
      patch,
      { xPercent: -slide, skewX: -lean },
      {
        xPercent: slide,
        skewX: lean,
        duration: half,
        ease: EASE.sway,
        yoyo: true,
        repeat: -1,
      },
    );
    // Halfway through a swing is the rest position; odd regions start on the way back.
    tween.totalTime(half * (1 / 2 + (index % OPPOSITE_SIDES)));
    return [tween];
  });
  return () => tweens.forEach((tween) => tween.kill());
}
