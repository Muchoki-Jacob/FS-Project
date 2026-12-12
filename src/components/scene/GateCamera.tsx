// Gate camera: frames the gate picture exactly as fitted on screen, then walks forward through the doorway and
// on toward the big screen. It only ever moves straight ahead (and bobs very slightly), so the eye level holds.
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { Vector3, type PerspectiveCamera as Camera } from "three";
import type { GateCameraPath, GateMotion } from "@/types/gate";

// World units are image pixels, so the visible depth must reach well past the grounds.
const NEAR = 1;
const FAR = 50000;

type GateCameraProps = {
  path: GateCameraPath;
  motion: GateMotion;
};

export function GateCamera({ path, motion }: GateCameraProps) {
  const cameraRef = useRef<Camera>(null);
  const size = useThree((state) => state.size);
  const [rest, inside, walked] = useMemo(
    () => [new Vector3(...path.rest), new Vector3(...path.inside), new Vector3(...path.walked)],
    [path],
  );

  useFrame(() => {
    const camera = cameraRef.current;
    if (!camera) return;
    camera.position.lerpVectors(rest, inside, motion.cameraPush);
    if (motion.walk > 0) camera.position.lerpVectors(inside, walked, motion.walk);
    camera.position.y += motion.sway;
    // Off-axis lens: shifts the picture on screen without turning or raising the camera. Set every frame so a
    // window resize (which resets the lens) is corrected at once. Negative y moves the window up.
    camera.setViewOffset(size.width, size.height, path.lensShift.x * size.width, -path.lensShift.y * size.height, size.width, size.height);
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault fov={path.fieldOfViewDegrees} near={NEAR} far={FAR} position={path.rest} />;
}
