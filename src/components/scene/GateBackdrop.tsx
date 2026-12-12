// Gate backdrop: the gate photograph on a flat plane, drawn exactly as it is except where the wind mask lets
// it sway. Its doorway is an opening onto the grounds standing behind it, covered by the doors at rest.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector2, type ShaderMaterial, type Texture } from "three";
import { tokenForShader } from "@/lib/shaderColour";
import type { GateMotion, ImagePoint, WindDriver } from "@/types/gate";

// How strongly the wind mask debug view tints the picture.
const MOVING_TINT_STRENGTH = 0.7;
const STILL_TINT_STRENGTH = 0.45;

const VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// Colours are drawn as stored in the file, with no colour conversion or tone mapping, so the picture
// looks exactly like the original image. The doorway (a convex outline) is cut out with a one-pixel soft edge.
function fragmentShader(windGlsl: string, doorwayPoints: number): string {
  return /* glsl */ `
#define DOORWAY_POINTS ${doorwayPoints}
uniform sampler2D uImage;
uniform vec2 uImageSize;
uniform float uOpacity;
uniform vec2 uDoorway[DOORWAY_POINTS];
uniform float uDoorwayWinding;
uniform bool uShowMask;
uniform vec3 uMovingTint;
uniform vec3 uStillTint;
uniform float uMovingTintStrength;
uniform float uStillTintStrength;
varying vec2 vUv;
${windGlsl}

// Distance inside the doorway in image pixels (negative outside).
float insideDoorway(vec2 p) {
  float inside = 1.0e6;
  for (int i = 0; i < DOORWAY_POINTS; i++) {
    vec2 a = uDoorway[i];
    vec2 edge = uDoorway[i + 1 == DOORWAY_POINTS ? 0 : i + 1] - a;
    inside = min(inside, uDoorwayWinding * (edge.x * (p.y - a.y) - edge.y * (p.x - a.x)) / length(edge));
  }
  return inside;
}

void main() {
  vec2 p = vec2(vUv.x * uImageSize.x, (1.0 - vUv.y) * uImageSize.y);
  vec2 source = p - windShift(uImage, p);
  vec3 colour = texture2D(uImage, vec2(source.x / uImageSize.x, 1.0 - source.y / uImageSize.y)).rgb;
  if (uShowMask) {
    vec2 mask = windMaskDebug(uImage, p);
    colour = mix(colour, uMovingTint, mask.x * uMovingTintStrength);
    colour = mix(colour, uStillTint, mask.y * uStillTintStrength);
  }
  float opening = smoothstep(-0.5, 0.5, insideDoorway(p));
  gl_FragColor = vec4(colour, uOpacity * (1.0 - opening));
}
`;
}

type GateBackdropProps = {
  image: Texture;
  width: number;
  height: number;
  doorwayOutline: readonly ImagePoint[];
  wind: WindDriver;
  motion: GateMotion;
  /** Tint the moving (red) and still (blue) areas, for tuning the wind. */
  showWindMask: boolean;
};

// +1 or -1 depending on which way round the outline is listed, so "inside" is always positive.
function winding(outline: readonly ImagePoint[]): number {
  const twiceArea = outline.reduce((sum, [x, y], i) => {
    const [nextX, nextY] = outline[(i + 1) % outline.length];
    return sum + x * nextY - nextX * y;
  }, 0);
  return Math.sign(twiceArea);
}

export function GateBackdrop({ image, width, height, doorwayOutline, wind, motion, showWindMask }: GateBackdropProps) {
  const materialRef = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      ...wind.uniforms,
      uImage: { value: image },
      uImageSize: { value: new Vector2(width, height) },
      uOpacity: { value: motion.opacity },
      uDoorway: { value: doorwayOutline.map(([x, y]) => new Vector2(x, y)) },
      uDoorwayWinding: { value: winding(doorwayOutline) },
      uShowMask: { value: showWindMask },
      uMovingTint: { value: tokenForShader("--color-debug-moving") },
      uStillTint: { value: tokenForShader("--color-debug-still") },
      uMovingTintStrength: { value: MOVING_TINT_STRENGTH },
      uStillTintStrength: { value: STILL_TINT_STRENGTH },
    }),
    [wind, image, width, height, doorwayOutline, motion, showWindMask],
  );

  useFrame((_, deltaSeconds) => {
    const material = materialRef.current;
    if (!material) return;
    wind.step(deltaSeconds, material.uniforms);
    material.uniforms.uWindAmount.value = motion.windAmount;
    material.uniforms.uOpacity.value = motion.opacity;
  });

  return (
    <mesh renderOrder={1}>
      <planeGeometry args={[width, height]} />
      <shaderMaterial
        ref={materialRef}
        key={wind.glsl}
        vertexShader={VERTEX_SHADER}
        fragmentShader={fragmentShader(wind.glsl, doorwayOutline.length)}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}
