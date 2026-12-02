// Placeholder 3D object that proves the canvas renders. Replaced by real scene objects in Phase 3.
import { readCssToken } from "@/lib/readCssToken";

const KNOT_RADIUS = 1;
const KNOT_TUBE = 0.3;
const KNOT_TUBULAR_SEGMENTS = 128;
const KNOT_RADIAL_SEGMENTS = 16;
const TILT: [number, number, number] = [0.4, 0.6, 0];

export function PlaceholderObject() {
  const color = readCssToken("--color-sunset-orange");

  return (
    <mesh rotation={TILT}>
      <torusKnotGeometry
        args={[KNOT_RADIUS, KNOT_TUBE, KNOT_TUBULAR_SEGMENTS, KNOT_RADIAL_SEGMENTS]}
      />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
