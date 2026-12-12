// GLSL for the gate wind: how far each image pixel sways this frame. All numbers arrive as uniforms
// (from src/content/gateWind.ts via gateWind.ts); this file only holds the maths.

/** Builds the GLSL for a given number of wind ovals and still rectangles. */
export function windShaderChunk(windRegionCount: number, stillRegionCount: number): string {
  return /* glsl */ `
#define WIND_REGIONS ${windRegionCount}
#define STILL_REGIONS ${stillRegionCount}
// Gusts travel at half the main wave's pace across the image, and flutter at twice its spatial rate.
const float GUST_TRAVEL_SHARE = 0.5;
const float FLUTTER_TRAVEL_SHARE = 2.0;

uniform float uWindTime;
// 1 = full wind (the closed gate), 0 = still (once the visitor has chosen to come in).
uniform float uWindAmount;
uniform vec2 uWindImageSize;
uniform vec2 uWindCentre[WIND_REGIONS];
uniform vec2 uWindRadius[WIND_REGIONS];
uniform float uWindFeather[WIND_REGIONS];
uniform float uWindStrength[WIND_REGIONS];
uniform float uWindBase[WIND_REGIONS];
uniform float uWindTop[WIND_REGIONS];
uniform float uWindWarmOnly[WIND_REGIONS];
uniform float uWindAwayFromDark[WIND_REGIONS];
uniform vec4 uStillRect[STILL_REGIONS];
uniform float uStillFeather[STILL_REGIONS];
uniform float uMainShift;
uniform float uGustShift;
uniform float uMainSpeed;
uniform float uGustSpeed;
uniform float uGustRate;
uniform float uGustCalm;
uniform float uWaveTravel;
uniform vec2 uWindDir;
uniform float uHeightCurve;
uniform vec2 uDimRange;
uniform vec2 uWarmRange;
uniform float uGuardRadius;

vec2 windUv(vec2 p) { return vec2(p.x / uWindImageSize.x, 1.0 - p.y / uWindImageSize.y); }

// Inside an oval, fading softly at its rim, and growing with height from its still base.
float regionWeight(int i, vec2 p) {
  float rim = length((p - uWindCentre[i]) / uWindRadius[i]);
  float inside = 1.0 - smoothstep(1.0 - uWindFeather[i], 1.0, rim);
  float height = clamp((uWindBase[i] - p.y) / (uWindBase[i] - uWindTop[i]), 0.0, 1.0);
  return inside * pow(height, uHeightCurve) * uWindStrength[i];
}

// 1 inside any still rectangle, fading to 0 over its feather width outside it.
float stillness(vec2 p) {
  float still = 0.0;
  for (int i = 0; i < STILL_REGIONS; i++) {
    vec4 rect = uStillRect[i];
    vec2 outside = max(max(rect.xy - p, p - (rect.xy + rect.zw)), 0.0);
    still = max(still, 1.0 - smoothstep(0.0, uStillFeather[i], length(outside)));
  }
  return still;
}

float brightness(sampler2D image, vec2 p) {
  vec3 c = texture2D(image, windUv(p)).rgb;
  return max(c.r, max(c.g, c.b));
}

// Golden grass, petals and sky are warm (more red than green); lawn and leaves are not.
float warmth(sampler2D image, vec2 p) {
  vec3 c = texture2D(image, windUv(p)).rgb;
  return smoothstep(uWarmRange.x, uWarmRange.y, c.r - c.g);
}

// Nothing near a dark pixel (fence, shadow) may move. Checking the neighbours within reach of the
// sway means a petal can never drag a fence edge with it.
float darkGuard(sampler2D image, vec2 p) {
  float r = uGuardRadius;
  float dimmest = brightness(image, p);
  dimmest = min(dimmest, brightness(image, p + vec2(r, 0.0)));
  dimmest = min(dimmest, brightness(image, p - vec2(r, 0.0)));
  dimmest = min(dimmest, brightness(image, p + vec2(0.0, r)));
  dimmest = min(dimmest, brightness(image, p - vec2(0.0, r)));
  dimmest = min(dimmest, brightness(image, p + vec2(r, r)));
  dimmest = min(dimmest, brightness(image, p - vec2(r, r)));
  dimmest = min(dimmest, brightness(image, p + vec2(r, -r)));
  dimmest = min(dimmest, brightness(image, p - vec2(r, -r)));
  return smoothstep(uDimRange.x, uDimRange.y, dimmest);
}

// How free this pixel is to move: 0 = fixed, 1 = full sway.
float windWeight(sampler2D image, vec2 p) {
  float anyPixel = 0.0;
  float warmPixel = 0.0;
  float warmAwayFromDark = 0.0;
  for (int i = 0; i < WIND_REGIONS; i++) {
    float w = regionWeight(i, p);
    float warmOnly = uWindWarmOnly[i];
    float awayFromDark = uWindAwayFromDark[i];
    anyPixel += w * (1.0 - warmOnly) * (1.0 - awayFromDark);
    warmPixel += w * warmOnly * (1.0 - awayFromDark);
    warmAwayFromDark += w * warmOnly * awayFromDark;
  }
  float free = anyPixel;
  // The colour checks cost extra texture reads, so they only run where a keyed region reaches.
  if (warmPixel + warmAwayFromDark > 0.0) {
    float warm = warmth(image, p);
    free += warmPixel * warm;
    if (warmAwayFromDark > 0.0) free += warmAwayFromDark * warm * darkGuard(image, p);
  }
  return min(free, 1.0) * (1.0 - stillness(p));
}

// How far to shift this pixel's lookup, in image pixels: a slow main sway plus an occasional gust flutter.
vec2 windShift(sampler2D image, vec2 p) {
  float weight = windWeight(image, p);
  if (weight <= 0.0 || uWindAmount <= 0.0) return vec2(0.0);
  vec2 direction = normalize(uWindDir);
  float travel = dot(p, direction) * uWaveTravel;
  float sway = sin(uWindTime * uMainSpeed - travel);
  float gustCycle = 0.5 + 0.5 * sin(uWindTime * uGustRate - travel * GUST_TRAVEL_SHARE);
  float gust = smoothstep(uGustCalm, 1.0, gustCycle);
  float flutter = sin(uWindTime * uGustSpeed - travel * FLUTTER_TRAVEL_SHARE);
  return direction * (sway * uMainShift + flutter * gust * uGustShift) * weight * uWindAmount;
}

// For tuning: x = how free the pixel is to move, y = how firmly it is held still.
vec2 windMaskDebug(sampler2D image, vec2 p) {
  return vec2(windWeight(image, p), stillness(p));
}
`;
}
