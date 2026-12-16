// Palm sway: the palms above the gate's wall tilt left and right in the wind, each at its own pace and starting point,
// easing at each end (a sine), with a light sideways flutter in the fronds.
import { bindCoveringTriangle, createProgram, drawCoveringTriangle } from "@/lib/glProgram";
import type { PalmGroup } from "@/types/gate";
import { smoothstep } from "./easing";
import { MAX_PALMS, PALM_FRAGMENT_SHADER, PALM_VERTEX_SHADER } from "./palmSwayShader";

const MS_PER_SECOND = 1000;
const DEGREES_TO_RADIANS = Math.PI / 180;
const FULL_TURN = 2 * Math.PI;
/** The flutter's size, as a share of the tree's lean: slight, so the sway itself reads clearly. */
const FLUTTER_SHARE = 0.15;
/** The wind rises over this long when the sway starts, so the still picture never jumps. */
const WIND_RISE_SECONDS = 1.5;

type Uniforms = Record<"time" | "lean" | "flutter", WebGLUniformLocation | null>;

// Hands the measurements to the program once; only the time and the leans change from frame to frame.
function setUp(gl: WebGL2RenderingContext, program: WebGLProgram, group: PalmGroup, picture: ImageBitmap): Uniforms {
  const at = (name: string) => gl.getUniformLocation(program, name);
  const palms = group.palms.slice(0, MAX_PALMS);
  gl.uniform2f(at("uBoxOrigin"), group.box.x, group.box.y);
  gl.uniform2f(at("uBoxSize"), group.box.width, group.box.height);
  gl.uniform1i(at("uCount"), palms.length);
  gl.uniform2fv(at("uBase"), palms.flatMap((palm) => palm.base));
  gl.uniform1fv(at("uHeight"), palms.map((palm) => palm.base[1] - palm.topY));
  gl.uniform2fv(at("uMaskCentre"), palms.flatMap((palm) => palm.maskCentre));
  gl.uniform2fv(at("uMaskRadius"), palms.flatMap((palm) => palm.maskRadius));
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
  bindCoveringTriangle(gl, program, "aCorner");
  return { time: at("uTime"), lean: at("uLean"), flutter: at("uFlutter") };
}

/** Each tree's lean now (radians): a slow to-and-fro, at its own period and starting point. */
function leansAt(group: PalmGroup, seconds: number, wind: number): number[] {
  return group.palms
    .slice(0, MAX_PALMS)
    .map((palm) => wind * palm.amplitudeDegrees * DEGREES_TO_RADIANS * Math.sin(FULL_TURN * (seconds / palm.periodSeconds + palm.phase)));
}

/**
 * Starts bending the palms of `group` on `canvas` (which covers the group's box of the picture at `src`) and
 * returns a function that stops it. Without WebGL2 the canvas stays see-through and the still picture shows.
 */
export function startPalmSway(canvas: HTMLCanvasElement, src: string, group: PalmGroup): () => void {
  let frame = 0;
  let stopped = false;
  const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false });
  if (!gl) return () => undefined;
  const { x, y, width, height } = group.box;
  canvas.width = width;
  canvas.height = height;
  // The context was made at the canvas's default size; draw over the whole of its new one.
  gl.viewport(0, 0, width, height);

  const picture = new Image();
  picture.src = src;
  picture
    .decode()
    .then(() => createImageBitmap(picture, x, y, width, height))
    .then((bitmap) => {
      const program = stopped ? null : createProgram(gl, PALM_VERTEX_SHADER, PALM_FRAGMENT_SHADER);
      if (!program) return;
      const uniforms = setUp(gl, program, group, bitmap);
      const amplitudes = group.palms.slice(0, MAX_PALMS).map((palm) => palm.amplitudeDegrees * DEGREES_TO_RADIANS);
      const start = performance.now();
      const draw = (now: number) => {
        const seconds = (now - start) / MS_PER_SECOND;
        const wind = smoothstep(Math.min(seconds / WIND_RISE_SECONDS, 1));
        gl.uniform1f(uniforms.time, seconds);
        gl.uniform1fv(uniforms.lean, leansAt(group, seconds, wind));
        gl.uniform1fv(uniforms.flutter, amplitudes.map((amplitude) => wind * amplitude * FLUTTER_SHARE));
        gl.clear(gl.COLOR_BUFFER_BIT);
        drawCoveringTriangle(gl);
        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    })
    .catch(() => undefined);

  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    // Back to see-through, so the still picture underneath shows again.
    gl.clear(gl.COLOR_BUFFER_BIT);
  };
}
