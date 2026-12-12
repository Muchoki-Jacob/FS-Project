// Gate wind driver: turns the wind settings into shader uniforms and advances the wind clock each frame.
import { Vector2, Vector4, type IUniform } from "three";
import type { StillRegion, WindDriver, WindRegion } from "@/types/gate";
import { windShaderChunk } from "./windShaderChunk";

// The sway is set in screen pixels at this window height, with the image filling it.
const REFERENCE_SCREEN_HEIGHT = 1080;
// Brightness checks reach one pixel past the largest sway, so nothing dark is ever pulled in.
const GUARD_MARGIN_PX = 1;

export type WindSettings = {
  readonly mainShiftAt1080p: number;
  readonly gustShiftAt1080p: number;
  readonly mainSpeed: number;
  readonly gustSpeed: number;
  readonly gustRate: number;
  readonly gustCalmShare: number;
  readonly waveTravel: number;
  readonly direction: readonly [number, number];
  readonly heightCurve: number;
  readonly dimBelow: number;
  readonly brightAt: number;
  readonly warmFrom: number;
  readonly warmAt: number;
};

export type WindInput = {
  regions: readonly WindRegion[];
  still: readonly StillRegion[];
  settings: WindSettings;
  imageWidth: number;
  imageHeight: number;
  /** Height of the shown part of the image, in image pixels (what fills a 1080-pixel window). */
  shownHeight: number;
  /** Reduced motion: the scene stays perfectly still. */
  reducedMotion: boolean;
};

export function createWind({ regions, still, settings, imageWidth, imageHeight, shownHeight, reducedMotion }: WindInput): WindDriver {
  const screenToImage = shownHeight / REFERENCE_SCREEN_HEIGHT;
  const calm = reducedMotion ? 0 : 1;
  const mainShift = settings.mainShiftAt1080p * screenToImage * calm;
  const gustShift = settings.gustShiftAt1080p * screenToImage * calm;
  const uniforms = {
    uWindTime: { value: 0 },
    uWindAmount: { value: 1 },
    uWindImageSize: { value: new Vector2(imageWidth, imageHeight) },
    uWindCentre: { value: regions.map((r) => new Vector2(...r.centre)) },
    uWindRadius: { value: regions.map((r) => new Vector2(...r.radius)) },
    uWindFeather: { value: regions.map((r) => r.feather) },
    uWindStrength: { value: regions.map((r) => r.strength) },
    uWindBase: { value: regions.map((r) => r.baseY) },
    uWindTop: { value: regions.map((r) => r.topY) },
    uWindWarmOnly: { value: regions.map((r) => (r.warmOnly ? 1 : 0)) },
    uWindAwayFromDark: { value: regions.map((r) => (r.awayFromDark ? 1 : 0)) },
    uStillRect: { value: still.map(({ rect }) => new Vector4(rect.x, rect.y, rect.width, rect.height)) },
    uStillFeather: { value: still.map((s) => s.feather) },
    uMainShift: { value: mainShift },
    uGustShift: { value: gustShift },
    uMainSpeed: { value: settings.mainSpeed },
    uGustSpeed: { value: settings.gustSpeed },
    uGustRate: { value: settings.gustRate },
    uGustCalm: { value: settings.gustCalmShare },
    uWaveTravel: { value: settings.waveTravel },
    uWindDir: { value: new Vector2(...settings.direction) },
    uHeightCurve: { value: settings.heightCurve },
    uDimRange: { value: new Vector2(settings.dimBelow, settings.brightAt) },
    uWarmRange: { value: new Vector2(settings.warmFrom, settings.warmAt) },
    uGuardRadius: { value: mainShift + gustShift + GUARD_MARGIN_PX },
  };

  return {
    glsl: windShaderChunk(regions.length, still.length),
    uniforms,
    // The wind keeps its own clock, so it simply carries on where it stopped after a paused tab.
    step(deltaSeconds: number, target: Record<string, IUniform>) {
      uniforms.uWindTime.value += deltaSeconds;
      if (target.uWindTime) target.uWindTime.value = uniforms.uWindTime.value;
    },
  };
}
