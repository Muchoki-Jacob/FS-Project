// Small WebGL2 helpers: compile a shader program, and draw one triangle that covers the whole canvas.

function compile(gl: WebGL2RenderingContext, type: GLenum, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  console.warn(gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
  return null;
}

/** Builds and uses a program, or returns null (the caller then simply draws nothing). */
export function createProgram(gl: WebGL2RenderingContext, vertexSource: string, fragmentSource: string): WebGLProgram | null {
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  return program;
}

// A triangle twice the canvas's size, so the canvas is covered by one shape with no seam down the middle.
const COVERING_TRIANGLE = new Float32Array([-1, -1, 3, -1, -1, 3]);
const CORNERS_PER_TRIANGLE = 3;
const VALUES_PER_CORNER = 2;

/** Feeds the covering triangle to the program's `attribute` (a vec2 of clip-space corners). */
export function bindCoveringTriangle(gl: WebGL2RenderingContext, program: WebGLProgram, attribute: string): void {
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, COVERING_TRIANGLE, gl.STATIC_DRAW);
  const location = gl.getAttribLocation(program, attribute);
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, VALUES_PER_CORNER, gl.FLOAT, false, 0, 0);
}

export function drawCoveringTriangle(gl: WebGL2RenderingContext): void {
  gl.drawArrays(gl.TRIANGLES, 0, CORNERS_PER_TRIANGLE);
}
