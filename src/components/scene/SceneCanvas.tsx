"use client";
// Full-screen 3D canvas fixed behind all page content (-z-10). Renders the objects each chapter sends in.
import { Fragment } from "react";
import { Canvas } from "@react-three/fiber";
import { useDeviceProfile } from "@/hooks/useDeviceProfile";
import { usePageVisible } from "@/hooks/usePageVisible";
import { useSceneSlots } from "@/lib/sceneTunnel";
import { CAMERA_FOV_DEGREES } from "@/lib/worldLayout";

// Pixel ratio capped at 2, and lower in the lighter mode for weak phones (docs/animations.md, Performance).
const MIN_PIXEL_RATIO = 1;
const MAX_PIXEL_RATIO = 2;
const LIGHT_MODE_MAX_PIXEL_RATIO = 1.25;
// A soft fill so shaded sides of the world's placeholder objects are never black.
const AMBIENT_INTENSITY = 0.6;

export default function SceneCanvas() {
  const slots = useSceneSlots();
  const { lowPower } = useDeviceProfile();
  // Nothing is drawn while the tab is hidden, so the wind and the world stop using the battery.
  const pageVisible = usePageVisible();

  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      {/* Pointer movement is read from the whole page, because text and buttons sit on top of the
          canvas. That is what lets the camera parallax follow the mouse. */}
      <Canvas
        frameloop={pageVisible ? "always" : "never"}
        dpr={[MIN_PIXEL_RATIO, lowPower ? LIGHT_MODE_MAX_PIXEL_RATIO : MAX_PIXEL_RATIO]}
        gl={{ antialias: !lowPower }}
        camera={{ fov: CAMERA_FOV_DEGREES }}
        eventSource={document.body}
        eventPrefix="client"
      >
        <ambientLight intensity={AMBIENT_INTENSITY} />
        {slots.map(([id, content]) => (
          <Fragment key={id}>{content}</Fragment>
        ))}
      </Canvas>
    </div>
  );
}
