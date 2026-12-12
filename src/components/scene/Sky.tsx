// Sky: the scene background colour, blended along a ramp of colour tokens (e.g. gold to dusk).
import { Color } from "three";
import { readCssToken } from "@/lib/readCssToken";
import type { CssToken } from "@/types/scene";

type SkyProps = {
  /** Colour tokens in order, at least two. */
  stops: readonly CssToken[];
  /** 0 = first stop, 1 = last stop. */
  mix: number;
};

function blendStops(stops: readonly CssToken[], mix: number): Color {
  const lastIndex = stops.length - 1;
  const position = Math.min(Math.max(mix, 0), 1) * lastIndex;
  const fromIndex = Math.min(Math.floor(position), lastIndex - 1);
  const from = new Color(readCssToken(stops[fromIndex]));
  const to = new Color(readCssToken(stops[fromIndex + 1]));
  return from.lerp(to, position - fromIndex);
}

export function Sky({ stops, mix }: SkyProps) {
  return <color attach="background" args={[blendStops(stops, mix)]} />;
}
