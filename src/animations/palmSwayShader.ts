// The palm sway's GPU program: tilts each palm in a picture sideways from the foot of its trunk, under a soft mask.
//
// Every pixel only ever moves left or right, never up or down, by an amount that grows with its height above the
// trunk's foot: the tree leans like a real one in the wind, to and fro along one line, with no circling.
//
// It is a "pull" warp: every output pixel looks up where in the still picture it should come from. So moving
// fronds never leave a hole; the pixels beside them (sky) simply fill in. Outside the masks nothing moves, and
// the canvas fades to see-through, so the still wall picture underneath shows and no edge can be seen.

/** Most palms one canvas can bend (the uniform arrays' length). */
export const MAX_PALMS = 2;

export const PALM_VERTEX_SHADER = /* glsl */ `#version 300 es
in vec2 aCorner;
out vec2 vUv;
void main() {
  // One triangle that covers the canvas. vUv runs from the top-left (0,0), like the picture's own rows.
  vUv = vec2(aCorner.x * 0.5 + 0.5, 0.5 - aCorner.y * 0.5);
  gl_Position = vec4(aCorner, 0.0, 1.0);
}`;

export const PALM_FRAGMENT_SHADER = /* glsl */ `#version 300 es
precision highp float;
const int MAX_PALMS = ${MAX_PALMS};
// The bend fades out between these shares of a mask's radius, and the canvas is see-through past the last one,
// so at the canvas's edge the picture is exactly the still one underneath.
const float BEND_FULL = 0.6;
const float BEND_NONE = 0.88;
const float SHOW_FROM = 0.92;
// Fronds move more than the trunk: the sideways shift grows with height to this power.
const float HEIGHT_POWER = 1.5;
// The flutter: a lighter, quicker sideways shiver in the fronds, a little different at each height (radians per
// pixel of height, and per second). It only adds to the left-right movement.
const float FLUTTER_WAVE = 0.03;
const float FLUTTER_SPEED = 2.6;

uniform sampler2D uPicture;
uniform vec2 uBoxOrigin;
uniform vec2 uBoxSize;
uniform float uTime;
uniform int uCount;
uniform vec2 uBase[MAX_PALMS];
uniform float uHeight[MAX_PALMS];
uniform vec2 uMaskCentre[MAX_PALMS];
uniform vec2 uMaskRadius[MAX_PALMS];
uniform float uLean[MAX_PALMS];
uniform float uFlutter[MAX_PALMS];
in vec2 vUv;
out vec4 outColour;

void main() {
  vec2 pixel = uBoxOrigin + vUv * uBoxSize;
  vec2 pull = vec2(0.0);
  float weights = 0.0;
  float shown = 0.0;
  for (int i = 0; i < MAX_PALMS; i++) {
    if (i >= uCount) break;
    float reach = length((pixel - uMaskCentre[i]) / uMaskRadius[i]);
    float bend = 1.0 - smoothstep(BEND_FULL, BEND_NONE, reach);
    shown = max(shown, 1.0 - smoothstep(SHOW_FROM, 1.0, reach));
    float height = clamp((uBase[i].y - pixel.y) / uHeight[i], 0.0, 1.0);
    float shiver = sin(uTime * FLUTTER_SPEED + pixel.y * FLUTTER_WAVE + float(i));
    // The crown (height 1) moves sideways by the tree's height times tan(lean): the tree tilts by the lean angle.
    float lean = tan(uLean[i]) * pow(height, HEIGHT_POWER) + tan(uFlutter[i]) * height * height * shiver;
    float shift = lean * uHeight[i] * bend;
    // Look back the other way: this pixel shows the still picture's pixel that far to its left (or right).
    pull += vec2(-shift, 0.0);
    weights += bend;
  }
  // Where two masks overlap, average their pulls rather than adding them up.
  pull /= max(weights, 1.0);
  vec4 colour = texture(uPicture, (pixel + pull - uBoxOrigin) / uBoxSize);
  outColour = vec4(colour.rgb * shown, shown);
}`;
