// Reads a design token (CSS variable) at runtime, so 3D materials use the same colours as tokens.css.
import type { CssToken } from "@/types/scene";

export function readCssToken(name: CssToken): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
