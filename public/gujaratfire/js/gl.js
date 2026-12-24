/* Fire and extinguisher powder for the opening scene (WebGL, no library).
   The still photo of flames is pushed upwards with a two-phase flow; embers and the powder cloud are drawn in the same pass.
   GF.createStage(canvas, src)        -> layer behind the firefighter: fire, embers, powder
   GF.createStage(canvas, null)       -> layer in front of him: powder only, transparent
   Returns null without WebGL; site.js then shows the photo and a plain white sheet instead (.dust). */
(function () {
  'use strict';
  const GF = (window.GF = window.GF || {});
  GF.EDGE = [7.8, 4.1, 2.1, 0.3, 0, 1.1, 3.1, 5.2, 4.6, 0.7, -4.9].map((x) => x / 100);   // white edge of the business card at each tenth of its height, measured from the card

  const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';

  const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D T, N;      // flames photo, puff noise
uniform vec4 M;              // where the photo sits: offset.xy, scale.xy
uniform vec2 R;              // canvas size
uniform float t, heat, wide; // time, 1 = blaze .. 0 = out, landscape screen
uniform float lift;           // phone: the fire moves to the upper half for the business card
uniform float X, A, bank;    // powder: front position, raggedness, height of the settled bank
uniform float C[11];         // white edge of the business card, relative to the front
uniform vec4 J;              // jet: nozzle x, y, angle, strength
const vec3 WALL = vec3(.957, .961, .961);

float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}

/* ---------- fire ---------- */
#ifdef FIRE
vec3 S(vec2 u){u.x=1.-abs(1.-mod(abs(u.x),2.));u.y=abs(u.y-.004)+.004;return texture2D(T,vec2(u.x,1.-min(u.y,.996))).rgb;}
float spark(vec2 u,float s,float sp,float seed){
  u.y-=t*sp;u.x+=sin(u.y*3.+t*.7+seed)*.05;vec2 g=u*s,i=floor(g),f=fract(g)-.5;float r=h(i+seed);vec2 o=vec2(h(i+seed+1.7),h(i+seed+4.1))-.5;
  return step(.80,r)*smoothstep(.055*(.5+r),0.,length((f-o*.7)*vec2(1.,.62)))*(.55+.45*sin(t*7.+r*60.));}
vec3 fire(){
  float vy=v.y-lift*.46;vec2 u=(vec2(v.x,vy)-M.xy)*M.zw;
  float a=n(vec2(u.x*5.,u.y*3.1-t*.62))*.65+n(vec2(u.x*11.+7.,u.y*6.5-t*1.2))*.35,b=n(vec2(u.x*22.+3.,u.y*14.-t*2.3));
  vec2 w=vec2((a-.5)*.075+(b-.5)*.018,-.05-.13*a);
  float k=t*.55,P=fract(k),Q=fract(k+.5),m=abs(P-.5)*2.;
  vec3 c=mix(S(u+w*P),S(u+w*Q+vec2(.011,0.)),m);
  float l=max(c.r,c.g),fl=smoothstep(1.02-heat*1.12,1.34-heat*1.12,l+(a-.5)*.34+(1.-heat)*(.55-vy)*.9);
  float k2=mix(fl,1.,smoothstep(.86,1.,heat));
  c*=vec3(k2,k2*k2*mix(k2,1.,.4),k2*k2*k2);c*=.90+.16*n(vec2(t*2.2,3.));
  float dark=mix(smoothstep(.80,.40,vy+(a-.5)*.16),smoothstep(.24,.64,v.x+(a-.5)*.14),wide);c*=vec3(dark,dark*mix(dark,1.,.45),dark*dark);
  c+=vec3(.115,.09,.075)*n(vec2(u.x*2.4,u.y*2.-t*.22))*n(vec2(u.x*5.+4.,u.y*4.-t*.4))*smoothstep(1.,.35,heat)*(.6+v.y);
  float e=spark(u,9.,.16,1.)+spark(u,15.,.24,5.)*.8+spark(u,24.,.33,9.)*.55;
  c+=vec3(1.,.52,.16)*e*(.25+.95*heat)*(.35+.65*dark);
  return c+vec3(.05,.022,.01)*heat*(1.-v.y);}
#endif

/* ---------- powder ---------- */
float edge(float y){float f=clamp(y,0.,.999)*10.,r=0.;for(int i=0;i<10;i++){float k=f-float(i);if(k>=0.&&k<1.)r=mix(C[i],C[i+1],k*k*(3.-2.*k));}return r;}
float puff(vec2 q){
  vec2 d=vec2(t*.010,-t*.016);
  vec4 a=texture2D(N,q*.40+d);
  vec4 b=texture2D(N,q*.92+vec2(a.r,a.g)*.12+d*1.8);
  vec4 c=texture2D(N,q*2.1+vec2(b.g,a.r)*.10+d*2.6);
  return a.g*.46+a.r*.14+b.g*.24+c.r*.09+c.g*.07;}
vec4 powder(){
  float asp=R.x/R.y;vec2 q=vec2(v.x*asp,v.y)*mix(1.6,1.,wide);
  float p=puff(q),p2=puff(q+vec2(.020,.026));
  vec2 s=mix(vec2(v.y,v.x),vec2(v.x,1.-v.y),wide);                      // the card lies on its side on a phone
  float calm=smoothstep(.02,.16,A);                                     // 0 = tight printed curve, 1 = billowing cloud
  float e=X+edge(s.y)*(1.-calm*.6)-s.x+(p-.52)*A*2.4;
  float d=smoothstep(mix(-.002,-.05,calm),mix(.002,.11,calm),e);
  float eb=bank-v.y+(p-.52)*.20*step(.001,bank);d=max(d,smoothstep(-.03,.06,eb)*step(.001,bank));e=max(e,eb*1.4);
  if(J.w>.001){                                                         // the jet out of the nozzle
    vec2 j=(v-J.xy)*vec2(asp,1.);float cs=cos(J.z),sn=sin(J.z);j=vec2(cs*j.x+sn*j.y,cs*j.y-sn*j.x);
    float L=j.x,W=.010+max(L,0.)*.17+max(L,0.)*max(L,0.)*.12,q1=texture2D(N,vec2(L*.42-t*.95,j.y*.7+.3)).g,q2=texture2D(N,vec2(L*1.1-t*1.9,j.y*1.9)).r;
    float g=smoothstep(1.08,.10,abs(j.y)/W+(.55-q1)*1.25+(.5-q2)*.7)*step(0.,L)*smoothstep(J.w*1.9,J.w*1.9-.5,L);
    d=max(d,g*.96);e=max(e,g*.10*q1);}
  float li=clamp(.58+(p-p2)*4.6+(p-.5)*1.1,0.,1.);
  vec3 c=mix(vec3(.70,.68,.665),vec3(1.,.992,.982),li);
  c+=vec3(.26,.07,-.08)*heat*(1.-smoothstep(-.04,.16,e))*(1.2-li);       // lit by the fire near the front
  c=mix(c,WALL,max(smoothstep(.05,.42,e),1.-calm));
  return vec4(c,d);}

void main(){
  vec4 w=powder();
#ifdef FIRE
  vec3 c=w.a>.995?vec3(0.):fire();
  gl_FragColor=vec4(mix(c+(h(v*R+t)-.5)*.012,w.rgb,w.a),1.);
#else
  gl_FragColor=vec4(w.rgb*w.a,w.a);
#endif
}`;

  /* One 256 px tile: r = soft noise, g = round puffs, b = small puffs. It repeats without a seam. */
  let tile;
  function noiseTile() {
    if (tile) return tile;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const S = 256, out = new Uint8Array(S * S * 4), soft = new Float32Array(S * S);
    for (let k = 4, amp = 0.5; k <= 32; k *= 2, amp /= 2) {
      const g = Float32Array.from({ length: k * k }, rnd);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const fx = (x / S) * k, fy = (y / S) * k, x0 = fx | 0, y0 = fy | 0, x1 = (x0 + 1) % k, y1 = (y0 + 1) % k; let u = fx - x0, w = fy - y0; u = u * u * (3 - 2 * u); w = w * w * (3 - 2 * w);
        soft[y * S + x] += amp * ((g[y0 * k + x0] * (1 - u) + g[y0 * k + x1] * u) * (1 - w) + (g[y1 * k + x0] * (1 - u) + g[y1 * k + x1] * u) * w);
      }
    }
    const cells = (k) => {
      const px = Float32Array.from({ length: k * k }, rnd), py = Float32Array.from({ length: k * k }, rnd), r = new Float32Array(S * S);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const fx = (x / S) * k, fy = (y / S) * k, cx = fx | 0, cy = fy | 0; let m = 9;
        for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
          const a = (cx + i + k) % k, b = (cy + j + k) % k, dx = cx + i + px[b * k + a] - fx, dy = cy + j + py[b * k + a] - fy, d = dx * dx + dy * dy; if (d < m) m = d;
        }
        r[y * S + x] = Math.max(0, 1 - Math.sqrt(m) * 0.95);
      }
      const b = Math.max(1, Math.round((S / k) * 0.09)), t = new Float32Array(S * S);            // soften the creases between the puffs
      for (let pass = 0; pass < 2; pass++) for (const [a, c, dx, dy] of [[r, t, 1, 0], [t, r, 0, 1]]) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        let m = 0; for (let i = -b; i <= b; i++) m += a[((y + i * dy + S) % S) * S + ((x + i * dx + S) % S)]; c[y * S + x] = m / (2 * b + 1);
      }
      return r;
    };
    const big = cells(5), mid = cells(11), small = cells(23);
    for (let i = 0; i < S * S; i++) { out[i * 4] = soft[i] * 255; out[i * 4 + 1] = (big[i] * 0.62 + mid[i] * 0.38) * 255; out[i * 4 + 2] = small[i] * 255; out[i * 4 + 3] = 255; }
    return (tile = out);
  }

  GF.createStage = function (canvas, src) {
    const back = !!src, gl = canvas.getContext('webgl', { alpha: !back, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    const s = { heat: 1, X: -0.4, A: 0.22, bank: 0, lift: 0, jet: [0, 0, 0, 0], ready: !back, lost: false, scale: 1, wide: false }; let U, ratio = 0.8, photo = null;

    const texture = (unit, wrap, upload) => {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); upload();
      for (const [k, x] of [[gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
    };
    const usePhoto = () => {
      texture(0, gl.CLAMP_TO_EDGE, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo)); ratio = photo.naturalWidth / photo.naturalHeight; s.ready = true;
    };
    const init = () => {
      const shader = (type, code) => { const o = gl.createShader(type); gl.shaderSource(o, code); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
      const prog = gl.createProgram(); gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, (back ? '#define FIRE\n' : '') + FRAG)); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link failed');
      gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      U = {}; for (const k of ['M', 'R', 't', 'heat', 'wide', 'X', 'A', 'bank', 'lift', 'C', 'J', 'T', 'N']) U[k] = gl.getUniformLocation(prog, k);
      texture(1, gl.REPEAT, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, noiseTile()));
      gl.uniform1i(U.T, 0); gl.uniform1i(U.N, 1); gl.uniform1fv(U.C, GF.EDGE.map((x) => x + 0.012));   // the white runs a little under the ribbons
      if (photo) usePhoto();
    };
    try { init(); } catch (e) { console.warn('Fire effect is off:', e.message); return null; }

    s.load = (url) => { const img = new Image(); img.decoding = 'async'; if (self.origin === 'null' && location.protocol !== 'file:' && !url.startsWith('data:')) img.crossOrigin = 'anonymous';      // inside a sandboxed frame WebGL takes a picture only with permission
      img.onload = () => { photo = img; try { usePhoto(); s.resize(); s.draw(3); s.done = false; } catch (e) { photo = null; } if (s.onchange) s.onchange(); };
      let n = 0; img.onerror = () => { if (n < 6) setTimeout(() => { img.src = url; }, 2000 * 1.6 ** n++); }; img.src = url; };      // the line dropped: asked for again
    // Phones may take the graphics memory away while the visitor is in another app, and give it back later.
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); s.lost = true; if (s.onchange) s.onchange(); });
    canvas.addEventListener('webglcontextrestored', () => { try { init(); s.lost = s.done = false; s.resize(); } catch (e) { s.lost = true; } if (s.onchange) s.onchange(); });

    s.resize = () => {
      const w = canvas.clientWidth, hgt = canvas.clientHeight; if (!w || !hgt || s.lost) return;
      const k = Math.min(1, (back ? 1180 : 900) / Math.max(w, hgt)) * s.scale; canvas.width = Math.round(w * k); canvas.height = Math.round(hgt * k); s.done = false; gl.viewport(0, 0, canvas.width, canvas.height);
      const wide = s.wide, ph = hgt * (wide ? 1.22 : 1.02), pw = Math.max(ph * ratio, wide ? w * 0.62 : w * 1.04), H = pw / ratio;      // photo on screen, anchored bottom right
      gl.uniform4f(U.M, wide ? 1 - pw / w : (1 - pw / w) / 2, wide ? -0.03 : 0, w / pw, hgt / H); gl.uniform2f(U.R, canvas.width, canvas.height); gl.uniform1f(U.wide, wide ? 1 : 0);
    };
    s.draw = (time) => {
      if (!s.ready || s.lost) return;
      gl.uniform1f(U.t, time % 600); gl.uniform1f(U.heat, s.heat); gl.uniform1f(U.X, s.X); gl.uniform1f(U.A, s.A); gl.uniform1f(U.bank, s.bank); gl.uniform1f(U.lift, s.lift); gl.uniform4f(U.J, ...s.jet);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    if (back) s.load(src);
    return s;
  };
})();
