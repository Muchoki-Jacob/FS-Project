// Reads a design token (CSS variable) at runtime, so 3D materials use the same colours as tokens.css.

export function readCssToken(name: `--${string}`): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
