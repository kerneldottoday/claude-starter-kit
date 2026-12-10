import { buildCrystal, FLOATS_PER_VERTEX, VERTICES_PER_SHARD } from "./geometry";
import { multiply, perspective, translation } from "./mat4";
import { shardMatrix, type View } from "./pose";

const VERTEX = `#version 300 es
in vec3 aPosition;
in vec3 aNormal;
in vec3 aEdge;
uniform mat4 uModel;
uniform mat4 uViewProjection;
out vec3 vWorld;
out vec3 vLocal;
out vec3 vNormal;
out vec3 vEdge;
void main() {
  vec4 world = uModel * vec4(aPosition, 1.0);
  vWorld = world.xyz;
  vLocal = aPosition;
  vNormal = mat3(uModel) * aNormal;
  vEdge = aEdge;
  gl_Position = uViewProjection * world;
}`;

/** Flat facets, a pink → violet → blue sheen that depends on where the facet looks, bright bevelled edges, a little grain. */
const FRAGMENT = `#version 300 es
precision highp float;
in vec3 vWorld;
in vec3 vLocal;
in vec3 vNormal;
in vec3 vEdge;
uniform vec3 uEye;
uniform float uTime;
out vec4 color;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uEye - vWorld);
  float facing = max(dot(n, v), 0.0);
  float rim = pow(1.0 - facing, 2.5);
  float t = dot(n, vec3(0.42, 0.61, 0.27)) + vLocal.y * 0.38 + vLocal.x * 0.21 + uTime * 0.04;
  vec3 pink = vec3(1.0, 0.24, 0.5);
  vec3 violet = vec3(0.47, 0.26, 1.0);
  vec3 blue = vec3(0.13, 0.36, 1.0);
  vec3 ice = vec3(0.82, 0.93, 1.0);
  vec3 blush = vec3(1.0, 0.72, 0.84);
  vec3 c = mix(pink, violet, 0.5 + 0.5 * sin(t * 4.2));
  c = mix(c, blue, (0.5 + 0.5 * sin(t * 2.7 + 1.9)) * 0.55);
  float light = max(dot(n, normalize(vec3(-0.45, 0.8, 0.55))), 0.0);
  c *= 0.64 + 0.7 * light;
  c = mix(c, ice, rim * 0.75);
  c += blush * pow(light, 6.0) * 0.35;
  vec3 width = max(fwidth(vEdge), vec3(0.00001));
  vec3 inside = smoothstep(vec3(0.0), width * 1.6, vEdge);
  float line = 1.0 - min(inside.x, min(inside.y, inside.z));
  float bevel = 1.0 - smoothstep(0.0, 0.09, min(vEdge.x, min(vEdge.y, vEdge.z)));
  c += blush * bevel * 0.22;
  c = mix(c, vec3(1.0, 0.93, 0.97), line * 0.85);
  c += (hash(gl_FragCoord.xy) - 0.5) * 0.045;
  color = vec4(c, 1.0);
}`;

const FOV = (35 * Math.PI) / 180;
const CAMERA_DISTANCE = 6;
const MAX_PIXEL_RATIO = 2;
const ATTRIBUTES = ["aPosition", "aNormal", "aEdge"] as const;

export interface Scene {
  /** progress: 0 = shards apart, 1 = one crystal. */
  readonly render: (progress: number, seconds: number) => void;
  readonly dispose: () => void;
}

function compile(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

function link(gl: WebGL2RenderingContext): WebGLProgram | null {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  ATTRIBUTES.forEach((name, i) => gl.bindAttribLocation(program, i, name));
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Makes the drawing buffer match the size on screen. Returns width / height. */
function fit(gl: WebGL2RenderingContext, canvas: HTMLCanvasElement): number {
  const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
  const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
  const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
  }
  return width / height;
}

/** Returns null when the browser cannot draw it: the page then keeps its flat logo. */
export function createScene(canvas: HTMLCanvasElement): Scene | null {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  const program = gl ? link(gl) : null;
  const buffer = gl ? gl.createBuffer() : null;
  if (!gl || !program || !buffer) return null;

  const shards = buildCrystal();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(shards.flatMap((s) => s.vertices)), gl.STATIC_DRAW);
  const stride = FLOATS_PER_VERTEX * 4;
  ATTRIBUTES.forEach((_, i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 3, gl.FLOAT, false, stride, i * 12);
  });
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.clearColor(0, 0, 0, 0);

  const uModel = gl.getUniformLocation(program, "uModel");
  const uViewProjection = gl.getUniformLocation(program, "uViewProjection");
  const uTime = gl.getUniformLocation(program, "uTime");
  gl.uniform3f(gl.getUniformLocation(program, "uEye"), 0, 0, CAMERA_DISTANCE);
  const camera = translation([0, 0, -CAMERA_DISTANCE]);

  const render = (progress: number, seconds: number) => {
    const aspect = fit(gl, canvas);
    const halfHeight = Math.tan(FOV / 2) * CAMERA_DISTANCE;
    const view: View = { halfWidth: halfHeight * aspect, halfHeight, distance: CAMERA_DISTANCE };
    gl.uniformMatrix4fv(uViewProjection, false, new Float32Array(multiply(perspective(FOV, aspect, 0.1, 40), camera)));
    gl.uniform1f(uTime, seconds);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    shards.forEach((shard, i) => {
      gl.uniformMatrix4fv(uModel, false, new Float32Array(shardMatrix(i, shard.center, progress, seconds, view)));
      gl.drawArrays(gl.TRIANGLES, i * VERTICES_PER_SHARD, VERTICES_PER_SHARD);
    });
  };

  const dispose = () => {
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };

  return { render, dispose };
}
