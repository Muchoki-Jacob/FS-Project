// The sunset over the whole journey: the golden and warm light from the sun's side, the sky's own colours, the sun
// with its glow and afterglow, and the evening grade that darkens the clip as the sun goes down. All of it is light
// laid over the landing and the clip (under all text), so the pictures and the clip are never altered.
// animations/sunsetLight.ts drives the washes and the grade; animations/skyPainter.ts paints the sky's colours and
// the sun only in the open sky, behind the gate, the trees, tents and hedge.
import type { RefObject } from "react";
import type { SkyPart } from "@/types/sunset";

type SunsetSkyProps = {
  skyRef: RefObject<HTMLDivElement | null>;
  /** The walk video has the sun in its own picture: this one fades away as the video fades in. */
  gone: boolean;
  fadeSeconds: number;
};

const part = (name: SkyPart) => ({ "data-sky-part": name });
const LAYER = "pointer-events-none fixed inset-0 z-13";
const WASH = "absolute inset-0 opacity-0";
/** The evening grade's filter, which animations/sunsetLight.ts finds in the sky and lays on the Karibu ndani stage. */
const EVENING_GRADE_ID = "evening-grade";
const UNCHANGED = "1";
const NO_OFFSET = "0";
const IDENTITY_MATRIX = "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0";

export function SunsetSky({ skyRef, gone, fadeSeconds }: SunsetSkyProps) {
  return (
    // The wrapper adds no layer of its own (display: contents), so each part blends straight onto the scene at z-13:
    // over the landing (10) and the clip (12), under the brand text (14), the card (16) and the header (20).
    <div ref={skyRef} aria-hidden="true" className="contents">
      {/* The golden and warm light stack inside one group, which alone is blended (soft-light) onto the scene: one
          blend over the moving video instead of several (measured 2026-12-18: more stalled a phone's walk). It is
          switched off while both are clear (animations/sunsetLight.ts). */}
      <div {...part("washes")} className={`${LAYER} hidden mix-blend-soft-light`}>
        <div {...part("golden")} className={`${WASH} bg-(image:--sunset-golden)`} />
        <div {...part("warm")} className={`${WASH} bg-(image:--sunset-warm)`} />
      </div>
      {/* Nightfall: the pages' navy coming in from the top as the visitor walks, the sunset left low (content/sunset.ts,
          nightfall). Laid plainly, not blended, so it costs the moving video little. Switched off while clear. */}
      <div {...part("shade")} className={`${LAYER} hidden bg-(image:--nightfall) opacity-0`} />
      {/* The sky's own colours, multiplied over the open sky only (animations/skyTintPainter.ts). */}
      <canvas {...part("tint")} className={`${LAYER} hidden size-full mix-blend-multiply`} />
      {/* The sun and its afterglow, painted on a canvas only in the open sky (animations/sunPainter.ts). */}
      <canvas
        {...part("light")}
        className={`${LAYER} hidden size-full mix-blend-screen transition-[opacity,visibility] ${gone ? "invisible opacity-0" : ""}`}
        style={{ transitionDuration: `${fadeSeconds}s` }}
      />
      {/* The evening grade (content/sunset.ts, eveningGrade): first pale things are dimmed and warmed by their blue,
          sparing the saturated lights; then each channel is raised to a power, so dark and middle tones darken and the
          brightest light stays. In sRGB, as the clip's own colours are. */}
      <svg className="absolute size-0">
        <filter id={EVENING_GRADE_ID} colorInterpolationFilters="sRGB">
          <feColorMatrix {...part("pale")} type="matrix" values={IDENTITY_MATRIX} />
          <feComponentTransfer {...part("grade")}>
            <feFuncR type="gamma" amplitude={UNCHANGED} exponent={UNCHANGED} offset={NO_OFFSET} />
            <feFuncG type="gamma" amplitude={UNCHANGED} exponent={UNCHANGED} offset={NO_OFFSET} />
            <feFuncB type="gamma" amplitude={UNCHANGED} exponent={UNCHANGED} offset={NO_OFFSET} />
          </feComponentTransfer>
        </filter>
      </svg>
    </div>
  );
}
