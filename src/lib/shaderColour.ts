// Reads a colour token as plain sRGB numbers for a custom shader, which draws them without any colour conversion.
import { Color, SRGBColorSpace, Vector3, type RGB } from "three";
import type { CssToken } from "@/types/scene";
import { readCssToken } from "./readCssToken";

export function tokenForShader(name: CssToken): Vector3 {
  const srgb: RGB = { r: 0, g: 0, b: 0 };
  new Color(readCssToken(name)).getRGB(srgb, SRGBColorSpace);
  return new Vector3(srgb.r, srgb.g, srgb.b);
}
