// The sunset's motion: turns the sunset's progress (0: golden hour, 1: dusk) into its looks (the sun's place, colour
// and glow, the golden and warm light, the evening grade on the clip, the afterglow), and drives that progress from
// the clip's own frames, or glides it to a value (Skip, the reduced-motion stills). The sun and the sky's colours are
// painted by animations/skyPainter.ts.
import { gsap } from "gsap";
import { eveningGrade, logoGlowDusk, sunPath, sunsetKeys, sunsetOnClip } from "@/content/sunset";
import type { ExperiencePart } from "@/types/karibuNdani";
import type { SkyPart, SunLook } from "@/types/sunset";
import { EASE, smoothstep } from "./easing";
import { onEachVideoFrame } from "./videoFrames";

type Keys = readonly (readonly [number, number])[];

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);
/** A wash this faint counts as clear. */
const CLEAR = 0.002;
/** A grade this close to unchanged counts as none (the filter is then taken off). */
const UNGRADED = 0.002;
const STAGE = `[data-experience-part="${"stage" satisfies ExperiencePart}"]`;
const CHANNELS = ["red", "green", "blue"] as const;
const DIGITS = 4;
/** The logo's light pool reads this (components/ui/Header.tsx): 0 pale cream, 1 the warm dusk glow. */
export const LOGO_DUSK_PROPERTY = "--logo-dusk";

// Lowers each channel by the pixel's blue (times `dim`), blue by `warm` more: pale things dim and warm, saturated
// orange-gold lights (low in blue) keep their brightness.
const paleMatrix = (dim: number, warm: number) => {
  const by = (value: number) => (-value).toFixed(DIGITS);
  return `1 0 ${by(dim)} 0 0  0 1 ${by(dim)} 0 0  0 0 ${(1 - warm).toFixed(DIGITS)} 0 0  0 0 0 1 0`;
};

/** A look's value at `progress`: eased smoothly between its keys, held beyond the first and last. */
export function valueAt(keys: Keys, progress: number): number {
  const after = keys.findIndex(([at]) => at > progress);
  if (after === 0) return keys[0][1];
  if (after === -1) return keys[keys.length - 1][1];
  const [fromAt, fromValue] = keys[after - 1];
  const [toAt, toValue] = keys[after];
  return fromValue + (toValue - fromValue) * smoothstep((progress - fromAt) / (toAt - fromAt));
}

/** The sun's look at `progress`: on its straight diagonal at an even pace, with its glow, colour and afterglow. */
export function sunLookAt(progress: number): SunLook {
  const { from, to } = sunPath;
  return {
    x: from.x + (to.x - from.x) * progress,
    y: from.y + (to.y - from.y) * progress,
    scale: valueAt(sunsetKeys.sunScale, progress),
    glow: valueAt(sunsetKeys.sunGlow, progress),
    low: valueAt(sunsetKeys.sunLow, progress),
    afterglow: valueAt(sunsetKeys.afterglow, progress),
  };
}

/** The sunset's progress at a moment of the clip (video seconds). */
export const sunsetAtClipTime = (time: number) => clamp01((time - sunsetOnClip.from) / (sunsetOnClip.to - sunsetOnClip.from));

export type SunsetLight = {
  /** The sunset's progress now (the sun painter reads it each refresh). */
  progress: () => number;
  /** Shows the sky at `progress` at once. */
  set: (progress: number) => void;
  /** Glides the sky to `progress` over `seconds`. */
  glideTo: (progress: number, seconds: number) => void;
  /** Follows the clip in `video` frame by frame until the returned function is called. */
  followClip: (video: HTMLVideoElement) => () => void;
  /** Stops any glide (leaving the page). */
  stop: () => void;
};

/**
 * The sunset over `sky` (the SunsetSky layer): the golden and warm light and the evening grade here, the sun and the
 * sky's colours through `progress`.
 */
export function createSunsetLight(sky: HTMLElement): SunsetLight {
  const find = (name: SkyPart) => sky.querySelector<HTMLElement>(`[data-sky-part="${name}"]`);
  const layers = { golden: find("golden"), warm: find("warm") };
  const washes = find("washes");
  const shade = find("shade");
  const grade = sky.querySelector("filter");
  const channels = CHANNELS.map((_, index) => find("grade")?.children[index] ?? null);
  const pale = sky.querySelector('[data-sky-part="pale"]');
  let gradeShown = "";
  let logoDuskShown = "";
  const state = { progress: 0 };
  let glide: gsap.core.Tween | null = null;

  const draw = () => {
    let any = false;
    for (const [name, layer] of Object.entries(layers)) {
      const opacity = valueAt(sunsetKeys[name as keyof typeof layers], state.progress);
      any ||= opacity > CLEAR;
      if (layer) gsap.set(layer, { opacity });
    }
    // The group is blended over the video: off entirely while there is no light in it (the landing, the arch).
    if (washes) washes.style.display = any ? "block" : "none";
    const shadeOpacity = valueAt(sunsetKeys.nightfall, state.progress);
    if (shade) gsap.set(shade, { opacity: shadeOpacity, display: shadeOpacity > CLEAR ? "block" : "none" });
    drawGrade();
    drawLogoGlow();
  };
  // The logo's pool turns from pale cream to a warm dusk glow, so it never shows as a white patch over the dusk.
  const drawLogoGlow = () => {
    const dusk = valueAt(logoGlowDusk, state.progress).toFixed(DIGITS);
    if (dusk === logoDuskShown) return;
    logoDuskShown = dusk;
    document.documentElement.style.setProperty(LOGO_DUSK_PROPERTY, dusk);
  };
  // The evening grade on the stage: off while it would change nothing, so the landing and the hand-over are untouched.
  const drawGrade = () => {
    const level = valueAt(eveningGrade.level, state.progress);
    const exponents = CHANNELS.map((channel) => valueAt(eveningGrade[channel], state.progress));
    const dim = valueAt(eveningGrade.paleDim, state.progress);
    const warm = valueAt(eveningGrade.paleWarm, state.progress);
    const graded = Math.abs(1 - level) > UNGRADED || [dim, warm].some((value) => value > UNGRADED)
      || exponents.some((exponent) => Math.abs(exponent - 1) > UNGRADED);
    const key = graded ? [level, dim, warm, ...exponents].map((value) => value.toFixed(DIGITS)).join(" ") : "";
    if (key === gradeShown) return;
    gradeShown = key;
    channels.forEach((channel, index) => {
      channel?.setAttribute("exponent", exponents[index].toFixed(DIGITS));
      channel?.setAttribute("amplitude", level.toFixed(DIGITS));
    });
    pale?.setAttribute("values", paleMatrix(dim, warm));
    const stage = document.querySelector<HTMLElement>(STAGE);
    if (stage && grade) stage.style.filter = graded ? `url(#${grade.id})` : "";
  };
  const set = (progress: number) => {
    glide?.kill();
    state.progress = progress;
    draw();
  };
  draw();

  return {
    progress: () => state.progress,
    set,
    glideTo: (progress, seconds) => {
      glide?.kill();
      glide = gsap.to(state, { progress, duration: seconds, ease: EASE.fade, onUpdate: draw });
    },
    followClip: (video) => onEachVideoFrame(video, (time) => set(sunsetAtClipTime(time))),
    stop: () => glide?.kill(),
  };
}
