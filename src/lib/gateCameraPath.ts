// Works out where the gate camera stands at the gate, inside the grounds and after "Walk In", and where the
// grounds picture stands behind the doorway, so the gate and the grounds behave as one level space.
// World units are gate-image pixels (see imageGeometry.ts); y is up and the camera always looks straight ahead (-z).
import type { GateCameraPath, GateSceneData, ImageFit } from "@/types/gate";
import type { Vec3 } from "@/types/scene";
import { imageToWorld } from "./imageGeometry";
import { visibleCentre, type ViewSize } from "./imageFit";

/** A narrow lens keeps the doors' swing natural without strong wide-angle stretching. */
const FIELD_OF_VIEW_DEGREES = 30;
/** How many points along the travel are checked to be sure the grounds always cover what is seen. */
const PATH_SAMPLES = 200;

type Bounds = { left: number; right: number; bottom: number; top: number };

const union = (a: Bounds, b: Bounds): Bounds => ({
  left: Math.min(a.left, b.left),
  right: Math.max(a.right, b.right),
  bottom: Math.min(a.bottom, b.bottom),
  top: Math.max(a.top, b.top),
});

const overlap = (a: Bounds, b: Bounds): Bounds => ({
  left: Math.max(a.left, b.left),
  right: Math.min(a.right, b.right),
  bottom: Math.max(a.bottom, b.bottom),
  top: Math.min(a.top, b.top),
});

export function gateCameraPath(view: ViewSize, fit: ImageFit, scene: GateSceneData): GateCameraPath {
  const size = { width: scene.imageWidth, height: scene.imageHeight };
  const halfViewTan = Math.tan((FIELD_OF_VIEW_DEGREES * Math.PI) / 360);
  const viewAspect = view.width / view.height;

  // At the gate: far enough back that the screen shows exactly the fitted part of the picture.
  const visible = visibleCentre(view, fit);
  const restDistance = visible.height / 2 / halfViewTan;
  const [fittedX, fittedY] = imageToWorld(visible.centre, size);
  const depth = scene.groundsDepth * restDistance;

  // The eye level: through the middle of the doorway, at the height of the horizon, for the whole sequence.
  // The camera only ever moves along z, so nothing can rise or sink on screen.
  const [eyeX] = imageToWorld(scene.doorwayCentre, size);
  const [, eyeY] = imageToWorld([0, scene.gateHorizonY], size);
  const rest: Vec3 = [eyeX, eyeY, restDistance];
  const insideZ = -depth * scene.insidePastGate;
  const inside: Vec3 = [eyeX, eyeY, insideZ];
  const walked: Vec3 = [eyeX, eyeY, insideZ + (-depth - insideZ) * scene.walkInShare];

  // The picture is framed as fitted by shifting the lens, not the camera: the line of sight stays on the horizon.
  const shareY = (fittedY - eyeY) / visible.height;
  const shareX = (fittedX - eyeX) / (visible.height * viewAspect);

  // What a camera at distance `z` from the gate sees on the grounds' plane: the part of the doorway
  // opening before it has passed through the gate, the whole view after.
  const doorway = scene.doorwayOutline.map((point) => imageToWorld(point, size));
  const seenFrom = (z: number): Bounds => {
    const reach = z + depth;
    const fullHeight = 2 * reach * halfViewTan;
    const [centreX, centreY] = [eyeX + shareX * fullHeight * viewAspect, eyeY + shareY * fullHeight];
    const frustum = {
      left: centreX - (fullHeight * viewAspect) / 2,
      right: centreX + (fullHeight * viewAspect) / 2,
      bottom: centreY - fullHeight / 2,
      top: centreY + fullHeight / 2,
    };
    if (z <= 0) return frustum;
    const spread = reach / z;
    const xs = doorway.map(([x]) => eyeX + (x - eyeX) * spread);
    const ys = doorway.map(([, y]) => eyeY + (y - eyeY) * spread);
    return overlap(frustum, { left: Math.min(...xs), right: Math.max(...xs), bottom: Math.min(...ys), top: Math.max(...ys) });
  };

  // Everything seen anywhere along the travel. Walking on only narrows the view about the same point.
  let seen = seenFrom(restDistance);
  for (let i = 1; i <= PATH_SAMPLES; i++) seen = union(seen, seenFrom(restDistance + ((insideZ - restDistance) * i) / PATH_SAMPLES));

  // The grounds' horizon row sits on the eye level and their centre column on the doorway's column. The
  // picture is then made just big enough to cover everything seen (like CSS "cover"), never stretched.
  const spreadAtRest = (restDistance + depth) / restDistance;
  const anchorX = eyeX;
  const anchorY = eyeY - scene.groundsAlignment.offsetY * spreadAtRest;
  const { width: pictureWidth, height: pictureHeight, horizonY, axisX } = scene.grounds;
  const aspect = pictureWidth / pictureHeight;
  const axisShare = axisX / pictureWidth;
  const horizonShare = horizonY / pictureHeight;
  const widthNeeded = Math.max(
    (anchorX - seen.left) / axisShare,
    (seen.right - anchorX) / (1 - axisShare),
    ((seen.top - anchorY) / horizonShare) * aspect,
    ((anchorY - seen.bottom) / (1 - horizonShare)) * aspect,
  );
  const width = widthNeeded * scene.groundsMargin * scene.groundsAlignment.scale;
  const height = width / aspect;
  const centre: Vec3 = [anchorX + (0.5 - axisShare) * width, anchorY + (horizonShare - 0.5) * height, -depth];

  return {
    fieldOfViewDegrees: FIELD_OF_VIEW_DEGREES,
    rest,
    inside,
    walked,
    lensShift: { x: shareX, y: shareY },
    grounds: { centre, width, height },
  };
}
