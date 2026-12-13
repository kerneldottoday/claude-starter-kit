// Copied for Startite from Yankel's linefield kit (ORDAN demo); only change: typed uniform lookups.
// Turns a small grayscale "source" canvas into the vertical-line halftone look:
// each column is a line whose width follows the brightness, stepped in small
// vertical blocks. Every <LineCanvas> owns a WebGL context and draws straight to
// the screen (copying a shared WebGL canvas into 2D canvases costs ~3 ms per draw
// in Firefox). Browsers cap live contexts at ~16, so contexts of canvases that
// left the viewport are released, least recently used first, and restored on return.

export type LineUniforms = {
  fg: readonly [number, number, number]; // 0..1 rgb
  cell: readonly [number, number]; // css px
  reveal: number; // 0..1, columns grow in from the ragged edges
  edgeTop: number; // 0..1 ragged dissolve depth at the top
  edgeBottom: number; // 0..1 at the bottom
  gamma: number;
  time: number;
};

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision mediump float;
uniform sampler2D uSrc;
uniform vec2 uRes;
uniform vec2 uCell;
uniform vec3 uFg;
uniform float uReveal;
uniform float uEdgeTop;
uniform float uEdgeBottom;
uniform float uGamma;
uniform float uTime;

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 cell = floor(px / uCell);
  vec2 uv = (cell + 0.5) * uCell / uRes;
  float lum = pow(texture2D(uSrc, uv).r, uGamma);

  float col = hash(cell.x + 1.0);
  float topCut = uEdgeTop * (0.25 + 0.75 * col);
  float botCut = uEdgeBottom * (0.25 + 0.75 * hash(cell.x + 7.0));
  float hide = 1.0 - uReveal;
  float visible = step(topCut + hide * (1.0 - topCut) * col, uv.y)
                * step(uv.y, 1.0 - botCut - hide * (1.0 - botCut) * (1.0 - col));

  float local = fract(px.x / uCell.x);
  float width = clamp(lum * 1.08, 0.0, 1.0);
  float line = step(abs(local - 0.5) * 2.0, width) * step(0.035, lum);
  float a = line * visible;
  gl_FragColor = vec4(uFg * a, a);
}`;

type Painter = {
  gl: WebGLRenderingContext | null;
  flat: CanvasRenderingContext2D | null; // no WebGL at all: plain image
  ext: WEBGL_lose_context | null;
  tex: WebGLTexture | null;
  loc: Record<string, WebGLUniformLocation | null>;
  ready: boolean;
  released: boolean; // we dropped it to stay under the context cap
  visible: boolean;
  lastUsed: number;
  asked: number; // when we last asked for the context back
  onRestore: (() => void) | null; // repaint hook, for canvases that do not animate
};

const MAX_LIVE = 10;
const painters = new Map<HTMLCanvasElement, Painter>();

function compile(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const s = gl.createShader(type);
  if (!s) throw new Error("shader");
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "compile");
  return s;
}

/** (Re)build program, quad and texture. Runs at creation and after every context restore. */
function setup(p: Painter): void {
  const gl = p.gl;
  if (!gl || gl.isContextLost()) return;
  try {
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    p.tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, p.tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const names = ["uSrc", "uRes", "uCell", "uFg", "uReveal", "uEdgeTop", "uEdgeBottom", "uGamma", "uTime"];
    p.loc = Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(prog, n)]));
    p.ready = true;
  } catch {
    p.ready = false;
  }
}

function liveCount(): number {
  let n = 0;
  painters.forEach((p) => { if (p.gl && !p.gl.isContextLost()) n += 1; });
  return n;
}

/** Drop the context of the off-screen canvas that was painted longest ago. */
function releaseOne(): void {
  let pick: Painter | null = null;
  painters.forEach((p) => {
    if (!p.gl || !p.ext || p.released || p.visible) return;
    if (!pick || p.lastUsed < pick.lastUsed) pick = p;
  });
  const chosen = pick as Painter | null;
  if (!chosen) return;
  chosen.released = true;
  chosen.ready = false;
  chosen.ext?.loseContext();
}

function askBack(p: Painter): void {
  if (!p.gl || !p.gl.isContextLost()) return;
  p.asked = performance.now();
  if (liveCount() >= MAX_LIVE) releaseOne();
  try { p.ext?.restoreContext(); } catch { /* a real GPU loss: the browser restores it itself */ }
}

function create(target: HTMLCanvasElement): Painter {
  if (liveCount() >= MAX_LIVE) releaseOne();
  const p: Painter = { gl: null, flat: null, ext: null, tex: null, loc: {}, ready: false, released: false, visible: true, lastUsed: 0, asked: 0, onRestore: null };
  const gl = target.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true, powerPreference: "low-power" });
  if (!gl) {
    p.flat = target.getContext("2d");
    return p;
  }
  p.gl = gl;
  p.ext = gl.getExtension("WEBGL_lose_context");
  target.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    p.ready = false;
    // taken away while on screen (the browser hit its own cap): ask for it back
    if (p.visible) window.setTimeout(() => askBack(p), 450);
  });
  target.addEventListener("webglcontextrestored", () => { p.released = false; setup(p); p.onRestore?.(); });
  if (gl.isContextLost()) p.released = true; else setup(p);
  return p;
}

/** Tell the engine whether a canvas is on screen, so it knows which contexts it may release. */
export function setVisible(target: HTMLCanvasElement, visible: boolean): void {
  const p = painters.get(target);
  if (p) p.visible = visible;
}

/** Called after a canvas got its context back, so a still image can be painted again. */
export function onRestore(target: HTMLCanvasElement, cb: () => void): void {
  const p = painters.get(target);
  if (p) p.onRestore = cb;
}

/** Free the context of a canvas that is going away. */
export function dispose(target: HTMLCanvasElement): void {
  const p = painters.get(target);
  if (!p) return;
  painters.delete(target);
  if (p.gl && !p.gl.isContextLost()) p.ext?.loseContext();
}

/** Draw `source` as lines into `target` (sized in device px). Returns false while its context is coming back. */
export function renderLines(source: HTMLCanvasElement, target: HTMLCanvasElement, u: LineUniforms, dpr: number): boolean {
  let p = painters.get(target);
  if (!p) { p = create(target); painters.set(target, p); }
  const now = performance.now();
  p.lastUsed = now;
  if (p.flat) {
    p.flat.clearRect(0, 0, target.width, target.height);
    p.flat.globalAlpha = 0.9;
    p.flat.drawImage(source, 0, 0, target.width, target.height);
    return true;
  }
  const gl = p.gl;
  if (!gl) return false;
  if (gl.isContextLost()) {
    // ask for it back (again if the first request came too early); "webglcontextrestored" rebuilds the program
    if (now - p.asked > 400) askBack(p);
    return false;
  }
  if (!p.ready) return false;
  gl.viewport(0, 0, target.width, target.height);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindTexture(gl.TEXTURE_2D, p.tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  const loc = p.loc;
  const at = (name: string): WebGLUniformLocation | null => loc[name] ?? null;
  gl.uniform1i(at("uSrc"), 0);
  gl.uniform2f(at("uRes"), target.width, target.height);
  gl.uniform2f(at("uCell"), u.cell[0] * dpr, u.cell[1] * dpr);
  gl.uniform3f(at("uFg"), u.fg[0], u.fg[1], u.fg[2]);
  gl.uniform1f(at("uReveal"), u.reveal);
  gl.uniform1f(at("uEdgeTop"), u.edgeTop);
  gl.uniform1f(at("uEdgeBottom"), u.edgeBottom);
  gl.uniform1f(at("uGamma"), u.gamma);
  gl.uniform1f(at("uTime"), u.time);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  return true;
}

export function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}
