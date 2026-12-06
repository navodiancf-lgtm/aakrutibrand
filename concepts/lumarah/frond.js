// Plays the palm-frond clip with a transparent background on any browser, iPhone included.
// The clip was keyed offline: the top half holds the colour (premultiplied), the bottom half the alpha mask.
// A tiny WebGL shader puts the two halves back together on a canvas.

const VERT = `attribute vec2 p; varying vec2 v;
void main(){ v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `precision mediump float; varying vec2 v; uniform sampler2D t;
void main(){
  vec3 c = texture2D(t, vec2(v.x, v.y * .5)).rgb;
  float a = texture2D(t, vec2(v.x, .5 + v.y * .5)).r;
  a = smoothstep(.04, .96, a);
  gl_FragColor = vec4(min(c, vec3(a)), a);
}`;

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ sources: [string, string][], still: boolean, lazy?: boolean }} opts
 *   lazy: fetch the clip only when the canvas comes near the screen
 * @returns {boolean} false when it cannot run (the caller hides the layer)
 */
export function keyedVideo(canvas, { sources, still, lazy = false }) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return false;

  const video = document.createElement("video");
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  // set before the sources go in: adding a <source> starts loading straight away
  video.preload = lazy ? "none" : "auto";
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  for (const [src, type] of sources) {
    if (!video.canPlayType(type)) continue;
    const s = document.createElement("source");
    s.src = src;
    s.type = type;
    video.appendChild(s);
  }
  if (!video.children.length) return false;
  // draw at the clip's own resolution (the colour half), so a sharper clip is not squeezed into a small canvas
  video.addEventListener("loadedmetadata", () => {
    const w = video.videoWidth;
    const h = video.videoHeight / 2;
    if (w && (canvas.width !== w || canvas.height !== h)) {
      canvas.width = w;
      canvas.height = h;
    }
  });
  const begin = () => {
    const go = () => {
      video.preload = "auto";
      video.load();
    };
    if (!lazy) return go();
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        go();
      },
      { rootMargin: "120% 0px" },
    );
    near.observe(canvas);
  };

  const sh = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.clearColor(0, 0, 0, 0);

  const draw = () => {
    if (video.readyState < 2) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    canvas.classList.add("is-live");
  };

  const fail = () => canvas.classList.add("is-off");
  video.addEventListener("error", fail, true);
  video.querySelectorAll("source").forEach((s) => s.addEventListener("error", () => s === video.lastElementChild && fail()));

  if (still) {
    // reduced motion: one frame, no movement
    video.addEventListener("loadeddata", () => (video.currentTime = 2), { once: true });
    video.addEventListener("seeked", draw);
    begin();
    return true;
  }

  let inView = true;
  let loopOn = false;
  // if autoplay is refused (low-power mode), show one still frame instead of nothing
  const stillFrame = () => (video.readyState >= 2 ? draw() : video.addEventListener("loadeddata", draw, { once: true }));
  const sync = () => (inView && !document.hidden ? video.play().catch(stillFrame) : video.pause());
  const tick = () => {
    if (!inView || video.paused) {
      loopOn = false;
      return;
    }
    draw();
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(tick);
    else requestAnimationFrame(tick);
  };
  const start = () => {
    if (loopOn) return;
    loopOn = true;
    tick();
  };
  video.addEventListener("playing", start);
  new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    sync();
  }).observe(canvas);
  document.addEventListener("visibilitychange", sync);
  begin();
  return true;
}
