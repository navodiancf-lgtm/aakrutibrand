// Sahrova: a misty desert in WebGL. Dunes are made in code (no images), the tower twists floor by floor,
// a generic skyline waits in the haze, and the camera follows a path driven by scroll progress.
import * as THREE from "three";

const PAPER = new THREE.Color("#ece8e1");

// small, fast value noise + fbm for the dunes
function hash(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x, y) {
  const xi = Math.floor(x),
    yi = Math.floor(y);
  const xf = x - xi,
    yf = y - yi;
  const u = xf * xf * (3 - 2 * xf),
    v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi),
    b = hash(xi + 1, yi),
    c = hash(xi, yi + 1),
    d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y) {
  let f = 0,
    amp = 0.5;
  for (let i = 0; i < 4; i++) {
    f += amp * noise(x, y);
    x *= 2.03;
    y *= 2.03;
    amp *= 0.5;
  }
  return f;
}
const TOWER = new THREE.Vector3(0, 0, -170);
function duneHeight(x, z) {
  const n = fbm(x * 0.012, z * 0.012);
  const ridge = Math.pow(1 - Math.abs(Math.sin(x * 0.045 + z * 0.02 + n * 4)), 2.2);
  let h = ridge * 7 + n * 14 - 6;
  // a flat plateau where the tower stands, and a gentle valley for the camera's road
  const dt = Math.hypot(x - TOWER.x, z - TOWER.z);
  h *= THREE.MathUtils.smoothstep(dt, 26, 70);
  const road = Math.abs(x - Math.sin(z * 0.012) * 18);
  h *= 0.35 + 0.65 * THREE.MathUtils.smoothstep(road, 4, 30);
  return h;
}

export function createScene(canvas, { mobile }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 1.75));
  renderer.setClearColor(PAPER);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(PAPER, 0.03);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.5, 900);

  const hemi = new THREE.HemisphereLight("#f6f2ea", "#b3a690", 1.1);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight("#fff1dc", 2.2);
  sun.position.set(-120, 46, -90);
  scene.add(sun);

  // dunes
  const seg = mobile ? 150 : 230;
  const geo = new THREE.PlaneGeometry(560, 560, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const sand = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: "#e3dbcd", roughness: 1, metalness: 0 }));
  sand.position.z = -100;
  scene.add(sand);
  // heights are computed in world space (the plane is moved 100 back), so the plateau sits under the tower
  for (let i = 0; i < pos.count; i++) pos.setY(i, duneHeight(pos.getX(i), pos.getZ(i) - 100));
  geo.computeVertexNormals();

  // the tower: twisted, tapering floors (white slab + dark glass band), with a gold ring every eighth floor
  const FLOORS = 64;
  const STEP = 1.32;
  const slabGeo = new THREE.BoxGeometry(14.4, 0.32, 14.4);
  const slabMat = new THREE.MeshStandardMaterial({ color: "#f7f3ec", roughness: 0.5, metalness: 0.05 });
  const glassGeo = new THREE.BoxGeometry(13.6, STEP - 0.32, 13.6);
  const glassMat = new THREE.MeshStandardMaterial({ color: "#7d8a90", roughness: 0.18, metalness: 0.75, envMapIntensity: 1 });
  const slabs = new THREE.InstancedMesh(slabGeo, slabMat, FLOORS);
  const glass = new THREE.InstancedMesh(glassGeo, glassMat, FLOORS);
  const ringGeo = new THREE.BoxGeometry(15.2, 0.4, 15.2);
  const ringMat = new THREE.MeshStandardMaterial({ color: "#c79a55", roughness: 0.35, metalness: 0.6 });
  const rings = new THREE.InstancedMesh(ringGeo, ringMat, Math.ceil(FLOORS / 8));
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const p = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < FLOORS; i++) {
    const t = i / FLOORS;
    const scale = 1 - t * 0.42;
    q.setFromAxisAngle(up, i * 0.035);
    s.set(scale, 1, scale);
    p.set(TOWER.x, 0.16 + i * STEP, TOWER.z);
    m.compose(p, q, s);
    slabs.setMatrixAt(i, m);
    p.y += 0.16 + (STEP - 0.32) / 2;
    m.compose(p, q, s);
    glass.setMatrixAt(i, m);
    if (i % 8 === 0) {
      p.set(TOWER.x, 0.2 + i * STEP, TOWER.z);
      m.compose(p, q, s);
      rings.setMatrixAt(i / 8, m);
    }
  }
  scene.add(slabs, glass, rings);
  // crown and spire
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 2.4, 22, 6), ringMat);
  crown.position.set(TOWER.x, FLOORS * STEP + 11, TOWER.z);
  scene.add(crown);

  // a generic skyline far away in the haze
  const cityMat = new THREE.MeshStandardMaterial({ color: "#d4ccbe", roughness: 0.9 });
  const rnd = (a, b) => a + hash(a * 9.1, b * 3.7) * (b - a);
  for (let i = 0; i < 46; i++) {
    const h = 14 + hash(i, 2) * 70;
    const w = 5 + hash(i, 5) * 9;
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), cityMat);
    b.position.set(-190 + i * 8.5 + rnd(i, 40) * 0.1, h / 2 - 4, -330 - hash(i, 9) * 80);
    scene.add(b);
  }
  // one very tall needle in the distance
  const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 7, 170, 8), cityMat);
  needle.position.set(-120, 80, -380);
  scene.add(needle);

  // drifting sand in the air
  const N = mobile ? 700 : 1600;
  const dust = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    dust[i * 3] = (Math.random() - 0.5) * 260;
    dust[i * 3 + 1] = Math.random() * 60;
    dust[i * 3 + 2] = -Math.random() * 300 + 80;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
  const points = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: "#b9a888", size: 0.35, transparent: true, opacity: 0.55, depthWrite: false }));
  scene.add(points);

  // camera path, eased through by scroll progress
  const path = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 28, 120),
    new THREE.Vector3(8, 9, 50),
    new THREE.Vector3(-6, 7, -20),
    new THREE.Vector3(-34, 20, -95),
    new THREE.Vector3(40, 46, -128),
    new THREE.Vector3(26, 88, -112),
    new THREE.Vector3(0, 118, -60),
  ]);
  const look = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 10, 0),
    new THREE.Vector3(0, 8, -60),
    new THREE.Vector3(0, 22, -150),
    new THREE.Vector3(0, 40, -170),
    new THREE.Vector3(0, 50, -170),
    new THREE.Vector3(0, 70, -170),
    new THREE.Vector3(0, 40, -220),
  ]);
  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  const dawn = new THREE.Color("#fff1dc");
  const dusk = new THREE.Color("#ffc98a");

  let progress = 0;
  let smooth = 0;
  const mouse = { x: 0, y: 0 };
  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX / window.innerWidth - 0.5;
    mouse.y = e.clientY / window.innerHeight - 0.5;
  });

  function resize() {
    const w = window.innerWidth,
      h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 700 ? 62 : 50;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  function frame(dt) {
    smooth += (progress - smooth) * Math.min(1, dt * 3.5);
    path.getPointAt(smooth, camPos);
    look.getPointAt(smooth, camLook);
    camera.position.copy(camPos);
    camera.position.x += mouse.x * 4;
    camera.position.y += -mouse.y * 2;
    camera.lookAt(camLook);
    // mist clears as we arrive, then thins again high above
    scene.fog.density = THREE.MathUtils.lerp(0.03, 0.0085, THREE.MathUtils.smoothstep(smooth, 0.05, 0.55)) + 0.003 * smooth;
    sun.color.lerpColors(dawn, dusk, smooth);
    sun.intensity = 2.2 + smooth * 0.8;
    points.rotation.y += dt * 0.01;
    points.position.x = Math.sin(performance.now() * 0.00005) * 6;
    renderer.render(scene, camera);
  }

  return {
    setProgress: (v) => (progress = THREE.MathUtils.clamp(v, 0, 1)),
    frame,
    renderOnce: (v) => {
      progress = smooth = v;
      frame(0);
    },
  };
}

export function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}
