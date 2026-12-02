"use client";
// Full-screen 3D canvas fixed behind all page content (-z-10). Every scene object renders inside it.
import { Canvas } from "@react-three/fiber";
import { PlaceholderObject } from "./PlaceholderObject";

// Pixel ratio capped at 2 (docs/animations.md, Performance).
const MIN_PIXEL_RATIO = 1;
const MAX_PIXEL_RATIO = 2;
const CAMERA_POSITION: [number, number, number] = [0, 0, 5];
const CAMERA_FOV = 45;
const AMBIENT_INTENSITY = 0.5;
const KEY_LIGHT_POSITION: [number, number, number] = [3, 4, 5];
const KEY_LIGHT_INTENSITY = 1.5;

export default function SceneCanvas() {
  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <Canvas
        dpr={[MIN_PIXEL_RATIO, MAX_PIXEL_RATIO]}
        camera={{ position: CAMERA_POSITION, fov: CAMERA_FOV }}
      >
        <ambientLight intensity={AMBIENT_INTENSITY} />
        <directionalLight position={KEY_LIGHT_POSITION} intensity={KEY_LIGHT_INTENSITY} />
        <PlaceholderObject />
      </Canvas>
    </div>
  );
}
