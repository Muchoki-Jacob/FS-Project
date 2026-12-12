// Camera rig: places the scene camera where it is told, adds any pointer parallax, and points it at a target.
import { useFrame } from "@react-three/fiber";
import type { ParallaxDriver, Vec3 } from "@/types/scene";

type CameraRigProps = {
  position: Vec3;
  lookAt: Vec3;
  /** Optional small drift that follows the pointer. */
  parallax?: ParallaxDriver;
};

export function CameraRig({ position, lookAt, parallax }: CameraRigProps) {
  useFrame(({ camera, pointer }, delta) => {
    const [dx, dy, dz] = parallax ? parallax.step(pointer, delta) : [0, 0, 0];
    camera.position.set(position[0] + dx, position[1] + dy, position[2] + dz);
    camera.lookAt(...lookAt);
  });
  return null;
}
