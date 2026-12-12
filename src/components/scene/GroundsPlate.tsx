// Grounds plate: the picnic ground picture, standing in the same scene behind the gate, seen through the doorway.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { ShaderMaterial, Texture } from "three";
import type { GateCameraPath, GateMotion } from "@/types/gate";

const VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// Stored colours, unchanged, like the gate picture.
const FRAGMENT_SHADER = /* glsl */ `
uniform sampler2D uImage;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  gl_FragColor = vec4(texture2D(uImage, vUv).rgb, uOpacity);
}
`;

type GroundsPlateProps = {
  image: Texture;
  placement: GateCameraPath["grounds"];
  motion: GateMotion;
};

export function GroundsPlate({ image, placement, motion }: GroundsPlateProps) {
  const materialRef = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uImage: { value: image }, uOpacity: { value: motion.opacity } }), [image, motion]);

  // Always there behind the doors, so it shows through the gap and widens as they open: it never fades in.
  useFrame(() => {
    if (materialRef.current) materialRef.current.uniforms.uOpacity.value = motion.opacity;
  });

  return (
    // Drawn first: the gate picture, with its doorway cut out, is drawn over it.
    <mesh position={placement.centre} renderOrder={0}>
      <planeGeometry args={[placement.width, placement.height]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}
