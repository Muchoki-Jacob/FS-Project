// Turns shapes measured in image pixels into flat 3D geometry that shows exactly those pixels of the image.
// World units are image pixels: the image's centre sits at the origin, with y pointing up.
import { Shape, ShapeGeometry, type BufferGeometry } from "three";
import type { ImagePoint } from "@/types/gate";
import type { Vec3 } from "@/types/scene";

export type ImageSize = { readonly width: number; readonly height: number };

/** Where an image pixel lands in the world, when the whole image is a plane centred on the origin. */
export function imageToWorld([x, y]: ImagePoint, size: ImageSize): Vec3 {
  return [x - size.width / 2, size.height / 2 - y, 0];
}

/**
 * A flat polygon cut from the image. `pivot` (an image point) becomes the geometry's origin, so a door
 * can be placed at its hinge and turned around it. Its texture coordinates map back to the same pixels.
 */
export function imagePolygonGeometry(outline: readonly ImagePoint[], size: ImageSize, pivot: ImagePoint): BufferGeometry {
  const [pivotX, pivotY] = imageToWorld(pivot, size);
  const shape = new Shape();
  outline.forEach((point, index) => {
    const [x, y] = imageToWorld(point, size);
    if (index === 0) shape.moveTo(x - pivotX, y - pivotY);
    else shape.lineTo(x - pivotX, y - pivotY);
  });
  shape.closePath();

  const geometry = new ShapeGeometry(shape);
  const positions = geometry.getAttribute("position");
  const uvs = geometry.getAttribute("uv");
  for (let i = 0; i < positions.count; i += 1) {
    const worldX = positions.getX(i) + pivotX;
    const worldY = positions.getY(i) + pivotY;
    uvs.setXY(i, worldX / size.width + 0.5, worldY / size.height + 0.5);
  }
  uvs.needsUpdate = true;
  return geometry;
}
