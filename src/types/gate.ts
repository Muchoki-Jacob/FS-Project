// Shared shapes for the landing gate: picture measurements, where live text sits, and the stage's moving parts.

/** A point in a picture, in source-image pixels from its top-left corner: [x, y]. */
export type ImagePoint = readonly [x: number, y: number];

export type GateImage = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
};

/** The round doorway (the doors' outer edge), an ellipse in gate-closed pixels. */
export type Doorway = {
  readonly centre: ImagePoint;
  readonly radius: ImagePoint;
  /** The x of the straight seam where the two doors meet. */
  readonly seamX: number;
};

/**
 * How garden-open lines up with gate-closed. Both show the same gate; garden-open is framed closer:
 * gardenPixel = scale * (closedPixel - doorway.centre) + doorway.centre + offset.
 */
export type GardenAlignment = {
  readonly scale: number;
  readonly offset: ImagePoint;
};

/** Where a piece of live text or a button sits over the gate picture (gate-closed pixels). */
export type ImageAnchor = {
  readonly centre: ImagePoint;
  /** Size in source-image pixels; the live element scales with the picture. */
  readonly width?: number;
  readonly height?: number;
  readonly fontSize: number;
};

/** A patch of distant foliage or bunting in garden-open that sways in the wind (garden-open pixels). */
export type SwayRegion = {
  readonly name: string;
  readonly centre: ImagePoint;
  readonly radius: ImagePoint;
  /** Largest sideways movement, in garden-open pixels. */
  readonly amplitude: number;
  /** One full sway, in seconds. */
  readonly periodSeconds: number;
};

/** A box in source-image pixels: its top-left corner and size. */
export type ImageBox = { readonly x: number; readonly y: number; readonly width: number; readonly height: number };

/** One palm tree in gate-closed that sways in the wind, bending from the foot of its trunk (gate-closed pixels). */
export type PalmSway = {
  readonly name: string;
  /** The foot of the trunk, where it meets the wall top: the pivot. It never moves. */
  readonly base: ImagePoint;
  /** The height of the crown's top: the bend grows from nothing at the base to its full size here. */
  readonly topY: number;
  /** A soft oval around the whole tree, fronds included. Nothing outside it moves. */
  readonly maskCentre: ImagePoint;
  readonly maskRadius: ImagePoint;
  /** Largest lean each way, in degrees. */
  readonly amplitudeDegrees: number;
  /** One full sway (there and back), in seconds. */
  readonly periodSeconds: number;
  /** Where in its sway this tree starts (share of a period), so no two trees move in step. */
  readonly phase: number;
};

/** Palms that are drawn together: the box of gate-closed that holds them, and the trees in it. */
export type PalmGroup = { readonly name: string; readonly box: ImageBox; readonly palms: readonly PalmSway[] };

export type DoorSide = "left" | "right";

/**
 * The stage's moving parts, named in their `data-gate-part` attribute so the gate timeline can find them inside the
 * gate layer: the whole stage ("camera": scaling it is the camera moving), each door half ("door": it turns), its
 * face and edge ("leaf": they fade) and the shade that darkens it as it turns away, the garden behind the doorway ("garden"), its foliage patches ("sway", in the order of the
 * sway regions), the palm trees' canvases ("palms", in the order of the palm groups) and the colour around the
 * picture ("surround", seen where a narrow phone's camera pulls back past its edges). With reduced motion the gate fades
 * to a still of the garden instead ("garden-still"). "layer" is the whole landing view, which the walk-in moves as its camera.
 */
export type GatePart =
  | "camera" | `${DoorSide}-door` | `${DoorSide}-leaf` | `${DoorSide}-shade` | "garden" | "garden-still" | "sway" | "palms" | "surround" | "layer";
