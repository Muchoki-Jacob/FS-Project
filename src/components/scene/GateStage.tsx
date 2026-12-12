// Gate stage: draws the gate and the grounds behind it on top of the shared 3D world, with their own camera,
// until the visitor walks in and the stage hands over to the Arrival chapter.
import { Suspense, useMemo } from "react";
import { Hud } from "@react-three/drei";
import { gateCameraPath } from "@/lib/gateCameraPath";
import type { ViewSize } from "@/lib/imageFit";
import type { GateMotion, GateSceneData, ImageFit, WindDriver } from "@/types/gate";
import { GateCamera } from "./GateCamera";
import { GateLayers } from "./GateLayers";

type GateStageProps = {
  scene: GateSceneData;
  view: ViewSize;
  fit: ImageFit;
  motion: GateMotion;
  wind: WindDriver;
  showWindMask: boolean;
  onReady: () => void;
};

// A layer of its own (drawn after the world) keeps the gate's camera separate from the journey's camera,
// and lets the world show through as the stage fades out.
export function GateStage({ scene, view, fit, motion, wind, showWindMask, onReady }: GateStageProps) {
  const path = useMemo(() => gateCameraPath(view, fit, scene), [view, fit, scene]);
  return (
    <Hud>
      <GateCamera path={path} motion={motion} />
      <Suspense fallback={null}>
        <GateLayers scene={scene} path={path} motion={motion} wind={wind} showWindMask={showWindMask} onReady={onReady} />
      </Suspense>
    </Hud>
  );
}
