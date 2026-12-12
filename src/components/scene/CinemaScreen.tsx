// Cinema screen: a large placeholder screen on two posts that glows as it lights up.
import { readCssToken } from "@/lib/readCssToken";
import { SCREEN_CENTRE_Y, SCREEN_Z } from "@/lib/worldLayout";

const SCREEN_WIDTH = 14;
const SCREEN_HEIGHT = (SCREEN_WIDTH * 9) / 16;
const FRAME_BORDER = 0.4;
const FRAME_DEPTH = 0.3;
const POST_WIDTH = 0.4;
const MAX_GLOW_INTENSITY = 1.2;
// Lifts the screen just in front of the frame's face; sharing the same plane makes them flicker.
const SCREEN_IN_FRONT_OF_FRAME = 0.02;

type CinemaScreenProps = {
  /** 0 = dark, 1 = fully lit. */
  glow: number;
};

export function CinemaScreen({ glow }: CinemaScreenProps) {
  const frameColor = readCssToken("--color-ink");
  const darkColor = readCssToken("--color-night");
  const lightColor = readCssToken("--color-cream");
  const postHeight = SCREEN_CENTRE_Y - SCREEN_HEIGHT / 2;
  const postX = SCREEN_WIDTH / 2 - POST_WIDTH;

  return (
    <group position={[0, 0, SCREEN_Z]}>
      <mesh position={[0, SCREEN_CENTRE_Y, -FRAME_DEPTH / 2]}>
        <boxGeometry
          args={[SCREEN_WIDTH + FRAME_BORDER * 2, SCREEN_HEIGHT + FRAME_BORDER * 2, FRAME_DEPTH]}
        />
        <meshStandardMaterial color={frameColor} />
      </mesh>
      <mesh position={[0, SCREEN_CENTRE_Y, SCREEN_IN_FRONT_OF_FRAME]}>
        <planeGeometry args={[SCREEN_WIDTH, SCREEN_HEIGHT]} />
        <meshStandardMaterial
          color={darkColor}
          emissive={lightColor}
          emissiveIntensity={glow * MAX_GLOW_INTENSITY}
        />
      </mesh>
      {[-postX, postX].map((x) => (
        <mesh key={x} position={[x, postHeight / 2, -FRAME_DEPTH]}>
          <boxGeometry args={[POST_WIDTH, postHeight, POST_WIDTH]} />
          <meshStandardMaterial color={frameColor} />
        </mesh>
      ))}
    </group>
  );
}
