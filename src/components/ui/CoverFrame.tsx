// Fills its parent with a box of a picture's shape, like object-fit: cover, centred across on a focus point.
import type { ReactNode } from "react";

type CoverFrameProps = {
  /** The picture's shape (any units). */
  aspectWidth: number;
  aspectHeight: number;
  /** The column kept in the middle of the screen, as a share (0 to 1) of the picture's width. */
  focusX: number;
  /**
   * Up and down, the picture shows from its top edge whenever the screen allows (so its sky is never cut), but
   * the row `keepBottom` (a share of its height, e.g. the foot of the gate) is always kept on screen.
   */
  keepBottom: number;
  children: ReactNode;
};

// Pure CSS, so the first paint is already right on every screen. The box is a container, so children can size
// themselves in "cqw" (a share of the picture's width) and scale with it.
export function CoverFrame({ aspectWidth, aspectHeight, focusX, keepBottom, children }: CoverFrameProps) {
  const ratio = aspectHeight / aspectWidth;
  const width = `max(100cqw, calc(100cqh / ${ratio}))`;
  const height = `calc(${width} * ${ratio})`;
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ containerType: "size" }}>
      <div
        className="@container absolute"
        style={{
          width,
          height,
          left: `clamp(calc(100cqw - ${width}), calc(50cqw - ${focusX} * ${width}), 0px)`,
          top: `clamp(calc(100cqh - ${height}), calc(100cqh - ${keepBottom} * ${height}), 0px)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
