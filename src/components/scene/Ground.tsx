// Ground: a large flat lawn of soft garden green under the whole outdoor cinema.
import { readCssToken } from "@/lib/readCssToken";

const GROUND_SIZE = 200;
const FLAT: [number, number, number] = [-Math.PI / 2, 0, 0];

export function Ground() {
  return (
    <mesh rotation={FLAT}>
      <planeGeometry args={[GROUND_SIZE, GROUND_SIZE]} />
      <meshStandardMaterial color={readCssToken("--color-grass")} />
    </mesh>
  );
}
