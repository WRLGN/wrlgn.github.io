import * as T from 'three';
import { Sim, LIGHTS, PAIRS, SEA, TUNE } from './sim.js';
import { REG, R0, buildGlobe, plants, heightAt, landAt, isSea, dirOf } from './world.js';
import { U, landMat, seaMat, airMesh, sky, dark, Bits } from './look.js';
import { Sound } from './audio.js';
const $ = q => document.querySelector(q), V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, back = t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2, rnd = (a = 1, b = 0) => b + Math.random() * (a - b), UP = V(0, 1, 0), Zp = V(0, 0, 1);
// ---- save
const KEY = 'let-there-be.v1', save = { reached: 1, little: false, voice: 1, music: .7, effects: .8, words: true };
try { Object.assign(save, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };
// ---- phone or not: decided once
const small = Math.min(screen.width, screen.height) < 600, touch = matchMedia('(pointer:coarse)').matches;
const Q = small ? { ratio: 2, shadow: 1024, globe: 72, dense: .8 } : { ratio: 2, shadow: 2048, globe: 96, dense: 1 };
const test = window.__manual === true;
const cv = $('#c'), gl = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: test });
gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; gl.toneMapping = T.NeutralToneMapping; gl.toneMappingExposure = 1.02;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .5, 80), snd = new Sound(save);
const key = new T.DirectionalLight('#fff0d4', 0), hemi = new T.HemisphereLight('#eef6ff', '#d9bfae', 1.6), rim = new T.DirectionalLight('#8fa8ff', .5);
key.castShadow = true; key.shadow.mapSize.set(Q.shadow, Q.shadow); Object.assign(key.shadow.camera, { left: -4.3, right: 4.3, top: 4.3, bottom: -4.3, near: 1, far: 24 }); key.shadow.bias = -.0006; key.shadow.normalBias = .02; key.shadow.radius = 3; key.position.copy(U.sun.value).multiplyScalar(12); rim.position.set(8, 1, -4); scene.add(key, hemi, rim);
// ---- the dark of day one is a small picture that rubbing lightens
const MW = 64, MH = 64, mdat = new Uint8Array(MW * MH * 4), mask = new T.DataTexture(mdat, MW, MH); mask.magFilter = mask.minFilter = T.LinearFilter; mask.needsUpdate = true;
const SKY = sky(), DARK = dark(mask), air = airMesh(); scene.add(SKY, DARK, air);
const planet = new T.Group(); scene.add(planet);
const globe = buildGlobe(Q.globe), land = new T.Mesh(globe, landMat()), sea = new T.Mesh(globe, seaMat()); land.receiveShadow = true; planet.add(land, sea);
const bits = new Bits(small ? 260 : 420), wbits = new Bits(120); planet.add(bits.o); scene.add(wbits.o);
const COL = { gold: [new T.Color('#ffe28a'), new T.Color('#fff6d8'), new T.Color('#ffc55c')], drop: [new T.Color('#ffffff'), new T.Color('#cdf2ff')], soil: [new T.Color('#e5c79a'), new T.Color('#c9a273')], petal: [new T.Color('#ff9fc0'), new T.Color('#fff2a8'), new T.Color('#ffffff'), new T.Color('#b9b3ff')], leaf: [new T.Color('#a8df72'), new T.Color('#6fbf57')] };
// ---- models
const soft = m => { m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); }; return m; };   // leaves are lit the same from both sides
let GEO = {}; const mat = new T.MeshLambertMaterial({ vertexColors: true }), leafM = soft(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }));
const unb = (s, A) => new A(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer);
function unpack(m) {
  const q = unb(m.p, Uint16Array), p = new Float32Array(q.length), n = q.length / 3, nr = unb(m.nr, Int8Array), cc = unb(m.c, Uint8Array), N = new Float32Array(n * 3), c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const f = k => m.lo[k] + q[i * 3 + k] / 65535 * (m.hi[k] - m.lo[k]); p.set([f(0), f(2), -f(1)], i * 3); N.set([nr[i * 3] / 127, nr[i * 3 + 2] / 127, -nr[i * 3 + 1] / 127], i * 3); for (let k = 0; k < 3; k++) c[i * 3 + k] = (cc[i * 3 + k] / 255) ** 2.2; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setIndex(new T.BufferAttribute(unb(m.i, Uint16Array), 1)); return g;
}
function tuftGeo() { const p = [], n = [], c = [], a = new T.Color('#8d9a3a'), b = new T.Color('#f1e07a'); for (let i = 0; i < 11; i++) { const t = i * 2.4, r = .05 + .02 * i, x = Math.cos(t) * r, z = Math.sin(t) * r, h = .55 + .45 * ((i * 37 % 11) / 11), w = .05, tx = -Math.sin(t) * w, tz = Math.cos(t) * w, lx = Math.cos(t) * .22, lz = Math.sin(t) * .22; p.push(x - tx, 0, z - tz, x + tx, 0, z + tz, x + lx, h, z + lz); for (let k = 0; k < 3; k++) n.push(Math.cos(t) * .35, .93, Math.sin(t) * .35); c.push(a.r, a.g, a.b, a.r, a.g, a.b, b.r, b.g, b.b); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return g; }
// stand something up on the planet: feet at the ground, facing along `face`
const M1 = new T.Matrix4(), Q1 = new T.Quaternion(), Q2 = new T.Quaternion(), t1 = V(), t2 = V(), t3 = V();
function stand(o, d, h, turn) { o.position.copy(d).multiplyScalar(R0 + h); o.quaternion.setFromUnitVectors(UP, d).multiply(Q1.setFromAxisAngle(UP, turn)); }
function orient(o, d, fwd) { t1.crossVectors(d, fwd).normalize(); t2.crossVectors(t1, d); M1.makeBasis(t1, d, t2); o.quaternion.setFromRotationMatrix(M1); }
// the same, but turn 0 always faces the camera's side (south), wherever on the ball it is
function plant1(o, d, h, turn) { t1.set(-0, -1, 0).addScaledVector(d, d.y).normalize(); t3.crossVectors(d, t1); t1.multiplyScalar(Math.cos(turn)).addScaledVector(t3, Math.sin(turn)); const f = t1.clone(); orient(o, d, f); o.position.copy(d).multiplyScalar(R0 + h); }
const inst = []; let PL = [];
function buildPlants() {
  PL = plants(Q.dense); const by = {}; for (const p of PL) (by[p.kind] ||= []).push(p);
  for (const k in by) { const g = k === 'tuft' ? tuftGeo() : GEO[k], m = new T.InstancedMesh(g, leafM, by[k].length); m.castShadow = k !== 'tuft'; m.receiveShadow = true; m.frustumCulled = false; by[k].forEach((p, i) => { p.m = m; p.i = i; p.g = 0; p.w = 0; setPlant(p); if (k === 'tuft') m.setColorAt(i, new T.Color(p.land === 0 ? '#ffe9a0' : p.land === 4 ? '#e8d890' : p.land === 5 ? '#a9d08a' : '#c4ee8c')); }); inst.push(m); planet.add(m); }
}
function setPlant(p, lean = 0) { const s = p.s * Math.max(.0001, p.g); Q1.setFromUnitVectors(UP, p.d).multiply(Q2.setFromAxisAngle(UP, p.r)); if (lean) Q1.multiply(Q2.setFromAxisAngle(Zp, lean)); t1.copy(p.d).multiplyScalar(R0 + p.h - .012); M1.compose(t1, Q1, t2.set(s, s, s)); p.m.setMatrixAt(p.i, M1); p.m.instanceMatrix.needsUpdate = true; }
// ---- things that move
const tweens = []; const tw = (dur, f, end, wait = 0) => { const o = { t: -wait, dur, f, end }; tweens.push(o); return o; };
const clouds = [], fishes = [], birds = [], beasts = [], people = []; let tray = [], held = new Map(), sunO, moonO, starO = [], sunGlow;
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.42)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();
const glow = (col, s, a = 1) => { const o = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: col, transparent: true, opacity: a, depthWrite: false, blending: T.AdditiveBlending })); o.scale.setScalar(s); return o; };
function starShape() { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .52 : 1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const g = new T.ExtrudeGeometry(s, { depth: .22, bevelEnabled: true, bevelSize: .16, bevelThickness: .16, bevelSegments: 4 }); g.center(); return g; }
function buildSky() {
  // sun: a warm ball with a ring of soft petals
  sunO = new T.Group(); const sm = new T.MeshBasicMaterial({ color: '#ffd24a', toneMapped: false }), pm = new T.MeshBasicMaterial({ color: '#ffb52e', toneMapped: false }); sunO.add(new T.Mesh(new T.SphereGeometry(.5, 32, 20), sm)); const petals = new T.Group(); for (let i = 0; i < 12; i++) { const p = new T.Mesh(new T.SphereGeometry(.13, 12, 8), pm), a = i * Math.PI / 6; p.scale.set(.75, 1.5, .5); p.position.set(Math.cos(a) * .68, Math.sin(a) * .68, -.1); p.rotation.z = a - Math.PI / 2; petals.add(p); } sunO.add(petals); sunO.petals = petals; sunGlow = glow('#ffcf6b', 3.4, .75); sunGlow.position.z = -.4; sunO.add(sunGlow);
  moonO = new T.Group(); const mg = new T.SphereGeometry(.46, 40, 28), mp = mg.attributes.position, mc = []; const cr = [[-.3, .35, .8, .3], [.35, .1, .9, .22], [-.1, -.4, .9, .26], [.25, .55, .75, .15], [-.55, -.1, .8, .16], [.5, -.4, .7, .17]].map(a => [V(a[0], a[1], a[2]).normalize(), a[3]]); for (let i = 0; i < mp.count; i++) { t1.fromBufferAttribute(mp, i).normalize(); let k = 1; for (const [d, r] of cr) { const a = t1.angleTo(d) / r; if (a < 1) k = Math.min(k, .8 + .08 * a); } mc.push(k * .98, k * .95, k * .86); } mg.setAttribute('color', new T.Float32BufferAttribute(mc, 3)); moonO.add(new T.Mesh(mg, new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }))); const g2 = glow('#b9c4ff', 2.3, .55); g2.position.z = -.3; moonO.add(g2);
  const sg = starShape(); for (let i = 0; i < 5; i++) { const o = new T.Group(), m = new T.Mesh(sg, new T.MeshBasicMaterial({ color: '#ffe27a', toneMapped: false })), m2 = new T.Mesh(sg, new T.MeshBasicMaterial({ color: '#f2b93c', toneMapped: false })); m.scale.setScalar(.21); m2.scale.setScalar(.235); m2.position.z = -.06; const g = glow('#ffe9a8', 1.1, .5); g.position.z = -.2; o.add(g, m2, m); starO.push(o); }
  for (const o of [sunO, moonO, ...starO]) { o.visible = false; scene.add(o); }
}
const mesh = (n, s = 1) => { const m = new T.Mesh(GEO[n], mat); m.castShadow = true; m.receiveShadow = true; m.scale.setScalar(s); return m; };
function buildThings() {
  const cm = new T.MeshLambertMaterial({ color: '#ffffff', emissive: '#8fa4c0', emissiveIntensity: .35 });
  for (let i = 0; i < 7; i++) { const m = new T.Mesh(GEO.cloud, cm); m.castShadow = false; m.visible = false; const c = { m, lift: 0, i, s: rnd(1.25, .95) }; clouds.push(c); scene.add(m); }
}
// ---- view
let W = 1, H = 1, ratio = Q.ratio, portrait = false, px = 1; const view = { yaw: 0, pitch: 0, zoom: 0, zt: 0, zy: 0, ty: 0, tp: 0, auto: 0, vy: 0, vp: 0, drag: false, cx: 0, cy: 0 };
function resize() {
  W = innerWidth; H = innerHeight; portrait = H > W * .95; gl.setPixelRatio(Math.min(devicePixelRatio || 1, ratio)); gl.setSize(W, H, false); cam.aspect = W / H;
  const half = Math.tan(cam.fov / 2 * Math.PI / 180), fit = 3.95; const dist = Math.max(fit / (half * cam.aspect * .98), fit / (half * (portrait ? .7 : .85))); view.dist = dist; cam.position.set(0, 0, dist); view.cy = portrait ? .02 : -.045; cam.setViewOffset(W, H, 0, Math.round(H * view.cy), W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  SKY.material.uniforms.asp.value = DARK.material.uniforms.asp.value = W / H; px = H * gl.getPixelRatio() / (2 * half); bits.mat.uniforms.px.value = wbits.mat.uniforms.px.value = px; layoutTray();
}
addEventListener('resize', resize);
const ray = new T.Raycaster(), ndc = new T.Vector2();
const aim = (x, y) => { ndc.set(x / W * 2 - 1, 1 - y / H * 2); ray.setFromCamera(ndc, cam); return ray.ray; };
function onPlane(x, y, z) { const r = aim(x, y), t = (z - r.origin.z) / r.direction.z; return r.origin.clone().addScaledVector(r.direction, t); }
const ball = new T.Sphere(V(), R0 + .08);
function onGlobe(x, y, extra = 0) { ball.radius = R0 + .08 + extra; const p = aim(x, y).intersectSphere(ball, V()); if (!p) return null; planet.updateMatrixWorld(); return planet.worldToLocal(p).normalize(); }
const toScreen = v => { t3.copy(v).project(cam); return { x: (t3.x + 1) / 2 * W, y: (1 - t3.y) / 2 * H }; };
const wdir = d => planet.localToWorld(d.clone().multiplyScalar(R0 + heightAt(d)));
function face(i, up = 34, side = 0) { const g = REG[i]; look(-g.lon + side, g.lat - up * Math.PI / 180); }
function look(yaw, pitch) { view.zt = 0; const k = Math.round((view.yaw - yaw) / 6.28318); view.ty = yaw + k * 6.28318; view.tp = clamp(pitch, -1.2, .95); view.auto = 1; view.vy = view.vp = 0; }
// ---- words on the screen
const cap = $('#cap'), pips = $('#pips'), hand = $('#hand'), card = $('#card'); pips.innerHTML = '<i></i>'.repeat(7);
snd.onLine = k => { if (!k || !save.words || /^n\./.test(k)) { if (!k) cap.className = ''; return; } cap.innerHTML = ''; cap.append(snd.lines[k] || ''); if (k === 'quote') { const s = document.createElement('small'); const h = document.createElement('bdi'); h.className = 'he'; h.dir = 'rtl'; h.lang = 'he'; h.textContent = snd.lines['quote.he']; s.textContent = snd.lines['quote.ref']; cap.append(h, s); } else if (/^heb\./.test(k)) { const h = document.createElement('bdi'); h.className = 'he big'; h.dir = 'rtl'; h.lang = 'he'; h.textContent = snd.lines.heb[k.slice(4) - 1][0]; cap.prepend(h); } cap.className = 'on'; };
const NAMES = ['', 'Light', 'Sky', 'Land and plants', 'Sun, moon and stars', 'Fish and birds', 'Animals and people', 'Rest'], ORD = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];
const showCard = d => { card.innerHTML = `<b>Day ${ORD[d]}</b><span>${NAMES[d]}</span>`; card.className = 'on'; tw(2.6, () => {}, () => { card.className = ''; }); };
const pip = n => { [...pips.children].forEach((e, i) => { e.className = i < n ? 'on' : ''; }); };
// ---- the sky's state eases toward these
const goal = { light: 1, split: 0, blue: 0, stars: 0, eve: 0, warm: 0, key: 0, hemi: 1.6, air: 0, dark: 0, calm: 0 }, cur = { ...goal, light: 1 };
function skyFor(d) { Object.assign(goal, { light: 1, split: d >= 2 ? 1 : 0, blue: d >= 3 ? 1 : 0, stars: d >= 5 ? 1 : 0, key: d >= 5 ? 3.3 : d >= 3 ? 1.7 : .9, hemi: d >= 5 ? 1.35 : 2.0, air: d >= 3 ? 1 : 0, eve: 0, warm: d === 7 ? .8 : 0, dark: d === 1 ? 1 : 0, calm: d === 7 ? 1 : 0 }); }
let CLK = 0, mode = 'title', dimT = 0;
const sim = new Sim(on, () => snd.talking);
// ---- set the world as it is at the start of a day
function setup(d, quick) {
  held.clear(); view.drag = false; clearTray(); hideHand(); mark(null);
  skyFor(d); if (quick) { Object.assign(cur, goal); tweens.length = 0; } pip(0); snd.setDay(d);
  if (d === 1) { mdat.fill(0); mask.needsUpdate = true; rubShare = 0; }
  U.rise.value.fill(d > 3 ? 1 : 0); U.grow.value.fill(d > 3 ? 1 : 0);
  for (const p of PL) { const g = d > 3 ? 1 : 0; if (p.g !== g || quick) { p.g = g; p.go = 0; p.w = 0; setPlant(p); } }
  clouds.forEach((c, i) => { c.m.visible = d >= 2; c.up = d > 2; c.lift = d > 2 ? 1 : 0; c.held = 0; });
  if (d < 5 || quick) { wipe(fishes); wipe(birds); } if (d <= 6 && (d < 6 || quick)) { wipe(beasts); wipe(people); }
  if (d > 5 && !fishes.length) { fillSea(); } if (d > 5 && !birds.length) fillAir(); if (d === 5) { wipe(fishes); wipe(birds); perch(); }
  if (d === 7 && !beasts.length) { PAIRS.forEach((p, i) => settle(p, i, true)); folk(true); }
  lights(d);
  const F = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 6, 6: 3, 7: 6 }; if (d === 3) { face(0, 6); mark(0); } else if (d === 6) dealPair(); else face(F[d], d === 5 ? 24 : 20); if (quick) { view.yaw = view.ty; view.pitch = view.tp; }
  if (d === 4) dealLights();
  if (d === 7) { face(6, 50); view.zt = 1; if (quick) { view.zoom = 1; view.yaw = view.ty; view.pitch = view.tp; } } else if (quick) view.zoom = 0;
}
const wipe = a => { for (const o of a) (o.g || o.m).removeFromParent(); a.length = 0; };
// ---- day 1
let rubShare = 0, lastRub = null, rubSound = 0;
function rub(x, y, lx, ly) {
  const S = Math.min(W, H) * .15, n = Math.max(1, Math.ceil(Math.hypot(x - lx, y - ly) / (S * .4)));
  for (let k = 1; k <= n; k++) { const X = (lerp(lx, x, k / n)) / W * MW, Y = (1 - lerp(ly, y, k / n) / H) * MH, rx = S / W * MW, ry = S / H * MH; for (let j = Math.max(0, Math.floor(Y - ry)); j <= Math.min(MH - 1, Y + ry); j++) for (let i = Math.max(0, Math.floor(X - rx)); i <= Math.min(MW - 1, X + rx); i++) { const q = 1 - Math.hypot((i + .5 - X) / rx, (j + .5 - Y) / ry); if (q > 0) { const a = (j * MW + i) * 4; mdat[a] = Math.min(255, mdat[a] + q * 230); } } }
  mask.needsUpdate = true; let s = 0; for (let i = 0; i < mdat.length; i += 4) s += mdat[i] > 110 ? 1 : 0; rubShare = s / (MW * MH);
  if (CLK - rubSound > .16) { rubSound = CLK; snd.play('rub'); if (Math.random() < .5) snd.play('sparkle'); }
  wbits.burst(onPlane(x, y, 4.4), t1.set(0, .5, 0), COL.gold, 2, { speed: .5, size: .13, life: .8 }); sim.rubbed(rubShare);
}
// ---- day 2: seven clouds lie on the water
const cpos = [[0, -.1], [-1.55, .55], [1.5, .75], [-.75, 1.45], [.95, -1.1], [-1.4, -1.0], [.65, 1.75]];
function placeCloud(c, dt) {
  const [x, y] = cpos[c.i], l = ease(clamp(c.lift, 0, 1)), low = t1.set(x, y, Math.sqrt(Math.max(.2, 9.6 - x * x - y * y))), a = Math.PI * (1.02 + .96 * (c.i / 6)) + .16 * Math.sin(CLK * .09 + c.i * 1.7), hi = t2.set(Math.cos(a) * (3.85 + .25 * Math.sin(c.i * 2.1)), .75 + 1.35 * Math.sin(c.i * 2.3 + .6) + .06 * Math.sin(CLK * .7 + c.i), Math.sin(a) * 3.85);
  c.m.position.copy(low).lerp(hi, l); if (c.held && !c.up) c.m.position.y += c.held; c.m.position.y += .04 * Math.sin(CLK * 1.3 + c.i * 2) * (1 - l); const s = c.s * lerp(1.12, .62, l) * (1 + (c.sq || 0)); c.m.scale.set(s, s * lerp(.72, 1, l), s); c.m.rotation.y = .25 * Math.sin(c.i * 5) * (1 - l) + (Math.PI / 2 - a) * l;
}
function liftCloud(i) { const c = clouds[i]; if (!sim.liftCloud(i)) return false; c.up = true; const from = c.held; snd.play('whoosh'); wbits.burst(c.m.position, UP, COL.drop, 12, { speed: 1, size: .15, life: 1 }); tw(1.6, t => { c.lift = t; c.held = from * (1 - t); }); return true; }
// ---- day 3
const ringG = new T.TorusGeometry(.42, .028, 8, 44); ringG.rotateX(Math.PI / 2); const ring = new T.Mesh(ringG, new T.MeshBasicMaterial({ color: '#fff3b8', transparent: true, opacity: .9, toneMapped: false })), ring2 = new T.Mesh(ringG, ring.material); ring.add(ring2); ring.visible = false; planet.add(ring); let marked = null;
function mark(i, d) { marked = i; ring.visible = i !== null; if (i !== null) stand(ring, d || REG[i].c, sim.day === 3 && sim.part === 1 ? .04 : .2, 0); }
const nextLand = () => { let b = -1, bd = 9; for (let i = 0; i < 7; i++) if (!sim.done.has((sim.part === 1 ? 'l' : 'g') + i)) { const a = Math.abs(((view.ty + REG[i].lon) % 6.28318 + 9.42478) % 6.28318 - 3.14159); if (a < bd) { bd = a; b = i; } } return b; };
const nearLand = d => { let b = -1, m = .62; REG.forEach((g, i) => { const a = g.c.angleTo(d); if (a < m) { m = a; b = i; } }); return b; };
function raise(i) {
  if (!sim.raiseLand(i)) return false; snd.play('rise'); const g = REG[i], from = U.rise.value[i]; mark(null); shake = .5;
  tw(1.5, t => { U.rise.value[i] = lerp(from, 1, back(ease(t))); if (t < .7 && Math.random() < .7) { const a = rnd(6.283); t1.set(-g.c.z, 0, g.c.x).normalize(); t2.crossVectors(g.c, t1); const p = g.c.clone().addScaledVector(t1, Math.cos(a) * g.r * .8).addScaledVector(t2, Math.sin(a) * g.r * .8).normalize(); bits.burst(p.clone().multiplyScalar(R0 + .06), p, COL.drop, 3, { speed: .8, size: .13, life: .7, grav: 2.5 }); } }, () => { U.rise.value[i] = 1; });
  tw(.1, () => {}, () => { if (sim.day === 3 && sim.part === 1 && sim.count < 7) { const n = nextLand(); face(n, 6); mark(n); } }, 1.25); return true;
}
function growLand(i, d) {
  if (!sim.growLand(i)) return false; snd.play('grow'); mark(null); bits.burst(d.clone().multiplyScalar(R0 + .25), d, COL.petal, 16, { speed: .9, size: .15, life: 1.2 });
  tw(1.6, t => { U.grow.value[i] = t; }, () => { U.grow.value[i] = 1; }); for (const p of PL) if (p.land === i) { p.go = 1; p.w = .1 + p.d.angleTo(d) * 1.8 + Math.random() * .25; }
  tw(.1, () => {}, () => { if (sim.day === 3 && sim.part === 2 && sim.count < 7) { const n = nextLand(); face(n, 18); mark(n); } }, 1.7); return true;
}
// ---- day 4: a shelf of lights to drag up
const HZ = 4.2; let shelf = [];
const skySpot = i => { const e = portrait; if (i === 0 && !e && H < 520 && mode === 'title') return [.13, .77]; if (i === 0) return e ? [.2, .20] : [.13, .27]; if (i === 1) return e ? [.8, .82] : [.86, .28]; const s = e ? [[.92, .69], [.92, .95], [.08, .94], [.09, .79], [.30, .72]] : [[.80, .84], H < 520 ? [.71, .90] : [.95, .15], [.95, .52], [.80, .56], [.93, .74]]; return s[i - 2]; };
const lightO = i => i === 0 ? sunO : i === 1 ? moonO : starO[i - 2];
const unit = () => { const a = onPlane(0, H / 2, HZ), b = onPlane(W, H / 2, HZ); return (b.x - a.x) / W; };
const Lsize = i => { const k = unit() * Math.min(W, H); return i === 0 ? k * (portrait ? .20 : .22) : i === 1 ? k * (portrait ? .19 : .20) : k * .115 / .5; };
function lights(d) { for (let i = 0; i < 7; i++) { const o = lightO(i); o.visible = d > 4; o.home = null; o.placed = d > 4; o.pop = 1; if (d > 4) { const [x, y] = skySpot(i); o.position.copy(onPlane(x * W, y * H, HZ - 9)); } } }
function dealLights() { tray = LIGHTS.map((k, i) => ({ kind: 'light', i, o: lightO(i) })); tray.forEach((t, n) => { t.o.visible = true; t.o.placed = false; t.o.pop = 0; tw(.5, k => { t.o.pop = back(k); }, null, .2 + n * .12); }); layoutTray(true); }
function clearTray() { for (const t of tray) if (t.kind === 'pair') { t.o.removeFromParent(); } tray = []; }
const slotScale = o => o.placed ? 1 : .62;
function layoutTray(now) {
  const n = tray.length; tray.forEach((t, k) => {
    if (t.kind === 'light') { const a = ([0, 6, 1, 2, 3, 4, 5][t.i] + .5) / 7, w = Math.min(W * .94, H * 1.25); t.x = W / 2 + (a - .5) * w; t.y = H - Math.max(50, Math.min(W, H) * .125) - parseInt(getComputedStyle(document.body).getPropertyValue('--sb') || 0); } else { t.x = W / 2; t.y = H - Math.max(66, H * (portrait ? .11 : .15)); }
    if (now && !t.held) { t.sx = t.x; t.sy = t.y; } if (t.sx === undefined) { t.sx = t.x; t.sy = t.y; }
  });
  for (let i = 0; i < 7; i++) { const o = lightO(i); if (o?.placed) { o.visible = !(mode === 'title' && i && (portrait || H < 520)); const [x, y] = skySpot(i); o.position.copy(onPlane(x * W, y * H, HZ - 9)); } }
}
const brightAt = (x, y) => { const a = W / H, ax = V(Math.min(a, 1.4), a < 1 ? -1.1 : -.25).normalize(), p = V((x / W * 2 - 1) * a, 1 - y / H * 2); return p.dot(ax) / Math.hypot(a * ax.x, ax.y) < .2; };
function dropLight(t, x, y) {
  if (y > H - Math.min(W, H) * .2) return false; const r = sim.placeLight(t.i, brightAt(x, y)); if (r !== 'placed') { snd.play('back'); return false; }
  tray = tray.filter(q => q !== t); const o = t.o, from = o.position.clone(), s0 = o.scale.x, [sx, sy] = skySpot(t.i), to = onPlane(sx * W, sy * H, HZ - 9); o.placed = true; o.fly = true; const s1 = Lsize(t.i) * 1.25; snd.play(t.i === 0 ? 'light' : 'sparkle');
  tw(1.1, k => { k = ease(k); o.position.lerpVectors(from, to, k); o.position.y += Math.sin(k * 3.14) * .5; o.scale.setScalar(lerp(s0, s1, k)); }, () => { o.fly = false; wbits.burst(o.position, UP, COL.gold, 14, { speed: 1.2, size: .3, life: 1.1 }); });
  if (t.i === 0) { goal.key = 3.3; goal.hemi = 1.35; } if (t.i > 1) goal.stars = Math.min(1, goal.stars + .2); return true;
}
// ---- day 5
function seaNear(d) { if (isSea(d)) return d; const x = V(-d.z, 0, d.x).normalize(), y = V().crossVectors(d, x); for (let r = .05; r < .9; r += .05) for (let a = 0; a < 12; a++) { const q = d.clone().addScaledVector(x, Math.cos(a * .5236) * r).addScaledVector(y, Math.sin(a * .5236) * r).normalize(); if (isSea(q) && heightAt(q) < -.06) return q; } return d; }
function addFish(kind, d) {
  const g = new T.Group(), whale = kind === 'whale', s = whale ? .42 : .34, a = mesh(kind, s), b = mesh(kind, s * .82); g.add(a, b); planet.add(g); d = seaNear(d); const f = { g, kind, d: d.clone(), a, b, h: rnd(6.28), t: 0, o: rnd(5), whale, sp: whale ? .035 : .06 }; fishes.push(f); return f;
}
function fishTick(f, dt) {
  f.t += dt; const t1_ = V(-f.d.z, 0, f.d.x).normalize(), t2_ = V().crossVectors(f.d, t1_), fw = V().addScaledVector(t1_, Math.cos(f.h)).addScaledVector(t2_, Math.sin(f.h)).normalize(); const nx = f.d.clone().addScaledVector(fw, f.sp * dt * (1 - .5 * cur.calm)).normalize(), probe = f.d.clone().addScaledVector(fw, .24).normalize();
  if (heightAt(probe) > -.07) f.h += dt * 1.6; else f.h += dt * .12 * Math.sin(f.o + f.t * .3); if (heightAt(nx) < -.05 || heightAt(nx) < heightAt(f.d)) f.d.copy(nx); const side = V().crossVectors(f.d, fw);
  [f.a, f.b].forEach((m, k) => {
    const off = f.d.clone().addScaledVector(side, k ? .15 * (f.whale ? 1.7 : 1) : 0).addScaledVector(fw, k ? -.1 : .06).normalize(); orient(m, off, fw);
    if (f.whale) { const br = Math.max(0, 1 - f.t / 1.4), y = .02 + .03 * Math.sin(f.t * 1.1 + k * 1.5) + Math.sin(clamp(f.t / 1.6 - k * .12, 0, 1) * 3.14) * .55; m.position.copy(off).multiplyScalar(R0 + y); m.rotateX(-.28 * Math.sin(f.t * 1.1 + k * 1.5 + 1) * .4 - Math.cos(clamp(f.t / 1.6 - k * .12, 0, 1) * 3.14) * (f.t < 1.6 ? .7 : 0)); if ((f.t + k * 1.7) % 5.5 < dt && f.t > 1) bits.burst(off.clone().addScaledVector(fw, .05).multiplyScalar(R0 + .3), off, COL.drop, 12, { speed: .55, up: 1.9, size: .11, life: .9, grav: 1.7 }); }
    else { const P = 3.4 + cur.calm * 3, u = ((f.t - k * .28) % P) / 1.0; const up = u >= 0 && u < 1; m.visible = up; if (up) { m.position.copy(off).addScaledVector(fw, (u - .5) * .42).normalize().multiplyScalar(R0 - .1 + Math.sin(u * 3.1416) * .62); m.rotateX(-(1 - 2 * u) * 1.15); if (u < dt * 1.5 || u > 1 - dt * 1.5) { bits.burst(m.position.clone().normalize().multiplyScalar(R0 + .03), off, COL.drop, 6, { speed: .5, size: .1, life: .5, grav: 2 }); } } }
  });
}
function fillSea() { [[0, 25, -32], [1, 180, 38], [2, -52, 45], [3, 105, -40]].forEach(([k, lon, lat]) => { const f = addFish(SEA[k], dirOf(lon * .01745, lat * .01745)); f.t = 3 + k * .8; }); }
const BK = ['bird1', 'bird2', 'bird3'];
function addBird(k) { const g = new T.Group(); g.pair = [0, 1].map(j => { const b = new T.Group(), m = mesh(BK[k]), l = mesh(BK[k] + 'w'), r = mesh(BK[k] + 'w'); l.position.set(.1, .06, .02); r.position.set(-.1, .06, .02); b.add(m, l, r); b.l = l; b.r = r; b.scale.setScalar(.6 - j * .07); g.add(b); return b; }); planet.add(g); const b = { g, k, st: 'sit', t: rnd(3), a: k * 2.1 }; birds.push(b); return b; }
function perch() { [-.17, .0, .17].forEach((x, k) => { const b = addBird(k), g = REG[6], e = V(-g.c.z, 0, g.c.x).normalize(), n = V().crossVectors(g.c, e); b.d = g.c.clone().addScaledVector(e, -x).addScaledVector(n, .02 - .1 * (k === 1)).normalize(); birdTick(b, 0); }); }
function birdTick(b, dt) {
  b.t += dt; const sit = b.st === 'sit'; b.g.pair.forEach((p, j) => {
    const flap = sit ? 0 : Math.sin(b.t * (b.st === 'go' ? 17 : 9) + j * 1.3) * (b.st === 'go' ? .9 : .55); p.l.scale.x = 1; p.r.scale.x = -1;
    if (sit) { p.l.rotation.set(0, .95, -.35); p.r.rotation.set(0, -.95, .35); const off = b.d.clone().addScaledVector(t1.set(-b.d.z, 0, b.d.x).normalize(), j ? .085 : -.06).normalize(); plant1(p, off, heightAt(off) + .1 + Math.max(0, Math.sin(b.t * 2.2 + j * 2 + b.k)) * .03, .5 - j * .9 + .3 * Math.sin(b.t * .7 + j)); return; }
    p.l.rotation.set(0, 0, flap); p.r.rotation.set(0, 0, -flap); const a = b.a - j * .17, inc = .35 + b.k * .22, r = 3.95 + b.k * .13, P = V(Math.cos(a), Math.sin(a * 1 + b.k) * inc, Math.sin(a)).normalize(), P2 = V(Math.cos(a + .03), Math.sin(a + .03 + b.k) * inc, Math.sin(a + .03)).normalize(), f = P2.sub(P).normalize(), pos = P.clone().multiplyScalar(r + .05 * Math.sin(b.t * 1.4 + j)); orient(p, P, f);
    if (b.st === 'go') { const u = clamp((b.t - j * .12) / 2.2, 0, 1), k = ease(u); const from = b.d.clone().multiplyScalar(R0 + heightAt(b.d) + .08); pos.lerpVectors(from, pos, k).normalize().multiplyScalar(lerp(R0 + .2, r, Math.min(1, u * 1.8))); if (u >= 1 && j) { b.st = 'fly'; } } p.position.copy(pos);
  }); if (!sit) b.a += dt * (.34 - .05 * b.k) * (1 - .5 * cur.calm);
}
function flick(i) { const b = birds[i]; if (!b || b.st !== 'sit' || !sim.flick(i)) return false; b.st = 'go'; b.t = 0; b.a = Math.atan2(b.d.z, b.d.x) + .75; snd.play(i ? 'bird' : 'dove'); bits.burst(b.d.clone().multiplyScalar(R0 + .3), b.d, [new T.Color('#ffffff'), new T.Color('#ffe9f0')], 10, { speed: .7, size: .11, life: 1 }); return true; }
function fillAir() { for (let k = 0; k < 3; k++) { const b = addBird(k); b.d = REG[6].c; b.st = 'fly'; } }
function tapSea(d) { const k = sim.tapSea(); if (!k) return false; const f = addFish(k, d); splash(f.d, k === 'whale'); snd.play('splash'); tw(.35, () => {}, () => snd.play(k)); return true; }
const splash = (d, big) => bits.burst(d.clone().multiplyScalar(R0 + .04), d, COL.drop, big ? 26 : 13, { speed: big ? 1.3 : .8, size: big ? .18 : .13, life: .8, grav: 2.6 });
// ---- day 6
const BS = { sheep: .74, camel: .50, lion: .64, lioness: .62, bear: .64, giraffe: .46, elephant: .52, deer: .58, doe: .57 };
function pairObj(p) { const g = new T.Group(); g.a = mesh(p.a, BS[p.a]); g.b = mesh(p.b, BS[p.b] * (p.a === p.b ? .88 : 1)); g.a.position.x = -.42; g.b.position.x = .42; g.a.rotation.y = .5; g.b.rotation.y = -.4; g.add(g.a, g.b); return g; }
function dealPair() { clearTray(); const p = sim.pair; if (!p) return; const o = pairObj(p); o.pop = 0; scene.add(o); tray = [{ kind: 'pair', o, p }]; layoutTray(true); tw(.5, k => { o.pop = back(k); }); const other = [1, -1][sim.count % 2]; look(-REG[p.land].lon + other * .42, -.36); snd.play(p.id); }
function settle(p, i, quick) {
  const g = REG[p.land], e = V(-g.c.z, 0, g.c.x).normalize(), n = V().crossVectors(g.c, e); [p.a, p.b].forEach((k, j) => {
    const s = BS[k] * (j && p.a === p.b ? .88 : 1), m = mesh(k, s), d = g.c.clone().addScaledVector(e, j ? -.135 : .13).addScaledVector(n, j ? .025 : -.02).normalize(), b = { m, id: p.id, k: j, d, home: d.clone(), h: heightAt(d) - .01, s, turn: (j ? -.5 : .55), hop: 0, t: rnd(6), walk: 0, land: p.land }; plant1(m, d, b.h, b.turn); beasts.push(b); planet.add(m); if (!quick) { m.scale.setScalar(.001); tw(.55, t => { m.scale.setScalar(s * Math.max(.01, back(t))); }, null, j * .14); } });
}
function dropPair(t, x, y) {
  const d = onGlobe(x, y, .12); let l = d ? nearLand(d) : -1; const lu = d ? landAt(d) : -1; if (lu >= 0 && l !== sim.pair.land) l = lu; if (d && sim.pair && REG[sim.pair.land].c.angleTo(d) < .6) l = sim.pair.land; if (sim.little && d) l = sim.pair.land;
  if (l < 0) return false; const p = sim.pair, r = sim.settle(l); if (r !== 'home') { snd.play('back'); return false; }
  t.o.removeFromParent(); tray = []; settle(p, sim.count - 1); const c = REG[p.land].c; bits.burst(c.clone().multiplyScalar(R0 + .3), c, COL.gold, 18, { speed: .9, size: .15, life: 1.1 }); snd.play(p.id); face(p.land, 50); view.zt = .92; tw(.1, () => {}, () => { if (sim.day === 6 && sim.playing) dealPair(); }, 3.4); return true;
}
function beastTick(b, dt) { b.t += dt; b.hop = Math.max(0, b.hop - dt); const br = 1 + .012 * Math.sin(b.t * 2.2), hp = b.hop ? Math.abs(Math.sin(b.hop * 6.6)) * .16 : 0, sway = .16 * Math.sin(b.t * .45 + b.k * 2); plant1(b.m, b.d, b.h + hp, b.turn + sway); b.m.rotateX(Math.max(0, Math.sin(b.t * .37 + b.k)) * .05); if (b.pat) { b.m.scale.set(b.s, b.s * br, b.s); } }
function folk(quick) {
  if (people.length) return; const g = REG[6], e = V(-g.c.z, 0, g.c.x).normalize(), n = V().crossVectors(g.c, e); ['man', 'woman'].forEach((k, j) => { const d = g.c.clone().addScaledVector(e, j ? -.1 : .085).addScaledVector(n, -.27).normalize(), m = mesh(k, .46), p = { m, d, s: .46, t: j * 1.7, h: heightAt(d) - .015, turn: j ? -.18 : .2 }; plant1(m, d, p.h, p.turn); planet.add(m); people.push(p); if (!quick) { m.scale.setScalar(.001); tw(1.2, t => m.scale.setScalar(.46 * Math.max(.01, back(ease(t)))), null, 1.2 + j * .5); } });
  if (!quick) { const c = people[0].d.clone().add(people[1].d).normalize(); for (let k = 0; k < 6; k++) tw(.1, () => {}, () => bits.burst(c.clone().multiplyScalar(R0 + .3), c, COL.gold, 14, { speed: .7, size: .17, life: 1.5 }), k * .28); }
}
// ---- what the rules tell us
let shake = 0; function on(ev, x) {
  if (ev === 'say') snd.say(x, sim.phase === 'close' || sim.phase === 'intro');
  else if (ev === 'day') { setup(x, sim.jump); sim.jump = false; if (x > save.reached) { save.reached = x; keep(); } showCard(x); preload(x); }
  else if (ev === 'play') { if (x === 1) hintDark(); if (x === 7) pips.classList.add('off'); }
  else if (ev === 'count') { pip(x); snd.play('count', x); const k = ['n.' + x]; const d = sim.day; if (d === 6) { const p = PAIRS[x - 1]; k.push('animal.' + p.id + (sim.little ? '.little' : '')); } else if (d === 5) { const id = [...sim.done].pop(); if (id === 'b0') k.push('animal.dove' + (sim.little ? '.little' : '')); else if (id === 'f1') k.push('animal.whale' + (sim.little ? '.little' : '')); else if (id === 'f0') k.push('animal.fish' + (sim.little ? '.little' : '')); else if (id[0] === 'b') k.push('d5.' + (sim.little ? 'little.praise' : id === 'b1' ? 'praise.2' : 'praise.3')); } else if (d === 4) { const id = [...sim.done].pop(); const w = id === 's0' ? 'praise.1' : id === 's1' ? 'praise.2' : x === 6 || x === 7 ? 'praise.3' : null; if (w && !(w === 'praise.3' && sim.praisedStars)) { if (w === 'praise.3') sim.praisedStars = true; k.push('d4.' + (sim.little ? 'little.praise' : w)); } } else if (d === 3 && sim.part === 1) { if (x === 6) k.push(sim.little ? 'd3.little.intro' : 'd3.praise.1'); } else if (d === 3) { if (x === 2) k.push(sim.little ? 'd3.little.praise' : 'd3.praise.2'); if (x === 5) k.push(sim.little ? 'd3.little.praise' : 'd3.praise.3'); } else if (x % 2 === 0) k.push(`d${d}.` + sim.praise()); snd.say(k, true); hideHand(); }
  else if (ev === 'part') { pip(0); face(nextLand(), 18); mark(nextLand()); }
  else if (ev === 'back') { snd.say([sim.day === 6 ? 'animal.' + sim.pair.id : 'd4.nudge'], true); if (sim.day === 6) look(-REG[sim.pair.land].lon, -.36); }
  else if (ev === 'nudge') nudge();
  else if (ev === 'people') { face(6, 50); view.zt = 1; folk(); snd.play('people'); }
  else if (ev === 'close') { snd.play('done'); if (x === 1) { goal.dark = 0; goal.split = 1; } if (x === 2) { goal.blue = 1; goal.air = 1; } pips.classList.remove('off'); }
  else if (ev === 'night') { goal.eve = 1; goal.key *= .25; goal.hemi = .8; }
  else if (ev === 'end') { { save.done = 1; keep(); $('#end').classList.add('on'); } }
}
function preload(d) { const L = Object.keys(snd.lines), p = L.filter(k => k.startsWith(`d${d}.`) === true && k.includes('little') === sim.little); snd.preload(p); if (d >= 5) snd.preload(L.filter(k => k.startsWith('animal.') && k.endsWith('little') === sim.little)); snd.preload(L.filter(k => k.startsWith('n.'))); if (d === 1) snd.preload(['quote']); }
// ---- gentle hints: a hand shows the move
let hint = null; const hideHand = () => { hint = null; hand.className = ''; DARK.material.uniforms.hint.value.z = 0; };
function darkSpot() { let b = [.5, .5], m = 1e9; for (let y = 1; y < 6; y++) for (let x = 1; x < 6; x++) { const i = Math.round(x / 6 * MW), j = Math.round(y / 6 * MH), v = mdat[(j * MW + i) * 4] + Math.hypot(x - 3, y - 3); if (v < m) { m = v; b = [x / 6, y / 6]; } } return b; }
function hintDark() { const [x, y] = darkSpot(); DARK.material.uniforms.hint.value.set(x, y, 1); hint = { x: x * W, y: (1 - y) * H, k: 'rub', t: 0 }; }
function nudge() {
  const d = sim.day; if (d === 1) return hintDark(); let p, k = 'tap';
  if (d === 2) { const c = clouds.find(c => !c.up); if (c) { p = toScreen(c.m.position); k = 'up'; } } else if (d === 3) { const i = nextLand(); face(i, sim.part === 1 ? 6 : 18); mark(i); p = { x: W / 2, y: H * (sim.part === 1 ? .46 : .38) }; k = sim.part === 1 ? 'up' : 'tap'; }
  else if (d === 4) { const t = tray.find(t => !t.held); if (t) { const [x, y] = skySpot(t.i); hint = { x: t.x, y: t.y, x2: x * W, y2: y * H, k: 'drag', t: 0 }; return; } } else if (d === 5) { const b = birds.findIndex(b => b.st === 'sit'); if (sim.sea < SEA.length) p = { x: W / 2, y: H * .62 }; else if (b >= 0) { face(6, 24); p = toScreen(wdir(birds[b].d)); k = 'up'; } }
  else if (d === 6 && tray[0]) { look(-REG[sim.pair.land].lon, -.36); hint = { x: tray[0].x, y: tray[0].y, x2: W / 2, y2: H * .33, k: 'drag', t: 0 }; mark(sim.pair.land); tw(5, () => {}, () => mark(null)); return; }
  if (p) hint = { ...p, k, t: 0 };
}
function handTick(dt) { if (!hint) return; hint.t += dt; if (hint.t > 6.5) return hideHand(); const u = (hint.t % 2.1) / 2.1, h = hint; let x = h.x, y = h.y, dn = 1; if (h.k === 'rub') { x += Math.sin(h.t * 5) * 46; y += Math.sin(h.t * 2.5) * 18; } else if (h.k === 'up') { y -= ease(clamp(u * 1.5 - .2, 0, 1)) * Math.min(120, H * .2); dn = u < .8; } else if (h.k === 'drag') { const k = ease(clamp(u * 1.5 - .2, 0, 1)); x = lerp(x, h.x2, k); y = lerp(y, h.y2, k); dn = u < .85; } else dn = (u * 2 % 1) < .4; hand.className = 'on' + (dn ? ' dn' : ''); hand.style.transform = `translate(${x}px,${y}px) scale(${dn ? .92 : 1.06})`; }
// ---- touch
const P = new Map(); const near = (o, x, y, r) => { const s = toScreen(o); return Math.hypot(s.x - x, s.y - y) < r; };
cv.addEventListener('pointerdown', e => {
  if (mode !== 'play') return; e.preventDefault(); snd.unlock(); try { cv.setPointerCapture(e.pointerId); } catch (_) {}
  const x = e.clientX, y = e.clientY, p = { x, y, x0: x, y0: y, t: performance.now(), moved: 0, k: 'spin' }, big = Math.max(48, Math.min(W, H) * .1); if (sim.day === 7) sim.touch(); P.set(e.pointerId, p); const d = sim.day, live = sim.playing;
  if (d === 1) { p.k = 'rub'; if (live) { hideHand(); rub(x, y, x, y); } return; }
  if (d === 2 && live) { let b = null, m = big * 1.9; for (const c of clouds) if (!c.up) { const s = toScreen(c.m.position), q = Math.hypot(s.x - x, s.y - y); if (q < m) { m = q; b = c; } } if (b) { p.k = 'cloud'; p.c = b; b.sq = .08; snd.play('pick'); hideHand(); return; } }
  if ((d === 4 || d === 6) && live) { let b = null, m = big * 1.7; for (const t of tray) if (!t.held) { const q = Math.hypot(t.sx - x, t.sy - y); if (q < m) { m = q; b = t; } } if (b) { p.k = 'carry'; p.o = b; b.held = true; snd.play('pick'); hideHand(); sim.touch(); return; } }
  if (d === 5 && live) { let b = -1, m = big; birds.forEach((q, i) => { if (q.st !== 'sit') return; const s = toScreen(wdir(q.d)), r = Math.hypot(s.x - x, s.y - y - 8); if (r < m && s.y > 0) { m = r; b = i; } }); if (b >= 0) { p.k = 'bird'; p.i = b; hideHand(); return; } }
  const g = onGlobe(x, y); if (d === 3 && live && g) { const i = nearLand(g); if (i >= 0 && sim.part === 1 && !sim.done.has('l' + i)) { p.k = 'land'; p.i = i; hideHand(); bits.burst(REG[i].c.clone().multiplyScalar(R0 + .05), REG[i].c, COL.drop, 5, { speed: .5, size: .1, life: .5, grav: 2 }); return; } }
  if (d === 7 || d === 2 || !live) p.k = 'spin'; view.drag = true; view.auto = 0;
});
cv.addEventListener('pointermove', e => {
  const p = P.get(e.pointerId); if (!p) return; for (const q of (e.getCoalescedEvents?.() || [e]).slice(-6)) step(p, q.clientX, q.clientY);
});
function step(p, x, y) {
  const dx = x - p.x, dy = y - p.y; if (p.k === 'rub') { if (sim.day === 1 && sim.playing && dx * dx + dy * dy > 9) rub(x, y, p.x, p.y); else if (dx * dx + dy * dy <= 9) return; }
  p.moved += Math.hypot(dx, dy); p.x = x; p.y = y; const up = p.y0 - y, S = Math.min(W, H);
  if (p.k === 'cloud') { p.c.held = clamp(up * unit() * .9, -.1, .9); if (up > S * .10) { p.c.sq = 0; liftCloud(p.c.i); p.k = 'none'; } }
  else if (p.k === 'land') { U.rise.value[p.i] = Math.max(U.rise.value[p.i], clamp(up / S * 1.6, 0, .5)); if (up > S * .13) { raise(p.i); p.k = 'none'; } }
  else if (p.k === 'bird') { if (up > S * .06) { flick(p.i); p.k = 'none'; } }
  else if (p.k === 'carry') { p.o.sx = x; p.o.sy = y - S * .05; }
  else if (p.k === 'spin' && p.moved > 7) { const k = 2.6 / Math.min(W, H * 1.1) * (1 - .4 * view.zoom); view.yaw += dx * k; view.pitch = clamp(view.pitch + dy * k, -1.2, .95); if (sim.day !== 7) view.zt = 0; view.vy = dx * k * 60; view.vp = dy * k * 60; view.auto = 0; view.moved = true; }
}
function lift(e) {
  const p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId); const tap = p.moved < 14 && e.type === 'pointerup', x = p.x, y = p.y; view.drag = [...P.values()].some(q => q.k === 'spin');
  if (p.k === 'cloud') { p.c.sq = 0; if (tap) liftCloud(p.c.i); else { const c = p.c, h = c.held; tw(.4, t => { c.held = h * (1 - t); }); } }
  else if (p.k === 'land') { if (tap) raise(p.i); else { const i = p.i, h = U.rise.value[i]; tw(.5, t => { if (!sim.done.has('l' + i)) U.rise.value[i] = h * (1 - t); }); } }
  else if (p.k === 'bird') { if (tap) flick(p.i); }
  else if (p.k === 'carry') { const t = p.o; t.held = false; if (sim.playing) { if (tap && sim.little) { t.kind === 'light' ? dropLight(t, W * skySpot(t.i)[0], H * .2) : dropPair(t, W / 2, H * .4); } else if (e.type === 'pointerup' && !tap) t.kind === 'light' ? dropLight(t, t.sx, t.sy) : dropPair(t, t.sx, t.sy); } }
  else if (tap && p.k === 'spin') tapAt(x, y);
  const v = performance.now(); if (p.k === 'spin' && tap) view.vy = view.vp = 0;
}
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(n, lift);
let restSay = 0;
function tapAt(x, y) {
  const d = onGlobe(x, y), D = sim.day, live = sim.playing, big = Math.max(40, Math.min(W, H) * .075);
  if (D === 3 && sim.part === 2 && live && d) { let i = landAt(d); if (i < 0) i = nearLand(d); if (i >= 0 && !sim.done.has('g' + i)) { growLand(i, d); return; } }
  if (D === 5 && live && d && sim.sea < SEA.length) { tapSea(d); return; }
  // anything can be touched just for fun
  for (const b of beasts) if (vis(b.d) && near(wdir(b.d).multiplyScalar(1.05), x, y, big)) { for (const c of beasts) if (c.id === b.id) c.hop = .95; snd.play(b.id); if (D === 7 && !snd.talking) snd.say(['animal.' + b.id + '.little']); return; }
  for (const p of people) if (vis(p.d) && near(wdir(p.d).multiplyScalar(1.09), x, y, big)) { p.hop = .95; snd.play('people'); bits.burst(p.d.clone().multiplyScalar(R0 + .6), p.d, COL.petal, 8, { speed: .6, size: .12, life: 1 }); return; }
  for (const b of birds) for (const q of b.g.pair) { q.getWorldPosition(t1); if (t1.z > -.5 && near(t1.clone(), x, y, big)) { snd.play(b.k ? 'bird' : 'dove'); b.a += .1; return; } }
  for (const f of fishes) if (vis(f.d) && near(wdir(f.d), x, y, big)) { f.t = 0; splash(f.d, f.whale); snd.play(f.kind); return; }
  for (let i = 0; i < 7; i++) { const o = lightO(i); if (o.visible && o.placed && near(o.position.clone(), x, y, big * 1.3) && !(d && i > 1)) { o.spin = 1; wbits.burst(o.position, UP, COL.gold, 10, { speed: 1.2, size: .28, life: 1 }); snd.play('sparkle'); snd.play('sparkle'); return; } }
  for (const c of clouds) if (c.up && c.m.position.z > 0 && near(c.m.position.clone(), x, y, big * 1.2)) { c.sq = .2; tw(.6, t => { c.sq = .2 * (1 - t) * Math.cos(t * 12); }); for (let k = 0; k < 14; k++) wbits.add(c.m.position.clone().add(V(rnd(.4, -.4), -.15, .1)), V(0, -1.4, 0), COL.drop[1], .09, .8); snd.play('leaf'); return; }
  if (d) { const h = heightAt(d), i = landAt(d); if (h < 0 || U.rise.value[Math.max(0, i)] < .5) { splash(d); snd.play('plop'); } else if (U.grow.value[i] > .5) { let n = 0; for (const p of PL) if (p.d.angleTo(d) < .16) { p.lean = .9; n++; } snd.play(n ? 'leaf' : 'pick'); bits.burst(d.clone().multiplyScalar(R0 + h + .1), d, i === 6 ? COL.petal : COL.leaf, 7, { speed: .5, size: .11, life: .9 }); } else { bits.burst(d.clone().multiplyScalar(R0 + h + .03), d, COL.soil, 6, { speed: .4, size: .12, life: .6 }); } }
  if (D === 7 && live && CLK - restSay > 14 && !snd.talking) { restSay = CLK; snd.say(['d7.' + sim.praise()]); }
}
const vis = d => { t2.copy(d).applyQuaternion(planet.quaternion); return t2.z > -.05; };
// ---- every frame
function update(dt) {
  CLK += dt; U.time.value = CLK; if (mode === 'play') sim.tick(dt); snd.tick();
  for (let i = tweens.length - 1; i >= 0; i--) { const o = tweens[i]; o.t += dt; if (o.t < 0) continue; const k = Math.min(1, o.t / o.dur); o.f(k); if (k >= 1) { const j = tweens.indexOf(o); if (j >= 0) tweens.splice(j, 1); o.end?.(); } }
  for (const k in goal) cur[k] += (goal[k] - cur[k]) * Math.min(1, dt * (k === 'eve' ? 1.4 : 1.5)); const su = SKY.material.uniforms; for (const k of ['light', 'split', 'blue', 'stars', 'eve']) su[k].value = cur[k]; U.warm.value = cur.warm; U.calm.value = cur.calm; U.sunK.value = clamp(cur.key / 3.3, 0, 1) * (1 - cur.eve); DARK.material.uniforms.k.value = cur.dark; DARK.visible = cur.dark > .004; air.material.uniforms.k.value = cur.air * (1 - .5 * cur.eve); air.visible = cur.air > .01; key.intensity = cur.key; hemi.intensity = cur.hemi; key.color.setRGB(1, lerp(.89, .74, cur.warm), lerp(.72, .5, cur.warm)); gl.toneMappingExposure = 1.02 - .45 * cur.eve;
  // turning the world
  const idle = mode === 'title' ? .1 : sim.day === 7 ? .07 : sim.day === 4 ? .04 : 0; if (view.auto) { const k = 1 - Math.exp(-dt * 3.2); view.yaw += (view.ty - view.yaw) * k; view.pitch += (view.tp - view.pitch) * k; if (Math.abs(view.ty - view.yaw) + Math.abs(view.tp - view.pitch) < .004) view.auto = 0; } else if (!view.drag) { view.vy *= Math.exp(-dt * 2.4); view.vp *= Math.exp(-dt * 3.5); view.yaw += view.vy * dt + idle * dt; if (sim.day === 7 && mode === 'play' && Math.abs(view.vp) < .05) { let g = REG[0], m = 9; for (const q of REG) { const a = Math.abs(((view.yaw + q.lon) % 6.28318 + 9.42478) % 6.28318 - 3.14159); if (a < m) { m = a; g = q; } } view.pitch += (g.lat - .87 - view.pitch) * dt * .35; } view.pitch = clamp(view.pitch + view.vp * dt, -1.2, .95); }
  planet.quaternion.setFromAxisAngle(t1.set(1, 0, 0), view.pitch).multiply(Q1.setFromAxisAngle(UP, view.yaw)); if (Math.abs(view.zt - view.zoom) > .001 || view.zoom > .001) { view.zoom += (view.zt - view.zoom) * (1 - Math.exp(-dt * 1.8)); const z = ease(clamp(view.zoom, 0, 1)); cam.position.set(0, 2.55 * z, lerp(view.dist, view.dist * (portrait ? .62 : .52), z)); cam.updateMatrixWorld(); } shake = Math.max(0, shake - dt * .5); planet.position.set(Math.sin(CLK * 41) * shake * .025, Math.cos(CLK * 37) * shake * .025, 0); planet.updateMatrixWorld();
  for (const c of clouds) if (c.m.visible) placeCloud(c, dt); for (const f of fishes) fishTick(f, dt); for (const b of birds) birdTick(b, dt); for (const b of beasts) beastTick(b, dt);
  for (const p of people) { p.t += dt; p.hop = Math.max(0, (p.hop || 0) - dt); plant1(p.m, p.d, p.h + Math.abs(Math.sin(p.hop * 6.6)) * .1, p.turn + .1 * Math.sin(p.t * .8)); p.m.rotateZ(.04 * Math.sin(p.t * 1.6)); }
  for (const p of PL) { if (p.go) { p.w -= dt; if (p.w < 0) { p.go += dt; const k = Math.min(1, (p.go - 1) / .7); p.g = back(k); setPlant(p); if (k >= 1) { p.g = 1; p.go = 0; setPlant(p); } } } if (p.lean) { p.lean = Math.max(0, p.lean - dt); setPlant(p, Math.sin(p.lean * 13) * p.lean * .28); } }
  if (ring.visible) { const s = 1 + .08 * Math.sin(CLK * 3.2); ring.scale.setScalar(s); ring2.scale.setScalar(.6 + .12 * Math.sin(CLK * 3.2 + 1)); }
  // lights and pairs being carried
  const u = unit(), S = Math.min(W, H); for (const t of tray) { if (!t.held) { const k = 1 - Math.exp(-dt * 9); t.sx += (t.x - t.sx) * k; t.sy += (t.y - t.sy) * k; } const o = t.o, gr = t.g = lerp(t.g ?? 0, t.held ? 1 : 0, 1 - Math.exp(-dt * 12)); o.position.copy(onPlane(t.sx, t.sy + (t.kind === 'pair' ? S * .05 : 0), HZ)); if (t.kind === 'light') o.scale.setScalar(Lsize(t.i) * (.62 + .3 * gr) * o.pop); else { o.scale.setScalar(u * S * .19 * (1 + .18 * gr) * o.pop); o.rotation.set(.22, .12 * Math.sin(CLK * 1.3), .1 * gr * Math.sin(CLK * 9)); o.a.position.y = Math.abs(Math.sin(CLK * 2.4)) * .05; o.b.position.y = Math.abs(Math.sin(CLK * 2.4 + 1.2)) * .05; } }
  const far = (cam.position.z - HZ + 9) / (cam.position.z - HZ); for (let i = 0; i < 7; i++) { const o = lightO(i); if (!o.visible) continue; if (o.placed && !o.fly) { const [sx, sy] = skySpot(i); o.position.copy(onPlane(sx * W, sy * H, HZ - 9)); } if (o.placed && !o.fly) o.scale.setScalar(Lsize(i) * .75 * far * (1 + .03 * Math.sin(CLK * 1.7 + i * 2)) * (1 + .3 * (o.spin || 0))); if (o.spin) o.spin = Math.max(0, o.spin - dt * 1.3); if (i === 0) o.petals.rotation.z += dt * (.15 + 3 * (o.spin || 0)); else if (i > 1) o.rotation.z = .14 * Math.sin(CLK * 1.1 + i) + (o.spin || 0) * 5; }
  bits.tick(dt, V()); wbits.tick(dt, V()); handTick(dt);
}
// ---- screens
const show = n => { document.body.dataset.s = n; mode = n; };
function title() { snd.hush(); sim.phase = 'title'; $('#end').classList.remove('on'); card.className = ''; sim.day = 7; setup(7, true); view.zt = view.zoom = .001; look(-REG[6].lon, -.05); view.zt = 0; view.yaw = view.ty; view.pitch = view.tp; goal.warm = cur.warm = 0; goal.key = cur.key = 3.3; days(); snd.setDay(4); show('title'); layoutTray(); cap.className = ''; }
function days() { const b = $('#days'); b.innerHTML = ''; const I = ['', '☀', '☁', '⛰', '★', '🐟', '🦁', '🌙']; for (let d = 1; d <= 7; d++) { const e = document.createElement('button'); e.innerHTML = `<b>${d}</b>`; e.dataset.d = d; e.disabled = d > save.reached; e.setAttribute('aria-label', `Day ${ORD[d]}, ${NAMES[d]}`); e.onclick = () => begin(d); b.append(e); } $('#days').className = save.reached > 1 ? 'on' : ''; $('#big').className = save.little ? '' : 'on'; $('#lil').className = save.little ? 'on' : ''; }
function begin(d) { snd.unlock(); $('#end').classList.remove('on'); sim.little = save.little; sim.jump = true; sim.ended = false; sim.people = false; sim.praisedStars = false; pips.classList.toggle('off', d === 7); show('play'); layoutTray(); snd.hush(); sim.start(d); }
if (parent !== self) { const b = document.createElement('button'); b.className = 'r shelf'; b.setAttribute('aria-label', 'All the games'); b.innerHTML = '<svg viewBox="0 0 24 24" fill="#2a2550"><path d="M12 3 2.500 11.500h3V20h5v-5h3v5h5v-8.500h3z"/></svg>'; b.onclick = () => { snd.hush(); parent.postMessage('shelf', '*'); }; $('#title').append(b); }
$('#go').onclick = () => begin(1); $('#home').onclick = () => { snd.play('pick'); title(); }; $('#again').onclick = () => begin(1); $('#stay').onclick = () => { $('#end').classList.remove('on'); };
$('#big').onclick = () => { save.little = false; keep(); days(); snd.unlock(); snd.play('pick'); }; $('#lil').onclick = () => { save.little = true; keep(); days(); snd.unlock(); snd.say(['title.little'], true); snd.play('pick'); };
const opt = $('#opt'); for (const e of document.querySelectorAll('.gear')) e.onclick = () => { snd.unlock(); opt.classList.add('on'); }; $('#shut').onclick = () => { opt.classList.remove('on'); };
for (const k of ['voice', 'music', 'effects']) { const s = $('#v-' + k), o = $('#o-' + k), paint = () => { s.value = save[k] * 100; o.textContent = save[k] ? 'On' : 'Off'; o.setAttribute('aria-pressed', !!save[k]); }; s.oninput = () => { save[k] = s.value / 100; paint(); snd.levels(); keep(); }; o.onclick = () => { save[k] = save[k] ? 0 : { voice: 1, music: .7, effects: .8 }[k]; paint(); snd.levels(); keep(); }; paint(); }
const wb = $('#o-words'), wp = () => { wb.textContent = save.words ? 'On' : 'Off'; wb.setAttribute('aria-pressed', save.words); }; wb.onclick = () => { save.words = !save.words; wp(); keep(); if (!save.words) cap.className = ''; }; wp();
document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('touchmove', e => { if (!e.target.closest('#opt,#end')) e.preventDefault(); }, { passive: false });
// ---- run
let last = 0, slow = 0, frames = 0, lost = false;
function frame(now) { if (test) return; requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || .016), raw = now - last; last = now; if (document.hidden || lost) return; update(dt); gl.render(scene, cam); if (raw < 200) { slow = slow * .97 + raw * .03; if (++frames > 90 && slow > 30 && ratio > 1) { ratio = Math.max(1, ratio - .35); frames = 0; slow = 16; resize(); } } }
document.addEventListener('visibilitychange', () => { last = performance.now(); if (!snd.c) return; if (document.hidden) snd.c.suspend(); else snd.c.resume().catch(() => {}); });
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; }); cv.addEventListener('webglcontextrestored', () => { lost = false; mask.needsUpdate = true; });
(async () => {
  try {
    const [m, l] = await Promise.all(['data/models.json', 'data/lines.json'].map(f => fetch(f).then(r => { if (!r.ok) throw Error(f); return r.json(); }))); snd.lines = l; snd.fetchPack(); for (const k in m) GEO[k] = unpack(m[k]);
    buildPlants(); buildSky(); buildThings(); resize(); title(); $('#note').textContent = l['grownup.note']; $('#thought').textContent = l['grownup.thought'];
    if (test) { update(.016); } else { gl.compile(scene, cam); requestAnimationFrame(t => { last = t; frame(t); }); } $('#load').remove(); window.__ready = true;
  } catch (e) { console.error(e); $('#load').innerHTML = 'The game could not load. <button onclick="location.reload()">Try again</button>'; }
})();
window.__lt = { sim, snd, save, view, U, cur, goal, begin, title, update, draw: () => gl.render(scene, cam), tick: (s, d = .05) => { for (let t = 0; t < s; t += d) update(d); }, toScreen, wdir, REG, clouds, birds, fishes, beasts, people, get tray() { return tray; }, get PL() { return PL; }, gl, skySpot, face, nextLand, get mode() { return mode; } };
