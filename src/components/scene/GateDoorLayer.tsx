// One gate door, cut out of the photograph along its measured outline, that swings away from the visitor on its hinge.
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { DoubleSide, type Group, type ShaderMaterial, type Texture } from "three";
import { imagePolygonGeometry, imageToWorld, type ImageSize } from "@/lib/imageGeometry";
import type { DoorCutout, GateMotion } from "@/types/gate";

// As a door turns away from the sunset behind the visitor, its face catches less light.
const TURNED_AWAY_SHADE = 0.35;

const VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// The same pixels as the backdrop, with no colour conversion, so at rest the door matches it exactly.
const FRAGMENT_SHADER = /* glsl */ `
uniform sampler2D uImage;
uniform float uLight;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  gl_FragColor = vec4(texture2D(uImage, vUv).rgb * uLight, uOpacity);
}
`;

type GateDoorLayerProps = {
  image: Texture;
  size: ImageSize;
  door: DoorCutout;
  motion: GateMotion;
};

export function GateDoorLayer({ image, size, door, motion }: GateDoorLayerProps) {
  const hingeRef = useRef<Group>(null);
  const materialRef = useRef<ShaderMaterial>(null);
  // The hinge line is vertical, so any point on it can be the pivot; its middle height is used.
  const pivot = useMemo(() => [door.hingeX, size.height / 2] as const, [door.hingeX, size.height]);
  const geometry = useMemo(() => imagePolygonGeometry(door.outline, size, pivot), [door.outline, size, pivot]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const uniforms = useMemo(
    () => ({ uImage: { value: image }, uLight: { value: 1 }, uOpacity: { value: motion.opacity } }),
    [image, motion],
  );
  // A left door turns one way around the vertical axis, a right door the other; both away from the visitor.
  const turnDirection = door.side === "left" ? 1 : -1;

  useFrame(() => {
    const swing = motion.doorSwingRadians;
    if (hingeRef.current) hingeRef.current.rotation.y = swing * turnDirection;
    if (materialRef.current) {
      materialRef.current.uniforms.uLight.value = 1 - TURNED_AWAY_SHADE * (1 - Math.cos(swing));
      materialRef.current.uniforms.uOpacity.value = motion.opacity;
    }
  });

  return (
    <group ref={hingeRef} position={imageToWorld(pivot, size)}>
      {/* Drawn on top without depth testing: seen from in front, a door turning away always stays inside its doorway. */}
      <mesh geometry={geometry} renderOrder={2}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          side={DoubleSide}
          transparent
          depthTest={false}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
