// 3B tur: klinik Three.js ile kodla kurulur, kamera sayfa kaydıkça ilerler.
import * as T from 'three';

const root = document.querySelector('[data-tour]');
const stage = root.querySelector('.tour__stage'), canvas = stage.querySelector('canvas');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tr = document.documentElement.lang === 'tr';
const STOPS = root.querySelectorAll('.stop').length;
const C = { ink: 0x1b2150, cobalt: 0x2a43cf, leaf: 0xc5e6b0, tree: 0x4f9a5f, treeDark: 0x22603f, sun: 0xffc83d, mist: 0xe8edf7, paper: 0xffffff, sky: 0xdbe9ff, heart: 0xd9322b };
const STATE = tr ? { d: 'Dolu', b: 'Boş', h: 'Hazırlanıyor' } : { d: 'In use', b: 'Free', h: 'Preparing' };
// Odalar: ad, durum, merkez x/z, genişlik, derinlik (ana sayfadaki planla aynı yerleşim)
const ROOMS = [
  [tr ? 'Bekleme' : 'Waiting room', 'd', -3, -3.3, 6, 2.2], [tr ? 'Kardiyoloji' : 'Cardiology', 'd', 3, -3.3, 6, 2.2],
  [tr ? 'Kayıt' : 'Check-in', 'b', -4.5, -1.1, 3, 2.2], [tr ? 'Göz' : 'Eye care', 'h', 4.5, -1.1, 3, 2.2],
  [tr ? 'Tahlil' : 'Lab tests', 'b', -4.5, 1.1, 3, 2.2], [tr ? 'Röntgen' : 'X-ray', 'd', 4.5, 1.1, 3, 2.2],
  [tr ? 'Çocuk' : 'Paediatrics', 'd', -3, 3.3, 6, 2.2], [tr ? 'Dahiliye' : 'Internal med.', 'b', 3, 3.3, 6, 2.2],
];

function build() {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, 1, .05, 120);
  const mats = new Map();
  const mat = (color, opt = {}) => {
    const key = color + JSON.stringify(opt);
    if (!mats.has(key)) mats.set(key, new T.MeshLambertMaterial({ color, ...opt }));
    return mats.get(key);
  };
  const put = (geo, material, x = 0, y = 0, z = 0, parent = scene) => {
    const m = new T.Mesh(geo, material);
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box = (w, h, d, color, x, y, z, parent) => put(new T.BoxGeometry(w, h, d), mat(color), x, y + h / 2, z, parent);

  // Işık
  const hemi = new T.HemisphereLight(0xffffff, 0xb9c6e6, 2.1);
  const sun = new T.DirectionalLight(0xfff1d0, 2.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 50 });
  sun.shadow.bias = -.0008; sun.shadow.normalBias = .03;
  const lamp = new T.PointLight(0xffc070, 0, 9, 1.6), lamp2 = new T.PointLight(0xffb060, 0, 7, 1.6);
  lamp.position.set(0, 2.2, 0); lamp2.position.set(3.4, 1.9, -3.2);
  scene.add(hemi, sun, sun.target, lamp, lamp2);

  // Zemin: maket gibi duran ada
  put(new T.CylinderGeometry(9.6, 9.6, .35, 72), mat(0xf4f7ff), 0, -.42, 0);
  put(new T.CylinderGeometry(9.7, 9.2, .5, 72), mat(C.ink), 0, -.85, 0);
  box(12.5, .24, 9.3, C.ink, 0, -.24, 0);

  // Duvarlar: kesit yüzeyi lacivert, tıpkı kat planındaki gibi
  const H = 2.2, D = .16;
  const wallMat = [mat(C.paper), mat(C.ink)];
  function wall(x1, z1, x2, z2, doors = [], windows = []) {
    const len = Math.hypot(x2 - x1, z2 - z1), s = new T.Shape();
    s.moveTo(0, 0);
    for (const a of doors) {
      s.lineTo(a - .46, 0); s.lineTo(a - .46, 1.35);
      s.absarc(a, 1.35, .46, Math.PI, 0, true);
      s.lineTo(a + .46, 0);
    }
    s.lineTo(len, 0); s.lineTo(len, H); s.lineTo(0, H); s.closePath();
    for (const a of windows) {
      const w = new T.Path();
      w.moveTo(a - .32, .75); w.lineTo(a - .32, 1.4); w.absarc(a, 1.4, .32, Math.PI, 0, true); w.lineTo(a + .32, .75); w.closePath();
      s.holes.push(w);
    }
    const geo = new T.ExtrudeGeometry(s, { depth: D, bevelEnabled: false, curveSegments: 14 });
    geo.translate(0, 0, -D / 2);
    put(geo, wallMat, x1, 0, z1).rotation.y = -Math.atan2(z2 - z1, x2 - x1);
  }
  const row = [1, 2.2, 3.8, 5, 7, 8.2, 9.8, 11], side = [1.1, 3.3, 5.5, 7.7];
  wall(-6, -4.4, 6, -4.4, [], row); wall(-6, 4.4, 6, 4.4, [], row);
  wall(-6, -4.4, -6, 4.4, [], side); wall(6, -4.4, 6, 4.4, [], side);
  wall(-6, -2.2, 6, -2.2, [3.9, 5.1, 6.9, 8.1]); wall(-6, 2.2, 6, 2.2, [3.9, 5.1, 6.9, 8.1]);
  wall(-3, -2.2, -3, 2.2, [1.1, 3.3]); wall(3, -2.2, 3, 2.2, [1.1, 3.3]);
  wall(0, -4.4, 0, -2.2); wall(0, 2.2, 0, 4.4); wall(-6, 0, -3, 0); wall(3, 0, 6, 0);

  // Zeminler: durum rengi ve oda adı yere yazılır
  const floors = ROOMS.map(([name, state, x, z, w, d]) => {
    const c = document.createElement('canvas'), g = c.getContext('2d'), k = 110;
    c.width = w * k; c.height = d * k;
    g.fillStyle = state === 'd' ? '#ffc83d' : '#ffffff'; g.fillRect(0, 0, c.width, c.height);
    if (state === 'h') { g.strokeStyle = '#d5dcf0'; g.lineWidth = 9; for (let i = -c.height; i < c.width; i += 30) { g.beginPath(); g.moveTo(i, c.height); g.lineTo(i + c.height, 0); g.stroke(); } }
    g.fillStyle = '#1b2150'; g.textBaseline = 'top';
    g.font = '700 42px "Familjen Grotesk", sans-serif'; g.fillText(name, 26, 26);
    g.font = '400 27px Onest, sans-serif'; g.fillText(STATE[state], 26, c.height - 56);
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4;
    const m = put(new T.PlaneGeometry(w, d), new T.MeshLambertMaterial({ map, emissive: 0xffb45a, emissiveMap: map, emissiveIntensity: 0 }), x, .02, z);
    m.rotation.x = -Math.PI / 2; m.castShadow = false;
    return m;
  });

  // Avlu
  box(6, .03, 4.4, C.leaf, 0, 0, 0);
  for (let x = -2.4; x < 3; x += .8) box(.03, .035, 4.4, 0x8fc07a, x, 0, 0);
  for (let z = -1.6; z < 2.2; z += .8) box(6, .035, .03, 0x8fc07a, 0, 0, z);
  box(1.7, .1, 1.05, C.ink, 1.35, 0, -.95);
  const pool = put(new T.PlaneGeometry(1.5, .85), mat(0x8fb6ff), 1.35, .11, -.95); pool.rotation.x = -Math.PI / 2;
  const trees = [[-1.3, -.75, 1.05], [-.35, -1.25, .75], [1.5, 1.05, .9]].map(([x, z, s]) => {
    const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g);
    put(new T.CylinderGeometry(.07, .1, 1.3, 8), mat(C.ink), 0, .65, 0, g);
    put(new T.IcosahedronGeometry(.62, 1), mat(C.tree, { flatShading: true }), 0, 1.65, 0, g);
    put(new T.IcosahedronGeometry(.4, 1), mat(C.treeDark, { flatShading: true }), .38, 1.4, .22, g);
    put(new T.IcosahedronGeometry(.36, 1), mat(0x7cbf6e, { flatShading: true }), -.36, 1.95, .12, g);
    return g;
  });
  box(1.3, .08, .36, C.cobalt, -1.2, .36, 1.35); box(.08, .36, .3, C.ink, -1.7, 0, 1.35); box(.08, .36, .3, C.ink, -.7, 0, 1.35);

  // Eşyalar
  const bed = (x, z, turn = 0) => {
    const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = turn; scene.add(g);
    box(1.7, .14, .66, C.paper, 0, .5, 0, g); box(1.7, .1, .7, C.cobalt, 0, .4, 0, g); box(.36, .1, .5, C.sun, -.62, .64, 0, g);
    box(.07, .4, .07, C.ink, -.7, 0, 0, g); box(.07, .4, .07, C.ink, .7, 0, 0, g);
  };
  bed(4.7, 3.75); bed(5.05, 1.5, Math.PI / 2); bed(5.05, -3.95);
  for (const x of [-5, -4, -3, -2, -1]) { box(.5, .1, .5, C.cobalt, x, .38, -3.95); box(.5, .5, .08, C.cobalt, x, .42, -4.2); box(.1, .38, .1, C.ink, x, 0, -3.95); }
  box(1.5, .75, .4, C.cobalt, -4.6, 0, -1.3); box(.5, .34, .05, C.ink, -4.6, .78, -1.3);
  box(1.9, .7, .5, C.mist, -4.7, 0, 1.55);
  [C.sun, C.leaf, C.cobalt, C.heart].forEach((c, i) => put(new T.CylinderGeometry(.06, .06, .3, 10), mat(c), -5.3 + i * .32, .85, 1.55));
  put(new T.TorusGeometry(.62, .16, 12, 32), mat(C.mist), 5.05, .78, .95);
  [[-4.9, 3.6, .24, C.cobalt], [-4.2, 3.9, .17, C.heart], [-3.6, 3.5, .2, C.treeDark]].forEach(([x, z, s, c]) => put(new T.SphereGeometry(s, 18, 14), mat(c), x, s, z));
  box(.9, .4, .6, C.leaf, -1.4, 0, 3.6);
  box(.6, .5, .6, C.cobalt, 4.6, 0, -1.2); box(.6, .6, .1, C.cobalt, 4.6, .5, -.95);

  // Kardiyoloji: EKG ekranı ve kalp
  const ecg = document.createElement('canvas'); ecg.width = 512; ecg.height = 256;
  const pen = ecg.getContext('2d'), ecgMap = new T.CanvasTexture(ecg);
  ecgMap.colorSpace = T.SRGBColorSpace;
  box(1.9, 1.05, .08, C.ink, 2.9, .98, -4.28);
  const screen = put(new T.PlaneGeometry(1.75, .9), new T.MeshBasicMaterial({ map: ecgMap }), 2.9, 1.505, -4.23); screen.castShadow = false;
  const beatShape = (x) => { // x: 0..1 tek kalp atımı
    const bump = (c, w, h) => h * Math.exp(-(((x - c) / w) ** 2));
    return bump(.2, .035, .16) - bump(.33, .012, .18) + bump(.36, .014, 1) - bump(.395, .014, .34) + bump(.6, .05, .26);
  };
  const RATE = 1.05;
  function drawEcg(time) {
    pen.fillStyle = '#232c6b'; pen.fillRect(0, 0, 512, 256);
    pen.strokeStyle = '#ffc83d'; pen.lineWidth = 7; pen.lineJoin = 'round'; pen.beginPath();
    for (let i = 0; i <= 512; i += 3) {
      const v = beatShape((((time - (512 - i) / 200) * RATE) % 1 + 1) % 1);
      pen.lineTo(i, 165 - v * 120);
    }
    pen.stroke(); ecgMap.needsUpdate = true;
  }
  const hs = new T.Shape();
  hs.moveTo(0, -.6);
  hs.bezierCurveTo(-.18, -.38, -.68, -.12, -.68, .24); hs.bezierCurveTo(-.68, .52, -.48, .66, -.32, .66); hs.bezierCurveTo(-.14, .66, 0, .54, 0, .38);
  hs.bezierCurveTo(0, .54, .14, .66, .32, .66); hs.bezierCurveTo(.48, .66, .68, .52, .68, .24); hs.bezierCurveTo(.68, -.12, .18, -.38, 0, -.6);
  const hg = new T.ExtrudeGeometry(hs, { depth: .16, bevelEnabled: true, bevelSize: .13, bevelThickness: .2, bevelSegments: 8, curveSegments: 20 });
  hg.center();
  const heart = new T.Group(); heart.position.set(4.1, 1.42, -3.15); scene.add(heart);
  put(hg, new T.MeshStandardMaterial({ color: C.heart, roughness: .35, metalness: .05, emissive: C.heart, emissiveIntensity: .18 }), 0, 0, 0, heart);
  put(new T.CylinderGeometry(.42, .5, .5, 32), mat(C.paper), 4.1, .25, -3.15);
  put(new T.CylinderGeometry(.44, .44, .05, 32), mat(C.sun), 4.1, .52, -3.15);
  const rings = [0, 1].map(() => {
    const m = put(new T.TorusGeometry(.75, .012, 8, 60), new T.MeshBasicMaterial({ color: C.sun, transparent: true, opacity: 0 }), 4.1, 1.42, -3.15);
    m.castShadow = false;
    return m;
  });

  // Avluda gezen insanlar
  const people = [[C.cobalt, 0, 1], [C.sun, 1.9, -1], [C.ink, 3.6, 1], [C.paper, 5, -1]].map(([c, phase, dir]) => {
    const g = new T.Group(); scene.add(g);
    put(new T.CapsuleGeometry(.12, .36, 4, 12), mat(c), 0, .33, 0, g);
    put(new T.SphereGeometry(.11, 16, 12), mat(0xe9b48f), 0, .74, 0, g);
    return { g, phase, dir };
  });

  // Uçuşan yapraklar
  const N = 80, leaves = new T.InstancedMesh(new T.PlaneGeometry(.12, .07), new T.MeshBasicMaterial({ color: 0x6fb565, side: T.DoubleSide }), N);
  leaves.frustumCulled = false;
  scene.add(leaves);
  const dummy = new T.Object3D();
  const seed = Array.from({ length: N }, (_, i) => [i * 2.399, 1.2 + (i % 11) * .45, (i * .37) % 6, .5 + (i % 5) * .16]);

  // Kamera yolu: [durak, konum, bakış, geniş plan mı]
  const KEYS = [
    [0, [0, 15.5, .02], [0, 0, 0], 1], [.55, [-6, 14, 9], [0, 0, 0], 1], [1, [-10.5, 9, 12], [0, .2, 0], 1], [1.6, [-5, 5, 7], [0, .6, 0], .4],
    [2, [-2.2, 1.5, 1.55], [1.1, 1.05, -1.4], 0], [2.45, [.6, 1.3, .5], [1.1, 1.2, -3.2], 0], [2.72, [.9, 1.2, -2.2], [3.2, 1.3, -3.4], 0],
    [3, [1.75, 1.45, -2.62], [4, 1.38, -3.35], 0], [3.45, [3.4, 4.2, -.6], [3.4, .8, -2.6], .2], [4, [10.5, 7, 10.5], [0, .2, 0], 1], [4.5, [14.5, 7.5, -1], [0, .2, 0], 1], [5, [9.5, 8.5, -11.5], [0, .2, 0], 1],
  ];
  const v = (a) => new T.Vector3(...a);
  const path = new T.CatmullRomCurve3(KEYS.map((k) => v(k[1])), false, 'centripetal'), aim = new T.CatmullRomCurve3(KEYS.map((k) => v(k[2])), false, 'centripetal');
  const SKY = [C.mist, C.mist, C.sky, C.sky, 0xffc08a, 0x10143a].map((c) => new T.Color(c));
  const bg = new T.Color(), pos = new T.Vector3(), look = new T.Vector3(), warm = new T.Color(0xff9a4a), noon = new T.Color(0xfff1d0);
  const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  scene.background = bg;

  let aspect = 1;
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    aspect = w / h;
    camera.aspect = aspect;
    if (aspect > 1.1) camera.setViewOffset(w, h, -w * .13, 0, w, h); else camera.setViewOffset(w, h, 0, h * .15, w, h);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  function draw(u, time, yaw, mx, my) {
    let i = 0;
    while (i < KEYS.length - 2 && u > KEYS[i + 1][0]) i++;
    const f = clamp((u - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0])), at = (i + f) / (KEYS.length - 1), wide = mix(KEYS[i][3], KEYS[i + 1][3], f);
    path.getPoint(at, pos); aim.getPoint(at, look);
    pos.sub(look);
    pos.applyAxisAngle(T.Object3D.DEFAULT_UP, yaw * mix(.35, 1, wide) + mx * mix(.12, .22, wide));
    pos.multiplyScalar(mix(1, Math.max(1, 1.45 / aspect), wide));
    pos.y += my * mix(.15, 1.4, wide) * clamp(u * 2);
    camera.position.copy(pos.add(look));
    camera.lookAt(look);

    // Gün: 3,5. duraktan sonra güneş batar, ışıklar yanar
    const day = 1 - clamp((u - 3.55) / 1.1), s = Math.min(SKY.length - 2, Math.floor(u));
    bg.copy(SKY[s]).lerp(SKY[s + 1], clamp((u - s - .35) / .6));
    const a = mix(-.5, 1.25, clamp(u / 4.6));
    sun.position.set(-Math.sin(a) * -14, mix(3.5, 15, day), 9 - a * 3);
    sun.intensity = 2.4 * clamp(day * 1.6);
    sun.color.copy(warm).lerp(noon, clamp(day * 1.3 - .3));
    hemi.intensity = mix(.55, 2.1, day);
    lamp.intensity = (1 - day) * 16; lamp2.intensity = mix(16, 2, day);
    floors.forEach((m) => { m.material.emissiveIntensity = (1 - day) * .62; });

    const b = ((time * RATE) % 1 + 1) % 1, beat = calm ? 0 : Math.exp(-(((b - .38) / .07) ** 2)) + .45 * Math.exp(-(((b - .62) / .08) ** 2));
    heart.scale.setScalar(.62 * (1 + beat * .17));
    heart.rotation.y = -1.05 + Math.sin(time * .6) * .42;
    rings.forEach((m, j) => { const q = (b + .62 + j * .16) % 1; m.scale.setScalar(.55 + q * 1.1); m.material.opacity = calm ? 0 : (1 - q) * .8; m.quaternion.copy(camera.quaternion); });
    if (u > 1.4 && u < 4) drawEcg(time);
    trees.forEach((g, j) => { g.rotation.z = Math.sin(time * .9 + j * 2) * .035; g.rotation.x = Math.cos(time * .7 + j) * .025; });
    people.forEach(({ g, phase, dir }) => {
      const p = phase + time * .22 * dir;
      g.position.set(Math.cos(p) * 2.45, Math.abs(Math.sin(time * 5 + phase)) * .035, Math.sin(p) * 1.72);
      g.rotation.z = Math.sin(time * 5 + phase) * .05;
    });
    seed.forEach(([ang, rad, off, sp], j) => {
      const h = (off + time * sp * .55) % 6, r = rad * (.55 + h * .1), w = ang + time * .16 * sp + h * .5;
      dummy.position.set(Math.cos(w) * r + mx * .4, h + .2, Math.sin(w) * r * .8);
      dummy.rotation.set(time * sp + j, time * 1.3 * sp, j);
      dummy.updateMatrix(); leaves.setMatrixAt(j, dummy.matrix);
    });
    leaves.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }
  return { renderer, resize, draw };
}

function run() {
  const { renderer, resize, draw } = build();
  let ratio = Math.min(devicePixelRatio, 1.75);
  renderer.setPixelRatio(ratio);
  resize();
  let u = 0, goal = 0, time = 0, last = 0, yaw = 0, yawGoal = 0, mx = 0, my = 0, gx = 0, gy = 0, seen = true, slow = 0, drag = null;
  const read = () => {
    const y = -root.getBoundingClientRect().top + (parseFloat(getComputedStyle(stage).top) || 0);
    goal = Math.min(STOPS - 1, Math.max(0, (y - innerHeight * .2) / (innerHeight * 1.4)));
  };
  const still = () => { read(); draw(Math.round(goal), 0, 0, 0, 0); };
  read(); u = goal;
  new ResizeObserver(() => { resize(); if (calm) still(); }).observe(stage);
  if (calm) { addEventListener('scroll', still, { passive: true }); return still(); }

  addEventListener('scroll', read, { passive: true });
  addEventListener('pointermove', (e) => { gx = e.clientX / innerWidth - .5; gy = e.clientY / innerHeight - .5; if (drag !== null) { yawGoal += (e.clientX - drag) * .006; drag = e.clientX; } }, { passive: true });
  canvas.addEventListener('pointerdown', (e) => { drag = e.clientX; });
  for (const e of ['pointerup', 'pointercancel']) addEventListener(e, () => { drag = null; });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(stage);

  (function frame(now) {
    requestAnimationFrame(frame);
    const raw = (now - last) / 1000, dt = Math.min(.05, raw || 0);
    last = now;
    if (!seen || document.hidden) return;
    // Yavaş cihazda çözünürlük kendiliğinden düşer
    slow = raw > .045 && raw < .5 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 24 && ratio > .7) { ratio *= .8; renderer.setPixelRatio(ratio); resize(); slow = 0; }
    time += dt;
    const ease = 1 - Math.exp(-dt * 4.5);
    u += (goal - u) * ease; mx += (gx - mx) * ease; my += (gy - my) * ease;
    if (drag === null) yawGoal *= Math.exp(-dt * .5);
    yaw += (yawGoal - yaw) * ease;
    draw(u, time, yaw, mx, my);
  })(performance.now());
}

const begin = async () => {
  await Promise.all([document.fonts.load('700 42px "Familjen Grotesk"'), document.fonts.load('27px Onest')]).catch(() => {});
  try { run(); } catch {
    // WebGL yoksa durağan çizim gösterilir, metinler aynı kalır
    const img = new Image(); img.alt = ''; img.src = new URL('../img/avlu-1200.webp', import.meta.url); stage.append(img);
  }
};
if ('requestIdleCallback' in window) requestIdleCallback(begin, { timeout: 1200 }); else setTimeout(begin, 200);
