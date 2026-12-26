// The outlines of the gate's ticket card, as SVG paths: the paper with its scalloped ends, and the sun rays printed on it.

type Paper = {
  width: number;
  height: number;
  /** Radius of the round bite in the middle of each end. */
  bite: number;
  /** Small scallops above and below that bite. */
  scallops: number;
};

/** The whole ticket: straight top and bottom; each end scalloped, with a round bite in its middle. */
export function ticketPath({ width, height, bite, scallops }: Paper): string {
  const size = (height / 2 - bite) / scallops;
  const down = `a${size / 2} ${size / 2} 0 0 0 0 ${size} `.repeat(scallops);
  const up = `a${size / 2} ${size / 2} 0 0 0 0 ${-size} `.repeat(scallops);
  return `M0 0 H${width} ${down}a${bite} ${bite} 0 0 0 0 ${bite * 2} ${down}H0 ${up}a${bite} ${bite} 0 0 0 0 ${-bite * 2} ${up}Z`;
}

/** Every other ray of a sunburst around (x, y), long enough to run off the paper. */
export function raysPath(x: number, y: number, rays: number, length: number): string {
  const slice = Math.PI / rays;
  const point = (angle: number) => `${(x + Math.cos(angle) * length).toFixed(1)} ${(y + Math.sin(angle) * length).toFixed(1)}`;
  return Array.from({ length: rays }, (_, ray) => `M${x} ${y} L${point(ray * 2 * slice)} L${point((ray * 2 + 1) * slice)} Z`).join(" ");
}

/** A five-pointed star centred on (0, 0). */
export function starPath(radius: number): string {
  const inner = radius * 0.42;
  const points = Array.from({ length: 10 }, (_, i) => {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const reach = i % 2 === 0 ? radius : inner;
    return `${(Math.cos(angle) * reach).toFixed(1)} ${(Math.sin(angle) * reach).toFixed(1)}`;
  });
  return `M${points.join(" L")} Z`;
}
