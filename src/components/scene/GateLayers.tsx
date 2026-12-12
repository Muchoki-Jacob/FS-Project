// Gate layers: loads the gate and grounds pictures and stacks the grounds, the gate picture and the two doors.
import { useEffect, useMemo } from "react";
import { useTexture } from "@react-three/drei";
import { NoColorSpace, type Texture } from "three";
import type { GateCameraPath, GateMotion, GateSceneData, WindDriver } from "@/types/gate";
import { GateBackdrop } from "./GateBackdrop";
import { GateDoorLayer } from "./GateDoorLayer";
import { GroundsPlate } from "./GroundsPlate";

type GateLayersProps = {
  scene: GateSceneData;
  path: GateCameraPath;
  motion: GateMotion;
  wind: WindDriver;
  showWindMask: boolean;
  /** Called once the pictures are loaded and drawn, so the page can hide its plain-image stand-in. */
  onReady: () => void;
};

// The shaders draw stored colours unchanged, so textures must not be colour-converted on the way in.
function keepRawColours(textures: Texture | Texture[]): void {
  (Array.isArray(textures) ? textures : [textures]).forEach((texture) => {
    texture.colorSpace = NoColorSpace;
  });
}

export function GateLayers({ scene, path, motion, wind, showWindMask, onReady }: GateLayersProps) {
  const [image, grounds] = useTexture([scene.imageSrc, scene.grounds.src], keepRawColours);
  const size = useMemo(() => ({ width: scene.imageWidth, height: scene.imageHeight }), [scene.imageWidth, scene.imageHeight]);

  useEffect(() => onReady(), [onReady]);

  return (
    <>
      <GroundsPlate image={grounds} placement={path.grounds} motion={motion} />
      <GateBackdrop
        image={image}
        width={size.width}
        height={size.height}
        doorwayOutline={scene.doorwayOutline}
        wind={wind}
        motion={motion}
        showWindMask={showWindMask}
      />
      {scene.doors.map((door) => (
        <GateDoorLayer key={door.side} image={image} size={size} door={door} motion={motion} />
      ))}
    </>
  );
}
