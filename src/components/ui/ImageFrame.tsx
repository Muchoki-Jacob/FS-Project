// A fixed layer laid exactly over a picture fitted to the screen, so text and buttons can sit on spots in the picture.
import type { ReactNode } from "react";
import type { ImageFit } from "@/types/gate";

type ImageFrameProps = {
  fit: ImageFit;
  imageWidth: number;
  imageHeight: number;
  children: ReactNode;
};

// A container, so children can size themselves in "cqw" (a share of the picture's on-screen width)
// and scale together with it.
export function ImageFrame({ fit, imageWidth, imageHeight, children }: ImageFrameProps) {
  return (
    <div
      className="@container pointer-events-none fixed z-10"
      style={{ left: fit.left, top: fit.top, width: imageWidth * fit.scale, height: imageHeight * fit.scale }}
    >
      {children}
    </div>
  );
}
