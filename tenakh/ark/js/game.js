import * as T from 'three';
import { Sim, PAIRS, BYID, ORDER, BIRDS, TUNE } from './sim.js';
import { U, sky, sea, rain, rainbow, Bits } from './look.js';
import { ground, plants, height, TOPX, TOPZ } from './land.js';
import { Sound } from './audio.js';
const $ = q => document.querySelector(q), V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, back = t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2, rnd = (a = 1, b = 0) => b + Math.random() * (a - b), UP = V(0, 1, 0);
// ---- save
const KEY = 'the-ark.v1', save = { reached: 1, little: false, voice: 1, music: .7, effects: .8, words: true };
try { Object.assign(save, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };
// ---- phone or not: decided once
const small = Math.min(screen.width, screen.height) < 600, Q = small ? { shadow: 1024, dense: .7, land: 80, rain: 420 } : { shadow: 2048, dense: 1, land: 110, rain: 700 };
const test = window.__manual === true;
const cv = $('#c'), gl = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: test });
gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; gl.toneMapping = T.NeutralToneMapping; gl.toneMappingExposure = 1.04;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 1, 260), snd = new Sound(save); scene.fog = new T.Fog('#ffffff', 40, 100);
const key = new T.DirectionalLight('#fff0d4', 3), hemi = new T.HemisphereLight('#eef6ff', '#cfc09a', 1.5), lamp = new T.PointLight('#ffe3c2', 0, 14, 1.2), lamp2 = new T.PointLight('#ffe3c2', 0, 14, 1.2);
key.castShadow = true; key.shadow.mapSize.set(Q.shadow, Q.shadow); key.shadow.bias = -.0007; key.shadow.normalBias = .035; key.shadow.radius = 3; scene.add(key, key.target, hemi);
const SKY = sky(), SEA = sea(), RAIN = rain(Q.rain), BOW = rainbow(), bits = new Bits(small ? 260 : 420); scene.add(SKY, SEA, RAIN, BOW, bits.o); RAIN.visible = BOW.visible = false;
const land = new T.Group(), ark = new T.Group(); scene.add(land, ark); lamp.position.set(-2.6, 3.6, 3.4); lamp2.position.set(2.6, 3.6, 3.4); ark.add(lamp, lamp2);
const C = a => a.map(c => new T.Color(c)), COL = { gold: C(['#ffe28a', '#fff6d8', '#ffc55c']), wood: C(['#f0cf9c', '#d9aa70', '#fff0d0']), drop: C(['#ffffff', '#cdf2ff']), petal: C(['#ff9fc0', '#fff2a8', '#ffffff', '#b9b3ff']), heart: C(['#ff9fb8', '#ffd0dc', '#fff2f5']) };
const soft = m => { m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); }; return m; };
let GEO = {}, RAW = {}; const mat = new T.MeshLambertMaterial({ vertexColors: true }), leafM = soft(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }));
const unb = (s, A) => new A(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer);
function unpack(m) {
  const q = unb(m.p, Uint16Array), p = new Float32Array(q.length), n = q.length / 3, nr = unb(m.nr, Int8Array), cc = unb(m.c, Uint8Array), N = new Float32Array(n * 3), c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const f = k => m.lo[k] + q[i * 3 + k] / 65535 * (m.hi[k] - m.lo[k]); p.set([f(0), f(2), -f(1)], i * 3); N.set([nr[i * 3] / 127, nr[i * 3 + 2] / 127, -nr[i * 3 + 1] / 127], i * 3); for (let k = 0; k < 3; k++) c[i * 3 + k] = (cc[i * 3 + k] / 255) ** 2.2; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setIndex(new T.BufferAttribute(unb(m.i, Uint16Array), 1)); return g;
}
function tuftGeo() { const p = [], n = [], c = [], a = new T.Color('#8d9a3a'), b = new T.Color('#f1e07a'); for (let i = 0; i < 11; i++) { const t = i * 2.4, r = .05 + .02 * i, x = Math.cos(t) * r, z = Math.sin(t) * r, h = .55 + .45 * ((i * 37 % 11) / 11), w = .05, tx = -Math.sin(t) * w, tz = Math.cos(t) * w, lx = Math.cos(t) * .22, lz = Math.sin(t) * .22; p.push(x - tx, 0, z - tz, x + tx, 0, z + tz, x + lx, h, z + lz); for (let k = 0; k < 3; k++) n.push(Math.cos(t) * .35, .93, Math.sin(t) * .35); c.push(a.r, a.g, a.b, a.r, a.g, a.b, b.r, b.g, b.b); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return g; }
// closed eyes: the eye becomes a lid in the colour around it, with a dark line along the bottom
const SLEEP = {};
function sleepGeo(id) {
  if (SLEEP[id]) return SLEEP[id]; const g = GEO[id].clone(), p = g.attributes.position, c = g.attributes.color = GEO[id].attributes.color.clone(), e = RAW[id].e, eyes = [[], []];
  for (let i = e; i < p.count; i++) { const l = c.getX(i) + c.getY(i) + c.getZ(i); if (l < .12 || (Math.abs(c.getX(i) - c.getZ(i)) < .03 && l > .6)) eyes[p.getX(i) > 0 ? 0 : 1].push(i); }
  for (const E of eyes) { if (!E.length) continue; const m = V(), t = V(); let lo = 9, hi = -9; for (const i of E) { t.fromBufferAttribute(p, i); m.add(t); lo = Math.min(lo, t.y); hi = Math.max(hi, t.y); } m.multiplyScalar(1 / E.length); const r = (hi - lo) / 2; let R = 0, G = 0, B = 0, n = 0; for (let i = 0; i < e; i++) if (t.fromBufferAttribute(p, i).distanceTo(m) < r * 2.1) { R += c.getX(i); G += c.getY(i); B += c.getZ(i); n++; } n = n || 1; for (const i of E) { const k = p.getY(i) < m.y - r * .42 ? .12 : .92; c.setXYZ(i, R / n * k, G / n * k, B / n * k); } }
  return SLEEP[id] = g;
}
// ---- the pieces of the scene
const mesh = (n, s = 1) => { const m = new T.Mesh(GEO[n], mat); m.castShadow = m.receiveShadow = true; m.scale.setScalar(s); return m; };
const planks = [], people = [], foods = {}, clouds = []; let ribs, door, ghost, hammer, pile, beasts = [], birds = [], GR;
const HOME = [['noah', -4.6, 3.3], ['wife', -6.1, 2.7], ['son1', -7.6, 3.4], ['lady1', -9, 2.5], ['son2', 4.6, 3.2], ['lady2', 6.1, 2.7], ['son3', 7.6, 3.4], ['lady3', 9, 2.5]];
const BS = { elephant: .62, giraffe: .5, bear: .74, lion: .72, lioness: .7, camel: .62, sheep: .86, deer: .62, doe: .64, rabbit: .74 };   // out in the meadow
const RS = { elephant: .56, giraffe: .47, bear: .62, lion: .6, lioness: .6, camel: .53, sheep: .84, deer: .49, doe: .53, rabbit: .66 };       // in a room
const FLOOR = [.42, 2.36, 3.62], roomAt = p => V(p.x, FLOOR[p.deck], 0);
function build() {
  GR = new T.Mesh(ground(Q.land), new T.MeshLambertMaterial({ vertexColors: true })); GR.receiveShadow = true; land.add(GR);
  const by = {}, d = new T.Object3D(); for (const p of plants(Q.dense)) (by[p.kind] ||= []).push(p);
  for (const k in by) { const g = k === 'tuft' ? tuftGeo() : GEO[k], m = new T.InstancedMesh(g, leafM, by[k].length); m.castShadow = k !== 'tuft' && k[0] !== 'f'; m.receiveShadow = true; m.frustumCulled = false; by[k].forEach((p, i) => { d.position.set(p.x, p.y, p.z); d.rotation.y = p.r; d.scale.setScalar(p.s); d.updateMatrix(); m.setMatrixAt(i, d.matrix); if (k === 'tuft') m.setColorAt(i, new T.Color('#b6e07c')); }); land.add(m); }
  for (const [x, z, s] of [[-8.2, 5.5, .7], [8.6, 6.5, .9], [-11, 9, 1.1], [3.4, 13, .6], [-5, 17, .8]]) { const r = mesh('rock', s); r.position.set(x, 0, z); r.rotation.y = x; land.add(r); }
  ark.add(mesh('body')); ribs = mesh('ribs'); ark.add(ribs);
  for (let i = 0; i < 8; i++) { const g = GEO['plank' + i], c = V(); g.computeBoundingBox(); g.boundingBox.getCenter(c); g.translate(-c.x, -c.y, -c.z); const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.home = c; m.len = g.boundingBox.max.x * 2; ark.add(m); planks.push(m); }
  door = new T.Group(); door.position.set(0, .27, 1.34); door.add(mesh('door')); ark.add(door); door.a = 0;
  ghost = new T.Mesh(GEO.plank0, new T.MeshBasicMaterial({ color: '#ffd257', transparent: true, opacity: .4, depthWrite: false })); ark.add(ghost);
  hammer = new T.Group(); const hh = new T.Mesh(new T.CylinderGeometry(.07, .08, 1.5, 10), new T.MeshLambertMaterial({ color: '#a87648' })), hb = new T.Mesh(new T.BoxGeometry(.34, .36, .8), new T.MeshLambertMaterial({ color: '#77808c' })); hh.position.y = -.75; hammer.add(hh, hb); hammer.visible = false; scene.add(hammer);
  pile = mesh('logs', 1); pile.rotation.y = 1.25; scene.add(pile);
  HOME.forEach(([n, x, z], i) => { const m = mesh(n); scene.add(m); people.push({ m, n, x, z, hx: x, hz: z, y: 0, s: 1, t: i * 1.7, hop: 0, turn: x < 0 ? .3 : -.3 }); });
  for (const p of PAIRS) { const f = mesh('f_' + p.id, p.deck ? .8 : 1.0); f.castShadow = false; f.position.copy(roomAt(p)).add(V(0, .01, 1.02)); f.s = f.scale.x; ark.add(f); foods[p.id] = f; }
  for (let i = 0; i < 9; i++) { const m = new T.Mesh(GEO.cloud, new T.MeshLambertMaterial({ color: '#ffffff', emissive: '#9fb2c8', emissiveIntensity: .4, fog: false })); m.x = -20 + i * 5.1; m.y = 10.5 + 3.2 * ((i * 37 % 10) / 10); m.s = 3.7 + (i * 53 % 10) / 5; m.position.z = -34 - (i % 3) * 5; clouds.push(m); scene.add(m); }
}
// ---- things that change over time
const tweens = []; const tw = (dur, f, end, wait = 0) => { const o = { t: -wait, dur, f, end }; tweens.push(o); return o; }, after = (s, f) => tw(.01, () => {}, f, s);
// ---- light and weather ease toward these
const DAY = { top: '#4d9fe0', bot: '#dff1f6', key: 3.1, kc: '#fff0d6', hemi: 1.45, sun: 1, storm: 0, lamp: 0, rain: 0, cloud: 1, ex: 1.04 };
const LOOK = { day: DAY, late: { ...DAY, top: '#5aa6de', bot: '#fdeccb', kc: '#ffe3b4', key: 3.2 }, inside: { ...DAY, bot: '#e9f3ee', lamp: 6, hemi: 1.6 }, storm: { ...DAY, top: '#1c2744', bot: '#4e6480', kc: '#a9c0ee', key: .75, hemi: .75, sun: 0, storm: 1, lamp: 12, rain: 1, cloud: .36, ex: 1.0 }, morning: { ...DAY, top: '#6aa9e2', bot: '#fdf0e2', kc: '#ffeacb' }, after: { ...DAY, top: '#3f8fdc', bot: '#d9f2f4', sun: .8 } };
const cur = { gy: 0, wy: -1.4 }, goal = { gy: 0, wy: -1.4 }; let rate = 1.4; const colK = ['top', 'bot', 'kc'], numK = ['key', 'hemi', 'sun', 'storm', 'lamp', 'rain', 'cloud', 'ex'];
const lookTo = (n, quick) => { const L = LOOK[n]; for (const k of colK) goal[k] = new T.Color(L[k]); for (const k of numK) goal[k] = L[k]; if (quick || !cur.top) { for (const k of colK) cur[k] = goal[k].clone(); for (const k of numK) cur[k] = goal[k]; } };
const water = (wy, gy, quick) => { goal.wy = wy; goal.gy = gy; if (quick) { cur.wy = wy; cur.gy = gy; } };
// ---- camera: say what must fit, and it finds the distance
let W = 1, H = 1, ratio = 2, portrait = false; const HALF = Math.tan(14 * Math.PI / 180), view = { cy: 3, d: 30, el: .24 }, vgoal = { cy: 3, d: 30, el: .24 }; let shot = 'build';
const SHOTS = {   // [width, height, where the ark's middle sits: share of the screen above the centre, look-at y, tilt] for wide screens, then tall ones
  build: [[16.2, 12.4, .10, 3.5, .25], [14.7, 13, .13, 3.5, .34]], pairs: [[17, 13.2, .14, 3.5, .29], [14.7, 13, .17, 3.5, .36]], rooms: [[15.4, 11.6, .11, 3.5, .15], [14.4, 11, .10, 3.5, .15]], night: [[15, 9.6, .02, 3.4, .13], [14.3, 11, .02, 3.4, .13]],
  birds: [[11, 9.6, -.16, 5.6, .10], [9.4, 12, -.12, 5.6, .10]], door: [[17, 13.2, .10, 3.5, .27], [14.7, 13, .13, 3.5, .34]], bow: [[18, 18.4, -.11, 3.5, .20], [15.6, 16, -.06, 3.5, .24]], title: [[17, 16.5, -.05, 3.5, .19], [15.2, 15, .0, 3.5, .2]] };
function frameTo(n, quick) { shot = n; const [w, h, off, y, el] = SHOTS[n][portrait ? 1 : 0], d = Math.max(h / 2 / HALF, w / 2 / (HALF * cam.aspect)), tot = d * HALF * 2; Object.assign(vgoal, { cy: y - off * tot, d, el }); if (quick) Object.assign(view, vgoal); placeCam(); }
function placeCam() { cam.position.set(0, view.cy + view.el * view.d, view.d); cam.lookAt(0, view.cy, 0); cam.updateMatrixWorld(); const b = Math.min(24, 9 + view.d * .2); Object.assign(key.shadow.camera, { left: -b, right: b, top: b, bottom: -b, near: 1, far: 70 }); key.shadow.camera.updateProjectionMatrix(); key.target.position.set(0, 1, portrait ? 6 : 2); key.position.copy(U.sun.value).multiplyScalar(34).add(key.target.position); }
function resize() { W = innerWidth; H = innerHeight; portrait = H > W * .95; gl.setPixelRatio(Math.min(devicePixelRatio || 1, ratio)); gl.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); SKY.material.uniforms.asp.value = W / H; bits.mat.uniforms.px.value = H * gl.getPixelRatio() / (2 * HALF); frameTo(shot, true); layoutTray(true); spots(); if (mode === 'title') titleSpots(); else if (sim.part === 6) spread(true); family(); bowPlace(); }
addEventListener('resize', resize);
const ray = new T.Raycaster(), ndc = new T.Vector2(), t3 = V(), aim = (x, y) => { ndc.set(x / W * 2 - 1, 1 - y / H * 2); ray.setFromCamera(ndc, cam); return ray.ray; };
const onZ = (x, y, z) => { const r = aim(x, y), t = (z - r.origin.z) / r.direction.z; return r.origin.clone().addScaledVector(r.direction, t); };
const onGround = (x, y) => { const r = aim(x, y); if (r.direction.y > -.02) return null; const t = -r.origin.y / r.direction.y; return r.origin.clone().addScaledVector(r.direction, t); };
// a spot just above the grass under the finger; near the ark it lifts up in front of the boat instead
const onAir = (x, y, h, z0 = 4.8) => { const r = aim(x, y), t = r.direction.y < -.02 ? (h - r.origin.y) / r.direction.y : 1e9, p = r.origin.clone().addScaledVector(r.direction, t); return p.z < z0 || t > 1e8 ? onZ(x, y, z0) : p; };
const toS = v => { t3.copy(v).project(cam); return { x: (t3.x + 1) / 2 * W, y: (1 - t3.y) / 2 * H }; }, ppu = v => H / (2 * HALF * Math.max(1, view.d * 1.02 - v.z)), S = () => Math.min(W, H);
// ---- words on the screen
const cap = $('#cap'), pips = $('#pips'), hand = $('#hand'), card = $('#card');
snd.onLine = k => { if (!k || !save.words || /^n\./.test(k)) { if (!k) cap.className = ''; return; } cap.innerHTML = ''; cap.append(snd.lines[k] || ''); if (k === 'quote') { const s = document.createElement('small'); const h = document.createElement('bdi'); h.className = 'he'; h.dir = 'rtl'; h.lang = 'he'; h.textContent = snd.lines['quote.he']; s.textContent = snd.lines['quote.ref']; cap.append(h, s); } else if (/^heb\./.test(k)) { const h = document.createElement('bdi'); h.className = 'he big'; h.dir = 'rtl'; h.lang = 'he'; h.textContent = snd.lines.heb[k.slice(4) - 1][0]; cap.prepend(h); } cap.className = 'on'; };
const NAMES = ['', 'Build the boat', 'Two by two', 'Rooms for everyone', 'Rain', 'The dove', 'The rainbow'];
const showCard = p => { card.innerHTML = `<b>${NAMES[p]}</b>`; card.className = 'on'; after(2.2, () => { card.className = ''; }); };
const pip = n => { const need = sim.need || 8; if (pips.children.length !== need) pips.innerHTML = '<i></i>'.repeat(need); [...pips.children].forEach((e, i) => { e.className = i < n ? 'on' : ''; }); };
let CLK = 0, mode = 'title', tray = null, trayT = 0, hint = null; const sim = new Sim(on, () => snd.talking);
// ---- people
const BIG = () => portrait ? .68 : 1;
function family(where = famAt) { famAt = where; people.forEach((p, i) => {
  let x = p.hx * BIG(), z = p.hz + (portrait ? (i % 4) * .5 : 0), s = 1, y = 0; p.m.visible = true;
  if (where === 'room') { x = -.84 + (i % 4) * .56; z = i < 4 ? 1.0 : .1; y = FLOOR[0] + (i < 4 ? 0 : .22); s = i < 4 ? .56 : .6; }
  else if (where === 'deck') { const o = [0, 1, 4, 5].indexOf(i); p.m.visible = o >= 0; x = [-1.15, -2.5, 1.35, 2.7][Math.max(0, o)]; z = 1.32; y = 4.9; s = .86; }
  else if (where === 'none') p.m.visible = false;
  p.x = x; p.z = z; p.y = y; p.s = s; p.turn = where === 'ground' ? (x < 0 ? .3 : -.3) : where === 'deck' ? (x < 0 ? .35 : -.35) : 0;
}); } let famAt = 'ground';
const cheer = (d = 1) => people.forEach((p, i) => { if (p.m.visible) after(i * .06, () => { p.hop = d; }); });
// ---- the ark's own parts
function planksOn(n) { planks.forEach((m, i) => { m.visible = i < n; m.position.copy(m.home); m.rotation.set(0, 0, 0); m.scale.setScalar(1); }); ribs.visible = n < 8; }
let cutK = 0; function cutOpen(open, quick) { const from = cutK, to = open ? 1 : 0; const set = k => { cutK = k; planks.forEach((m, i) => { const e = clamp(k * 1.5 - i * .06, 0, 1), q = ease(e); m.visible = e < .995; m.position.copy(m.home).add(V((i % 2 ? 1 : -1) * q * 5, q * .5, q * 2.2)); m.scale.setScalar(Math.max(.01, 1 - q)); }); door.visible = k < .99; door.scale.setScalar(Math.max(.01, 1 - ease(clamp(k * 1.4, 0, 1)))); ribs.visible = false; }; if (quick || from === to) return set(to); tw(1.1, k => set(lerp(from, to, k))); if (!open) { [.35, .5, .65].forEach(t => after(t, () => snd.play('clunk'))); } else snd.play('whoosh'); }
const doorTo = (a, quick) => { if (quick) { door.a = a; return; } const f = door.a; snd.play('door'); tw(1.3, k => { const q = a > f ? k * k : ease(k); door.a = lerp(f, a, q); }, () => { if (a > 1) for (const s of [-1, 1]) bits.burst(V(s * 1.1, .1, 3.4), UP, COL.wood, 8, { speed: .9, size: .3, life: .8 }); }); }, OPEN = 1.68;
const showFood = (on, quick) => PAIRS.forEach((p, i) => { const f = foods[p.id]; f.visible = on; if (on && !quick) { f.scale.setScalar(.001); tw(.5, k => f.scale.setScalar(f.s * Math.max(.01, back(k))), null, .5 + i * .12); } else f.scale.setScalar(f.s); });
// ---- animals
function beast(id, k, o = {}) { const p = BYID[id], n = k ? p.b : p.a, m = mesh(n), b = { id, k, n, m, x: 0, z: 0, y: 0, s: BS[n] * (k && p.a === p.b ? .88 : 1), rs: RS[n] * (k && p.a === p.b ? .9 : 1), mul: 1, turn: 0, t: rnd(6), hop: 0, st: 'idle', path: null, zz: 0, ...o }; b.dir = b.turn; scene.add(m); beasts.push(b); return b; }
const drop = b => { b.m.removeFromParent(); beasts = beasts.filter(q => q !== b); }, wipe = () => { for (const b of [...beasts]) drop(b); };
const grown = z => clamp(S() * .155 / (ppu({ z }) * 1.2), 1, portrait ? 2.1 : 1.5);   // animals nearer to the child are drawn big enough for a small finger
function walk(b, pts, speed, end) { b.path = pts; b.speed = speed; b.end = end; b.st = 'walk'; }
function beastTick(b, dt) {
  b.t += dt; b.hop = Math.max(0, b.hop - dt); let bob = 0, tilt = 0;
  if (b.path) { const [x, z, y = 0, mul] = b.path[0], dx = x - b.x, dz = z - b.z, d = Math.hypot(dx, dz), st = b.speed * dt; if (mul && !b.m0) { b.m0 = b.mul; b.d0 = Math.max(d, .01); b.y0 = b.y; } if (!mul && !b.d0) { b.d0 = Math.max(d, .01); b.y0 = b.y; b.m0 = b.mul; } const u = 1 - clamp((d - st) / b.d0, 0, 1); b.y = lerp(b.y0, y, u); if (mul) b.mul = lerp(b.m0, mul, u); if (d <= st) { b.x = x; b.z = z; b.y = y; if (mul) b.mul = mul; b.d0 = b.m0 = 0; b.path.shift(); if (!b.path.length) { b.path = null; b.st = 'idle'; const e = b.end; b.end = null; e?.(b); } } else { b.x += dx / d * st; b.z += dz / d * st; b.dir = Math.atan2(dx, dz); } bob = Math.abs(Math.sin(b.t * 9)) * .09 * b.mul; tilt = Math.sin(b.t * 9) * .05; }
  else if (b.st === 'idle') b.dir = b.turn + .18 * Math.sin(b.t * .5 + b.k * 2); else if (b.st === 'held') { b.dir = .35 * Math.sin(b.t * 1.4); tilt = Math.sin(b.t * 10) * .07; bob = .28 * b.mul; }
  let d = b.dir - b.m.rotation.y; d -= Math.round(d / 6.28318) * 6.28318; const ry = b.m.rotation.y + d * Math.min(1, dt * 9), s = b.room ? b.rs : b.s * b.mul, sl = b.sl || 0, br = 1 + (.012 + .02 * sl) * Math.sin(b.t * (2.2 - sl * .9)); b.m.rotation.set(0, ry, tilt + sl * (b.k ? -.13 : .13)); b.m.position.set(b.x, b.y + bob + (b.hop ? Math.abs(Math.sin(b.hop * 6.6)) * .3 * s / .6 : 0), b.z); b.m.scale.set(s * (1 + .06 * sl), s * br * (1 - .2 * sl), s); if (b.pop !== undefined) b.m.scale.multiplyScalar(Math.max(.01, b.pop));
}
// ---- part 2: where the animals stand, given as places on the screen
let SP = [], wave = []; const WAVES = [['lion', 'sheep', 'elephant', 'rabbit'], ['giraffe', 'bear', 'deer', 'camel']], LWAVES = [['lion', 'elephant'], ['sheep', 'giraffe'], ['rabbit', 'bear'], ['camel', 'deer']], MIX = [[0, 1, 2, 3, 2, 0, 3, 1], [0, 1, 1, 0]];
function spots() { const n = sim.little ? 4 : 8, y0 = toS(V(0, 0, 4)).y + H * .035, y1 = H * (portrait ? .9 : .93), cols = portrait || n === 4 ? [.2, .8] : [.1, .33, .67, .9], rows = n / cols.length; SP = []; for (let r = 0; r < rows; r++) cols.forEach((c, i) => { const y = lerp(y0 + H * (portrait ? .03 : .07), y1, rows === 1 ? .6 : r / (rows - 1)), g = onGround(W * (c + (portrait ? .05 * (r % 2 ? 1 : -1) : r && n > 4 ? [.09, .08, -.08, -.09][i] : 0)), y); SP.push(g || V()); }); beasts.forEach(b => { if (b.sp !== undefined && b.st === 'idle' && sim.part === 2) { b.x = SP[b.sp].x; b.z = SP[b.sp].z; b.mul = grown(b.z); } }); }
function nextWave(first) { const L = sim.little ? LWAVES : WAVES, w = L.find(w => w.some(id => !sim.done.has(id))); if (!w) return; wave = w; const seen = {}; MIX[sim.little ? 1 : 0].forEach((q, i) => { const id = w[q], k = seen[id] ? 1 : 0; seen[id] = 1; const p = SP[i], s = p.x < 0 ? -1 : 1, b = beast(id, k, { sp: i, x: s * (Math.abs(onZ(W, H * .7, p.z).x) + 2 + i * .7), z: p.z - 1.5, mul: grown(p.z), turn: -s * .5 }); walk(b, [[p.x, p.z]], 7.5 + i * .4, () => {}); }); snd.play('steps'); after(1.2, () => snd.play(w[0])); }
const mate = b => beasts.find(q => q.id === b.id && q !== b);
function join(b) {
  const m = mate(b); if (!m || !sim.match(b.id, m.id)) return; const q = V((b.x + m.x) / 2, 1.4 * b.mul, (b.z + m.z) / 2); bits.burst(q, UP, COL.heart, 16, { speed: 1.6, size: .42, life: 1.1 }); snd.play(b.id); hideHand();
  [b, m].forEach((a, i) => { a.sp = undefined; a.st = 'wait'; a.hop = .5; const s = i ? .5 : -.5; after(.55 + i * .3, () => walk(a, [[s, 5.6], [s * .8, 3.75, .03, .84], [s * .7, 1.3, .36, .8], [s * 3.2, .2, .42, .7]], 6.2, () => drop(a))); }); after(1.5, () => snd.play('steps'));
  if (sim.playing && wave.every(id => sim.done.has(id))) after(1.7, () => { if (sim.part === 2 && sim.playing) nextWave(); });
}
// ---- parts 1 and 3: the thing waiting at the bottom of the screen
function layoutTray(quick) { if (!tray) return; tray.x = W * .5; tray.y = H * (portrait ? .80 : .855); if (quick) { tray.sx = tray.x; tray.sy = tray.y; } }
function dealPlank() { const i = sim.count; if (i > 7) return; const m = planks[i]; tray = { kind: 'plank', o: m, i, pop: 0, g: 0 }; m.visible = true; layoutTray(true); tw(.4, k => { if (tray?.o === m) tray.pop = back(k); }); ghost.geometry = m.geometry; ghost.position.copy(m.home); ghost.visible = true; }
function dealPair() { const id = sim.guest; if (!id) return; const a = beast(id, 0, { st: 'tray' }), b = beast(id, 1, { st: 'tray' }); tray = { kind: 'pair', id, a, b, pop: 0, g: 0 }; layoutTray(true); tw(.45, k => { if (tray?.a === a) tray.pop = back(k); }); snd.play(id); }
function trayTick(dt) {
  if (!tray) return; const t = tray; if (!t.held && !t.fly) { const k = 1 - Math.exp(-dt * 9); t.sx += (t.x - t.sx) * k; t.sy += (t.y - t.sy) * k; } t.g = lerp(t.g, t.held ? 1 : 0, 1 - Math.exp(-dt * 12));
  if (t.kind === 'plank') { if (t.fly) return; const p = onAir(t.sx, t.sy, .9), s = clamp(W * .5 / (ppu(p) * t.o.len), .2, .85) * (1 + .15 * t.g) * t.pop; t.o.position.copy(p); t.o.scale.setScalar(s); t.o.rotation.set(-.1, 0, .05 * Math.sin(CLK * 2) + .06 * t.g * Math.sin(CLK * 9)); }
  else [t.a, t.b].forEach((b, i) => { const p = onAir(t.sx + (i ? 1 : -1) * S() * .095, t.sy + S() * .07, .05), m = S() * .17 / (ppu(p) * 1.2); b.x = p.x; b.y = p.y + Math.abs(Math.sin(CLK * 2.4 + i * 1.2)) * .08; b.z = p.z; b.mul = m * (1 + .15 * t.g) * Math.max(.01, t.pop); b.dir = i ? -.35 : .35; });
}
function place() { const t = tray; if (!t || t.kind !== 'plank' || !sim.place()) return false; t.fly = true; t.held = false; tray = null; ghost.visible = false; const m = t.o, a = m.position.clone(), s = m.scale.x; tw(.35, k => { const q = ease(k); m.position.lerpVectors(a, t3.copy(m.home).add(V(0, .06, .5)), q); m.scale.setScalar(lerp(s, 1, q)); m.rotation.set(-.05, 0, .035); }, () => snd.play('clunk')); return true; }
function bang(x, y) {
  const m = planks[sim.count], left = 1 - (sim.bang + 1) / (sim.little ? TUNE.bangsLittle : TUNE.bangs), p = m.home.clone().add(V(clamp(onZ(x, y, 2).x - m.home.x, -m.len * .4, m.len * .4), 0, 0)); p.z = 2.2; hammer.visible = true; hammer.position.copy(p).add(V(.0, .9, 1.1)); hammer.scale.setScalar(portrait ? 1.5 : 1.15); tw(.2, k => { hammer.rotation.set(lerp(-.9, .55, k * k), .5, 0); hammer.position.set(p.x, p.y + lerp(1.0, .35, k * k), p.z + lerp(1.1, .45, k * k)); }, () => { bits.burst(p, V(0, .4, 1), COL.wood, 9, { speed: 1.6, size: .3, life: .5 }); snd.play('hammer'); m.position.copy(m.home).add(V(0, .06 * left, .5 * left)); m.rotation.set(-.05 * left, 0, .035 * left); const n = people[0]; n.hop = .3; }); after(.42, () => { hammer.visible = false; }); after(.21, () => sim.hammer());
}
// ---- part 3
function settle(id, quick) { const p = BYID[id], r = roomAt(p), dx = p.deck ? .82 : .88; let L = beasts.filter(b => b.id === id); if (!L.length) L = [beast(id, 0), beast(id, 1)]; L.forEach((b, i) => { const s = i ? 1 : -1, x0 = b.x, y0 = b.y, z0 = b.z, m0 = b.s * b.mul; b.st = 'idle'; b.turn = -s * .42; b.home = r; const end = () => { b.room = true; b.mul = 1; b.x = r.x + s * dx; b.y = r.y; b.z = .25 - .15 * i; }; if (quick) { end(); b.m.rotation.y = b.turn; return; } b.st = 'fly'; b.dir = b.turn; tw(.5, k => { const q = ease(k); b.x = lerp(x0, r.x + s * dx, q); b.y = lerp(y0, r.y, q) + Math.sin(q * 3.14) * .5; b.z = lerp(z0, .25, q); b.mul = lerp(m0, b.rs, q) / b.s; }, () => { end(); b.st = 'idle'; b.hop = .5; }); }); }
function dropPair(id) { const t = tray, g = sim.guest; if (!t || t.kind !== 'pair') return; const r = sim.room(id); t.held = false; if (r !== 'home') { snd.play('back'); return; } tray = null; settle(g); hideHand(); const f = foods[g]; after(.6, () => { bits.burst(f.getWorldPosition(V()).add(V(0, .3, .2)), V(0, .6, 1), COL.gold, 14, { speed: 1.3, size: .3, life: .8 }); snd.play('munch'); tw(1.1, k => { f.scale.setScalar(f.s * (1 - .42 * k) * (1 + .08 * Math.sin(k * 26))); }); }); after(2.1, () => { if (sim.part === 3 && sim.playing) dealPair(); }); }
function roomNear(x, y) { let b = null, m = 1e9; for (const p of PAIRS) { const s = toS(roomAt(p).add(V(0, p.deck ? .55 : .9, .6))), d = Math.hypot((s.x - x) * .8, s.y - y); if (d < m) { m = d; b = p.id; } } const lo = toS(V(0, 0, 1.5)).y + H * .02, hi = toS(V(0, 7, 0)).y; return y < lo && y > hi - H * .08 ? b : null; }
// ---- part 4
const zs = []; let ZT; function zed(p) { ZT ||= (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.font = '800 58px Round,sans-serif'; x.textAlign = 'center'; x.fillStyle = '#fff'; x.fillText('z', 32, 48); return new T.CanvasTexture(c); })(); const o = new T.Sprite(new T.SpriteMaterial({ map: ZT, transparent: true, depthTest: false, fog: false })); o.position.copy(p); o.t = 0; o.renderOrder = 15; scene.add(o); zs.push(o); }
function stroke(id, amt) { const L = beasts.filter(b => b.id === id); if (!L.length || sim.done.has(id) || !sim.playing) return; const v = Math.min(1, (L[0].pet || 0) + amt); L.forEach(b => { b.pet = v; b.sl = v * .55; }); if (v >= 1 && sim.sleep(id)) nap(id); else sim.touch(); }
function nap(id, quick) { beasts.filter(b => b.id === id).forEach(b => { b.pet = 1; const n = b.n; b.m.geometry = sleepGeo(n); b.st = 'sleep'; b.dir = b.turn; const s0 = b.sl || 0; if (quick) b.sl = 1; else tw(.7, k => { b.sl = lerp(s0, 1, k); }); b.zz = .4 + b.k * 1.1; }); if (!quick) snd.play('snore'); }
function storm() { after(.9, () => doorTo(0)); after(2.4, () => { bits.burst(V(0, 1.6, 2), V(0, .3, 1), COL.gold, 22, { speed: 1.4, size: .34, life: 1.2 }); snd.play('light'); family('none'); }); after(3.6, () => { lookTo('storm'); snd.around(.4, 1); frameTo('night'); }); after(4.6, () => { rate = .9; water(.16, 0); }); after(4.9, () => snd.play('thunder')); after(7.2, () => { rate = .5; water(.16, -16); }); }
function inside(quick) { rate = 1.4; water(.16, -16, quick); land.visible = false; family('room'); PAIRS.forEach(p => { if (!beasts.some(b => b.id === p.id)) settle(p.id, true); }); cutOpen(true, quick); showFood(false, true); }
// ---- part 5
const PERCH = V(.1, 5.22, 2.02), hill = () => V(TOPX - .4 + land.position.x, height(TOPX, TOPZ) + cur.gy + 2.7, TOPZ + 2.6); const LEVEL = { raven: -16, dove1: -12.6, dove2: -9.4, dove3: -7, dry: 0 };
function addBird(kind) { const n = kind === 'raven' ? 'raven' : 'bird1', g = new T.Group(), m = mesh(n), l = mesh(n + 'w'), r = mesh(n + 'w'), tg = mesh('twig', 1.15); l.position.set(.1, .06, .02); r.position.set(-.1, .06, .02); r.scale.x = -1; tg.position.set(0, .06, .62); tg.visible = false; g.add(m, l, r, tg); g.l = l; g.r = r; g.tw = tg; const b = { g, kind, st: 'sit', t: rnd(3), s: 1.35 }; g.position.copy(PERCH); scene.add(g); birds.push(b); return b; }
function readyBird(quick) { const k = sim.bird; if (!k) return; let b = birds.find(b => b.st === 'sit'); if (b && b.kind[0] !== k[0]) b = null; if (!b) { b = addBird(k); if (!quick) { b.g.scale.setScalar(.01); b.pop = 0; tw(.5, t => { b.pop = back(t); }); } } b.kind = k; b.g.tw.visible = false; }
function sendBird() {
  const b = birds.find(b => b.st === 'sit'), k = b && sim.send(); if (!k) return false; hideHand(); const h = hill(), P = PERCH, side = portrait ? .55 : 1; snd.play('flap'); snd.play(k === 'raven' ? 'raven' : 'dove'); bits.burst(P, UP, COL.petal, 10, { speed: 1.2, size: .28, life: .9 });
  const R = { raven: [P, V(2 * side, 7.6, -1), V(8 * side, 8.6, -8), V(0, 9.6, -13), V(-9 * side, 9, -10), V(0, 10, -15), V(9 * side, 10, -18), V(24 * side, 12.5, -40)], dove1: [P, V(-2 * side, 7.8, -1), V(-9 * side, 8.6, -9), V(-5 * side, 9, -22), V(6 * side, 9.6, -20), V(6 * side, 8.4, -7), V(1.4, 7, 1), P], dove2: [P, V(2 * side, 7.8, -2), V(7 * side, 8.6, -14), h.clone().add(V(0, 1.6, 0)), V(-4 * side, 9.6, -18), V(-6 * side, 8.4, -7), V(-1.2, 7, 1), P], dove3: [P, V(-3 * side, 8, -2), V(-7 * side, 10, -10), V(2 * side, 10, -20), h] }[k];
  b.path = new T.CatmullRomCurve3(R); b.st = 'fly'; b.u = 0; b.dur = { raven: 8, dove1: 6.6, dove2: 7.4, dove3: 6 }[k]; b.k = k; return true;
}
function birdTick(b, dt) {
  b.t += dt; const g = b.g, s = b.s * (b.pop ?? 1); if (b.st === 'fly') {
    const u0 = b.u; b.u = Math.min(1, b.u + dt / b.dur); const p = b.path.getPoint(b.u), q = b.path.getPoint(Math.min(1, b.u + .02)), f = Math.sin(b.t * 14) * .75; g.position.copy(p); if (b.u < .985) g.lookAt(q.x, lerp(p.y, q.y, .5), q.z); g.l.rotation.set(0, 0, f); g.r.rotation.set(0, 0, -f); g.scale.setScalar(s * (1 + .9 * clamp(-p.z / 20, 0, 1))); if (b.k === 'dove2' && u0 < .43 && b.u >= .43) { g.tw.visible = true; snd.play('sparkle'); }
    if (b.u >= 1) { const k = b.k; if (k === 'raven') { b.st = 'gone'; g.visible = false; } else if (k === 'dove3') { b.st = 'nest'; bits.burst(g.position.clone(), UP, COL.heart, 16, { speed: 2, size: .9, life: 1.6 }); } else { b.st = 'sit'; snd.play('dove'); } sim.home(k); } return;
  }
  const sit = b.st === 'sit'; g.l.rotation.set(0, .95, -.35); g.r.rotation.set(0, -.95, .35); if (sit) g.position.copy(PERCH).add(V(0, Math.max(0, Math.sin(b.t * 2.3)) * .05, 0)); else if (b.st === 'nest') g.position.copy(hill()); g.rotation.set(0, .55 + .3 * Math.sin(b.t * .8), 0); g.scale.setScalar(s * (sit ? 1 : 1.7));
}
// ---- part 6
let bow = { x: 0, y: 0, r: 1 }, bowA = 0; const lo = BOW.material.uniforms.lo.value, hi = BOW.material.uniforms.hi.value;
function bowPlace() { const c = toS(V(0, portrait ? 4.4 : .3, 0)), top = shot === 'title' ? H * .06 : Math.min(118, H * .19); bow = { x: W / 2, y: c.y, r: Math.min(W * .475, c.y - top) }; const z = -21, p = onZ(bow.x, bow.y, z), e = onZ(bow.x + bow.r, bow.y, z); BOW.position.copy(p); BOW.quaternion.copy(cam.quaternion); BOW.scale.setScalar(e.x - p.x); }
const bowSet = n => { for (let i = 0; i < 7; i++) { lo[i] = i < n ? -.3 : 0; hi[i] = i < n ? 3.5 : 0; } };
function paint(x, y) { if (sim.part !== 6 || sim.half !== 2 || !sim.playing) return; const i = sim.count, dx = x - bow.x, dy = bow.y - y, d = Math.hypot(dx, dy); if (i > 6 || d < bow.r * .35 || dy < -bow.r * .12) return; hideHand(); let a = clamp(Math.atan2(dy, dx), 0, 3.1416); if (a < .4) a = 0; if (a > 2.74) a = 3.1416; if (hi[i] - lo[i] < .001) { lo[i] = a; hi[i] = a + .01; } lo[i] = Math.min(lo[i], a); hi[i] = Math.max(hi[i], a); if (Math.random() < .5) { const r = 1 - (i + .5) / 7 * .3, p = onZ(bow.x + Math.cos(a) * bow.r * r, bow.y - Math.sin(a) * bow.r * r, -20); bits.add(p, V(rnd(1, -1), rnd(1, -1), 0), BOW.material.uniforms.col.value[i], 1.1, .8); } if (sim.colour((hi[i] - lo[i]) / 3.1416)) { const a0 = lo[i], b0 = hi[i]; tw(.4, k => { lo[i] = lerp(a0, -.3, k); hi[i] = lerp(b0, 3.5, k); }); } }
function openDoor() { if (!sim.open()) return; hideHand(); doorTo(OPEN); let i = 0; for (const id of ['rabbit', 'lion', 'sheep', 'elephant', 'deer', 'bear', 'camel', 'giraffe']) for (const k of [0, 1]) { const n = i++; after(1.7 + n * .42, () => { if (sim.part !== 6) return; const b = beast(id, k, { x: k ? .5 : -.5, z: .3, y: .42, mul: .8 }), q = OUT[n]; walk(b, [[k ? .45 : -.45, 1.4, .36], [k ? .5 : -.5, 3.8, .03, .9], [q.x * .4, 5, 0], [q.x, q.z, 0, q.m]], 6.5); b.turn = q.x < 0 ? .45 : -.45; if (!k) snd.play(id === 'rabbit' ? 'rabbit' : n % 4 ? 'steps' : id); }); } after(2.5, () => { family('ground'); people.forEach((p, i) => { p.m.scale.setScalar(.01); p.pop = 0; tw(.5, k => { p.pop = back(k); }, null, i * .25); }); }); after(9.6, () => { if (sim.part === 6) { frameTo('bow'); after(1.2, () => { spread(); bowPlace(); BOW.visible = true; }); sim.outside(); } }); }
let OUT = []; function outSpots(n) { const cols = portrait ? [.13, .36, .64, .87] : [.05, .17, .29, .41, .59, .71, .83, .95], rows = 16 / cols.length, old = shot, v = { ...view }; frameTo(n, true); const y0 = toS(V(0, 0, 3.9)).y + H * .02, y1 = Math.min(H * .95, y0 + H * .34); OUT = []; for (let r = 0; r < rows; r++) cols.forEach((c, i) => { const g = onGround(W * (c + (r % 2 ? .04 : -.02)), lerp(y0, y1, rows === 1 ? 0 : r / (rows - 1)) + (i % 2) * H * .02) || V(); OUT.push({ x: g.x, z: g.z, m: clamp(S() * .105 / (ppu(g) * 1.2), .8, 1.7) }); }); frameTo(old, true); Object.assign(view, v); placeCam(); }
function spread(quick) { outSpots('bow'); const O = ['rabbit', 'lion', 'sheep', 'elephant', 'deer', 'bear', 'camel', 'giraffe']; beasts.forEach(b => { const q = OUT[O.indexOf(b.id) * 2 + b.k]; if (!q) return; b.turn = q.x < 0 ? .45 : -.45; if (quick && !b.path) { b.x = q.x; b.z = q.z; b.mul = q.m; } else walk(b, [[q.x, q.z, 0, q.m]], 5); }); }
function titleSpots() { outSpots('title'); beasts.forEach(b => { const O = ['rabbit', 'lion', 'sheep', 'elephant', 'deer', 'bear', 'camel', 'giraffe'], q = OUT[O.indexOf(b.id) * 2 + b.k]; b.x = q.x; b.z = q.z; b.mul = q.m; b.turn = q.x < 0 ? .45 : -.45; }); bowPlace(); }
// ---- set the world as it is at the start of a part
function setup(p, quick) {
  tweens.length = 0; P.clear(); hideHand(); if (tray) { if (tray.a) { drop(tray.a); drop(tray.b); } tray = null; } ghost.visible = hammer.visible = false; card.className = ''; pip(0); for (const z of zs) z.removeFromParent(); zs.length = 0; land.visible = true; rate = 1.4; people.forEach(q => { q.pop = 1; });
  for (const b of birds) if (p !== 6) b.g.removeFromParent(); if (p !== 6) birds = []; if (!(p === 4 && beasts.length === 16 && beasts[0].room) && p !== 6) wipe(); if (p === 6) wipe(); snd.setDay([4, 3, 5, 6, 7, 2, 6][p]); BOW.visible = false; bowSet(0); bowA = 0; pile.visible = p === 1; showFood(p === 3 || p === 4, true); if (p === 3 && !quick) showFood(true);
  const q = quick || p < 4; if (p === 0) { planksOn(8); cutK = 0; door.visible = true; door.scale.setScalar(1); doorTo(OPEN, true); lookTo('after', true); water(-1.4, 0, true); family('ground'); frameTo('title', true); for (const r of PAIRS) for (const k of [0, 1]) beast(r.id, k); titleSpots(); bowSet(7); BOW.visible = true; snd.around(0, 0, 1); return; }
  if (p === 1) { planksOn(0); door.visible = false; lookTo('day', true); family('ground'); frameTo('build', quick); water(-1.4, 0, true); snd.around(0, 0, 1); pile.position.set(portrait ? -4.4 : -6.2, 0, portrait ? 7.5 : 5.6); dealPlank(); }
  if (p === 2) { planksOn(8); door.visible = true; door.scale.setScalar(1); cutK = 0; doorTo(0, true); after(.3, () => doorTo(OPEN)); lookTo('late', quick); family('ground'); frameTo('pairs', true); spots(); water(-1.4, 0, true); snd.around(0, 0, 1); nextWave(true); if (!quick) frameTo('pairs'); }
  if (p === 3) { planksOn(8); door.visible = true; if (quick) doorTo(OPEN, true); family('room'); lookTo('inside', quick); frameTo('rooms', quick); water(-1.4, 0, true); after(.6, () => cutOpen(true)); after(1.9, () => { if (sim.part === 3) dealPair(); }); snd.around(0, 0); }
  if (p === 4) { if (quick) { cutOpen(true, true); PAIRS.forEach(r => settle(r.id, true)); lookTo('inside', true); water(-1.4, 0, true); family('room'); door.a = OPEN; frameTo('rooms', true); snd.around(0, 0); } after(.1, () => cutOpen(false)); after(.2, () => { door.visible = true; }); storm(); }
  if (p === 5) { rate = 1.4; if (cutK) cutOpen(false, quick); else { planksOn(8); door.visible = true; door.scale.setScalar(1); } door.a = 0; lookTo('morning', quick); family('deck'); frameTo('birds', quick); water(.16, -16, quick); if (quick) cur.gy = -16; readyBird(quick); snd.around(1, 0); }
  if (p === 6) { birds = birds.filter(b => b.st === 'nest' || (b.g.removeFromParent(), false)); planksOn(8); cutK = 0; door.visible = true; door.scale.setScalar(1); if (sim.jump || quick) door.a = 0; lookTo('after', quick); family('none'); frameTo('door', quick); if (quick) water(-1.4, 0, true); else { rate = 1.6; water(-1.4, 0); } outSpots('door'); snd.around(0, 0, 1); }
}
// ---- what the rules tell us
const lit = s => sim.little ? s + '.little' : s;
function on(ev, x) {
  if (ev === 'say') snd.say(x, sim.phase === 'close' || sim.phase === 'intro');
  else if (ev === 'part') { const j = sim.jump; sim.jump = false; setup(x, j); if (x > save.reached) { save.reached = x; keep(); } showCard(x); preload(x); }
  else if (ev === 'play') { if (x === 4) inside(); if (x === 3) food(); }
  else if (ev === 'placed') { }
  else if (ev === 'count') {
    const { n, id } = x, p = sim.part, k = []; pip(n); if (p !== 6) snd.play('count', n);
    if (p === 1) { k.push('n.' + n); cheer(.5); if (n === 2 || n === 4 || n === 6) k.push(sim.praise()); if (n < 8) after(.45, () => { if (sim.part === 1 && sim.playing) dealPlank(); }); else { bits.burst(V(0, 3, 2.4), V(0, .4, 1), COL.gold, 40, { speed: 3, size: .5, life: 1.4 }); after(.5, () => { door.visible = true; door.scale.setScalar(.01); doorTo(0, true); tw(.4, k => door.scale.setScalar(back(k))); snd.play('clunk'); cheer(1); }); } }
    else if (p === 2) k.push('p2.count.' + n, lit('animal.' + id)); else if (p === 3) { if (n % 2 || sim.little) k.push(sim.praise()); if (n < 8) after(2.2, food); }
    else if (p === 4) { if (n % 2) k.push(sim.praise()); } else if (p === 5) birdBack(id); else if (p === 6) { snd.play('band', n); k.push('p6.color.' + n); if (n === 7) { k.push(sim.little ? 'p6.little.praise' : 'p6.praise.3'); cheer(1); beasts.forEach(b => { b.hop = .95; }); } }
    if (k.length && (sim.phase !== 'intro' || p > 1)) { if (sim.phase !== 'intro') snd.hush(); snd.say(k); }
  } else if (ev === 'back') { food(); if (tray) tray.held = false; }
  else if (ev === 'send') snd.say([sim.little ? 'p5.little.praise' : x === 'raven' || x === 'dove2' ? 'p5.praise.1' : 'p5.praise.2'], true);
  else if (ev === 'open') snd.say([sim.little ? 'p6.little.intro' : 'p6.praise.1'], sim.phase !== 'intro');
  else if (ev === 'half') { pip(0); hint = { k: 'arc', t: -2 }; }
  else if (ev === 'nudge') nudge();
  else if (ev === 'asleep') { goal.lamp = 7; goal.key = .5; }
  else if (ev === 'close') { snd.play('done'); if (x === 1 || x === 6) cheer(1.4); if (x === 5) { rate = .5; water(.16, -4.5); } }
  else if (ev === 'turn') { if (x === 5) { rate = .9; water(.16, 0); } }
  else if (ev === 'end') { save.done = 1; keep(); $('#end').classList.add('on'); }
}
const food = () => { const g = sim.guest; if (!g || !sim.playing) return; snd.say(['animal.' + g + (sim.little ? '.little' : '') + '.food']); };
function birdBack(id) {
  const L = [sim.little ? 'p5.little.' + id : 'p5.' + id]; if (id === 'dove2' && !sim.little) L.push('p5.praise.3'); snd.hush(); snd.say(L); if (id === 'dove2') { bits.burst(PERCH.clone().add(V(0, .4, .4)), UP, COL.gold, 22, { speed: 1.4, size: .34, life: 1.3 }); snd.play('light'); } if (id === 'dove3') return; sim.hold = true;
  // a week goes by: the light dims and comes back while the water goes down
  const nx = BIRDS[BIRDS.indexOf(id) + 1]; after(id === 'raven' ? 3.6 : id === 'dove1' ? 4.2 : 5.6, () => { if (id !== 'raven' && !sim.little) snd.say(['p5.wait']); rate = .8; water(.16, LEVEL[nx]); tw(id === 'raven' ? .8 : 2.6, k => { dusk = Math.sin(k * 3.1416) * .72; }, () => { dusk = 0; sim.hold = false; sim.touch(); readyBird(); if (sim.part === 5 && sim.playing) hint = { k: 'up', t: -1.5 }; }); });
}
let dusk = 0;
function preload(p) { const L = Object.keys(snd.lines); snd.preload(L.filter(k => k.startsWith(`p${p}.`) && k.includes('little') === sim.little || k.startsWith(`p${p}.count`) || k.startsWith(`p${p}.color`))); if (p === 1) snd.preload([...L.filter(k => k.startsWith('n.') || k.startsWith('why')), 'title.say']); if (p === 2 || p === 3) snd.preload(L.filter(k => k.startsWith('animal.') && k.includes('little') === sim.little && k.endsWith('food') === (p === 3))); if (p === 6) snd.preload(['quote']); }
// ---- gentle hints: a hand shows the move
function hideHand() { hint = null; hand.className = ''; }
function nudge() {
  const p = sim.part; hint = null;
  if (p === 1) { if (sim.placed) hint = { k: 'bang', t: 0 }; else if (tray) hint = { k: 'plank', t: 0 }; } else if (p === 2) { const b = beasts.find(b => b.st === 'idle' && mate(b)); if (b) { b.hop = .9; mate(b).hop = .9; hint = { k: 'pair', b, t: 0 }; } }
  else if (p === 3 && tray) { hint = { k: 'room', t: 0 }; const f = foods[sim.guest]; tw(3, k => f.scale.setScalar(f.s * (1 + .22 * Math.abs(Math.sin(k * 12.6))))); } else if (p === 4) { const b = beasts.find(b => !sim.done.has(b.id)); if (b) hint = { k: 'pet', b, t: 0 }; } else if (p === 5) hint = { k: 'up', t: 0 }; else if (p === 6) hint = { k: sim.half === 1 ? 'door' : 'arc', t: 0 };
}
function handTick(dt) {
  if (!hint) return; const h = hint; h.t += dt; if (h.t < 0) return; if (h.t > 6.4) return hideHand(); const u = (h.t % 2.1) / 2.1, k = ease(clamp(u * 1.5 - .2, 0, 1)); let a, b, dn = u < .85, x, y;
  if (h.k === 'plank' && tray) { a = { x: tray.sx, y: tray.sy }; b = toS(ghost.position); } else if (h.k === 'room' && tray) { a = { x: tray.sx, y: tray.sy }; b = toS(roomAt(BYID[sim.guest]).add(V(0, .5, .8))); } else if (h.k === 'pair' && mate(h.b)) { a = toS(h.b.m.position.clone().add(V(0, .5, 0))); b = toS(mate(h.b).m.position.clone().add(V(0, .5, 0))); }
  else if (h.k === 'up') { a = toS(PERCH); b = { x: a.x, y: a.y - S() * .28 }; } else if (h.k === 'bang' || h.k === 'door') { a = b = toS(h.k === 'door' ? V(0, 1.4, 1.4) : planks[sim.count].home); dn = (u * 2 % 1) < .4; } else if (h.k === 'pet') { a = toS(h.b.m.position.clone().add(V(0, .5, .5))); b = a; x = a.x + Math.sin(h.t * 3.4) * S() * .06; y = a.y; dn = 1; } else if (h.k === 'arc') { const an = 3.0 - 2.86 * k, r = bow.r * (1 - (sim.count + .5) / 7 * .3); x = bow.x + Math.cos(an) * r; y = bow.y - Math.sin(an) * r; } else return hideHand();
  x ??= lerp(a.x, b.x, k); y ??= lerp(a.y, b.y, k); hand.className = 'on'; hand.style.transform = `translate(${x}px,${y}px) scale(${dn ? .92 : 1.06})`;
}
// ---- touch
const P = new Map(), beastAt = (x, y, r, ok = () => true) => { let b = null, m = r; for (const q of beasts) { if (!ok(q)) continue; const s = toS(q.m.position.clone().add(V(0, .65 * q.m.scale.x / .6, 0))), d = Math.hypot(s.x - x, s.y - y); if (d < m) { m = d; b = q; } } return b; };
cv.addEventListener('pointerdown', e => {
  if (mode !== 'play') return; e.preventDefault(); snd.unlock(); try { cv.setPointerCapture(e.pointerId); } catch (_) {}
  const x = e.clientX, y = e.clientY, p = { x, y, x0: x, y0: y, moved: 0, k: 'none' }, big = Math.max(54, S() * .13), n = sim.part, live = sim.playing; P.set(e.pointerId, p);
  if (n === 1 && live) { if (sim.placed) { p.k = 'used'; if (!hammer.visible) { hideHand(); bang(x, y); } return; } if (tray && !tray.held && Math.abs(y - tray.sy) < big * 1.3 && Math.abs(x - tray.sx) < W * .36) { grab(p, x, y); return; } }
  if (n === 3 && live && tray && !tray.held && Math.hypot(x - tray.sx, y - tray.sy) < big * 1.7) { grab(p, x, y); return; }
  if (n === 2 && live) { const b = beastAt(x, y, big, b => b.sp !== undefined && b.st !== 'held'); if (b) { p.k = 'beast'; p.b = b; b.path = null; b.d0 = b.m0 = 0; b.st = 'held'; const s = toS(V(b.x, 0, b.z)); p.ox = s.x - x; p.oy = s.y - y; snd.play('pick'); hideHand(); sim.touch(); return; } }
  if (n === 4 && live && cutK > .9) { p.k = 'pet'; hideHand(); pet(p, x, y, .06); return; }
  if (n === 5 && live) { const s = toS(PERCH); if (sim.bird && Math.hypot(s.x - x, s.y - y) < big * 2.2) { p.k = 'bird'; hideHand(); return; } }
  if (n === 6 && live && sim.half === 2) { p.k = 'bow'; paint(x, y); return; }
});
const grab = (p, x, y) => { p.k = 'tray'; tray.held = true; p.ox = tray.sx - x; p.oy = tray.sy - y; snd.play('pick'); hideHand(); sim.touch(); };
function pet(p, x, y, amt) { const b = beastAt(x, y, S() * .16); if (!b) return; if (!sim.done.has(b.id)) { stroke(b.id, amt); if (Math.random() < .3) { bits.add(b.m.position.clone().add(V(rnd(.4, -.4), .9, .5)), V(0, .7, 0), COL.heart[Math.random() * 3 | 0], .26, .9); } if (CLK - (p.s || 0) > .3) { p.s = CLK; snd.play('purr'); } } }
cv.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; for (const q of (e.getCoalescedEvents?.() || [e]).slice(-6)) step(p, q.clientX, q.clientY); });
function step(p, x, y) {
  const d = Math.hypot(x - p.x, y - p.y); p.moved += d; const px = p.x, py = p.y; p.x = x; p.y = y;
  if (p.k === 'tray' && tray) { p.ox *= .9; p.oy *= .9; tray.sx = x + p.ox; tray.sy = y + p.oy - S() * .03; }
  else if (p.k === 'beast') { const b = p.b, g = onGround(clamp(x + p.ox, W * .04, W * .96), clamp(y + p.oy, toS(V(0, 0, 4)).y, H * .97)); if (g) { b.x = g.x; b.z = g.z; b.mul = grown(g.z); } const m = mate(b); if (m && m.sp !== undefined) { const s = toS(V(m.x, 0, m.z)), q = toS(V(b.x, 0, b.z)); if (Math.hypot(s.x - q.x, s.y - q.y) < S() * (sim.little ? .3 : .2)) { p.k = 'used'; join(b); } } }
  else if (p.k === 'pet') pet(p, x, y, d / (S() * (sim.little ? .28 : .42)));
  else if (p.k === 'bird') { if (p.y0 - y > S() * .07) { p.k = 'used'; sendBird(); } }
  else if (p.k === 'bow') { const n = Math.ceil(d / 14); for (let i = 1; i <= n; i++) paint(lerp(px, x, i / n), lerp(py, y, i / n)); }
}
function lift(e) {
  const p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId); const ok = e.type === 'pointerup', tap = ok && p.moved < 14, x = p.x, y = p.y, live = sim.playing;
  if (p.k === 'tray' && tray) { tray.held = false; if (!ok || !live) return; if (tray.kind === 'plank') { if (tap ? sim.little : tray.sy < toS(V(0, -.2, 2)).y + H * .02) place(); else if (!tap) snd.play('back'); else tray.pop = 1; } else { if (tap) { if (sim.little) dropPair(sim.guest); else { snd.play(tray.id); food(); } } else { const r = roomNear(x, y); if (r) dropPair(r); else snd.play('back'); } } }
  else if (p.k === 'beast') { const b = p.b, m = mate(b); b.st = 'idle'; if (!live) return; if (tap) { if (sim.little && m) { join(b); return; } b.hop = .9; snd.play(b.id); if (m) after(.45, () => { m.hop = .9; }); } else if (b.sp !== undefined) { const o = beasts.find(q => q !== b && q.id !== b.id && q.sp !== undefined && Math.hypot(toS(q.m.position).x - toS(b.m.position).x, toS(q.m.position).y - toS(b.m.position).y) < S() * .12); if (o) { o.hop = .5; b.hop = .5; snd.play('back'); const g = SP[b.sp]; walk(b, [[g.x, g.z, 0, grown(g.z)]], 7); } } }
  else if (p.k === 'pet') { if (tap) pet(p, x, y, sim.little ? .5 : .3); }
  else if (p.k === 'bird') { if (tap && sim.little) sendBird(); else if (tap) { snd.play(sim.bird === 'raven' ? 'raven' : 'dove'); hint = { k: 'up', t: 0 }; } }
  else if (tap && p.k !== 'used') tapAt(x, y);
}
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(n, lift);
function tapAt(x, y) {
  const n = sim.part, big = Math.max(50, S() * .11); if (n === 6 && sim.half === 1 && sim.playing && !sim.opened) { const s = toS(V(0, 1.4, 1.4)); if (Math.hypot(s.x - x, s.y - y) < Math.max(big * 1.6, ppu(V()) * 2.2) || sim.little) { openDoor(); return; } }
  const b = beastAt(x, y, big); if (b && b.st !== 'sleep') { for (const q of beasts) if (q.id === b.id) q.hop = .95; snd.play(b.id); return; } if (b) { snd.play('snore'); return; }
  for (const p of people) if (p.m.visible) { const s = toS(p.m.position.clone().add(V(0, p.s, 0))); if (Math.hypot(s.x - x, s.y - y) < big * .8) { p.hop = .95; snd.play('people'); bits.burst(p.m.position.clone().add(V(0, 2 * p.s, 0)), UP, COL.petal, 8, { speed: 1.2, size: .26, life: 1 }); return; } }
  for (const c of clouds) { const s = toS(c.position); if (Math.hypot(s.x - x, s.y - y) < big) { c.sq = 1; for (let i = 0; i < 12; i++) bits.add(c.position.clone().add(V(rnd(2, -2), -1, 1)), V(0, -3, 0), COL.drop[1], .4, .8); snd.play('leaf'); return; } }
  if (cur.gy > -1) { const g = onGround(x, y); if (g && g.z > 3) { bits.burst(g, UP, COL.petal, 7, { speed: 1.1, size: .26, life: .9 }); snd.play('leaf'); return; } } else if (y > toS(V(0, .3, 3)).y) { const g = onZ(x, y, 6); bits.burst(g, UP, COL.drop, 12, { speed: 1.8, size: .3, life: .7, grav: 4 }); snd.play('splash'); return; }
  snd.play('pick');
}
// ---- every frame
let frozen = 0;
function update(dt) {
  CLK += dt; U.time.value = CLK; if (mode === 'play') sim.tick(dt); snd.tick();
  for (const o of [...tweens]) { if (!tweens.includes(o)) continue; o.t += dt; if (o.t < 0) continue; const k = Math.min(1, o.t / o.dur); o.f(k); if (k >= 1) { const j = tweens.indexOf(o); if (j >= 0) tweens.splice(j, 1); o.end?.(); } }
  const e = 1 - Math.exp(-dt * 1.5), ew = Math.min(1, dt * rate); for (const k of colK) cur[k].lerp(goal[k], e); for (const k of numK) cur[k] += (goal[k] - cur[k]) * e; cur.wy += (goal.wy - cur.wy) * ew; cur.gy += (goal.gy - cur.gy) * ew;
  const dk = 1 - dusk; U.top.value.copy(cur.top).multiplyScalar(lerp(.18, 1, dk)); U.bot.value.copy(cur.bot).multiplyScalar(lerp(.35, 1, dk)); U.sunK.value = cur.sun * dk; U.storm.value = cur.storm; key.intensity = cur.key * lerp(.25, 1, dk); key.color.copy(cur.kc); hemi.intensity = cur.hemi * lerp(.5, 1, dk); lamp.intensity = lamp2.intensity = cur.lamp; gl.toneMappingExposure = cur.ex; scene.fog.color.copy(U.bot.value);
  const ve = 1 - Math.exp(-dt * 2.2); for (const k in vgoal) view[k] += (vgoal[k] - view[k]) * ve; placeCam(); scene.fog.near = view.d * 1.02 + 8; scene.fog.far = view.d + 78; SEA.material.uniforms.eye.value = view.d; { t3.set(0, cam.position.y - .5, -200).project(cam); SKY.material.uniforms.hz.value = clamp(t3.y - .05, -.6, .9); }
  land.position.y = cur.gy; { const X = sim.part === 5 && sim.phase !== 'turn' ? Math.min(0, onZ(W * .8, H * .5, TOPZ).x - TOPX) : 0; if (cur.gy < -14) land.position.x = X; else land.position.x += (X - land.position.x) * (sim.part === 5 && sim.phase !== 'turn' ? 0 : ew); if (mode === 'title' || sim.part < 5 && sim.part !== 4) land.position.x = 0; } SEA.position.y = cur.wy; SEA.visible = cur.wy > -1.3; SEA.material.uniforms.a.value = clamp((cur.wy + 1.3) / .8, 0, 1); const afloat = clamp(-cur.gy / 4, 0, 1); ark.position.y = .05 * afloat * Math.sin(CLK * .8); ark.rotation.z = .006 * afloat * Math.sin(CLK * .63); RAIN.visible = cur.rain > .02; RAIN.material.uniforms.k.value = cur.rain * 1.1;
  clouds.forEach((c, i) => { c.sq = Math.max(0, (c.sq || 0) - dt); const X = 26 + view.d * .1; c.x += dt * (.16 + .5 * cur.storm); if (c.x > X) c.x = -X; c.position.set(c.x, c.y + (portrait ? view.d * .1 : 0) + (view.cy - 3) * .8, c.position.z); c.scale.set(c.s * (1 + .5 * cur.storm), c.s * (1 + .1 * Math.sin(c.sq * 14)), c.s); c.material.color.setScalar(cur.cloud * dk); c.material.emissiveIntensity = .42 * cur.cloud * dk; });
  door.rotation.x = door.a; if (ghost.visible) ghost.material.opacity = .34 + .2 * Math.sin(CLK * 4);
  trayTick(dt); for (const b of [...beasts]) beastTick(b, dt); for (const b of birds) birdTick(b, dt);
  for (const p of people) { p.t += dt; p.hop = Math.max(0, p.hop - dt); if (!p.m.visible) continue; p.m.position.set(p.x, p.y + Math.abs(Math.sin(p.hop * 6.6)) * .28 * p.s + (famAt === 'ground' ? 0 : ark.position.y), p.z); p.m.rotation.set(0, p.turn + .12 * Math.sin(p.t * .8), .03 * Math.sin(p.t * 1.6)); p.m.scale.setScalar(p.s * Math.max(.01, p.pop ?? 1)); }
  if (sim.part === 4 && mode === 'play') { for (const b of beasts) if (b.st === 'sleep') { b.zz -= dt; if (b.zz < 0) { b.zz = 2.6 + rnd(1); zed(b.m.position.clone().add(V(b.k ? .3 : -.1, b.m.scale.y * 1.5, .6))); } } } for (let i = zs.length - 1; i >= 0; i--) { const z = zs[i]; z.t += dt; z.position.y += dt * .33; z.position.x += Math.sin(z.t * 3) * dt * .15; z.scale.setScalar((.28 + .16 * z.t) * (portrait ? 1.35 : 1)); z.material.opacity = Math.min(1, z.t * 3) * clamp(2.2 - z.t, 0, 1); if (z.t > 2.2) { z.removeFromParent(); z.material.dispose(); zs.splice(i, 1); } }
  if (BOW.visible) { bowA = Math.min(1, bowA + dt); BOW.material.uniforms.a.value = mode === 'title' ? .8 : bowA; BOW.material.uniforms.guide.value = sim.part === 6 && sim.half === 2 && sim.playing ? sim.count : -1; bowPlace(); }
  bits.tick(dt, V()); handTick(dt);
}
// ---- screens
const show = n => { document.body.dataset.s = n; mode = n; };
function title() { snd.hush(); sim.phase = 'title'; $('#end').classList.remove('on'); sim.part = 0; show('title'); setup(0, true); parts(); cap.className = ''; }
function parts() { const b = $('#days'); b.innerHTML = ''; for (let d = 1; d <= 6; d++) { const e = document.createElement('button'); e.textContent = d; e.disabled = d > save.reached; e.setAttribute('aria-label', NAMES[d]); e.onclick = () => begin(d); b.append(e); } b.className = save.reached > 1 ? 'on' : ''; $('#big').className = save.little ? '' : 'on'; $('#lil').className = save.little ? 'on' : ''; }
function begin(d) { snd.unlock(); $('#end').classList.remove('on'); sim.little = save.little; sim.jump = true; sim.ended = sim.opened = false; show('play'); snd.hush(); sim.start(d); }
if (parent !== self) { const b = document.createElement('button'); b.className = 'r shelf'; b.setAttribute('aria-label', 'All the games'); b.innerHTML = '<svg viewBox="0 0 24 24" fill="#2a2550"><path d="M12 3 2.500 11.500h3V20h5v-5h3v5h5v-8.500h3z"/></svg>'; b.onclick = () => { snd.hush(); parent.postMessage('shelf', '*'); }; $('#title').append(b); }
$('#go').onclick = () => begin(1); $('#home').onclick = () => { snd.play('pick'); title(); }; $('#again').onclick = () => begin(1); $('#stay').onclick = () => { $('#end').classList.remove('on'); };
$('#big').onclick = () => { save.little = false; keep(); parts(); snd.unlock(); snd.play('pick'); }; $('#lil').onclick = () => { save.little = true; keep(); parts(); snd.unlock(); snd.say(['title.little'], true); snd.play('pick'); };
const opt = $('#opt'); for (const e of document.querySelectorAll('.gear')) e.onclick = () => { snd.unlock(); opt.classList.add('on'); }; $('#shut').onclick = () => { opt.classList.remove('on'); };
for (const k of ['voice', 'music', 'effects']) { const s = $('#v-' + k), o = $('#o-' + k), paint = () => { s.value = save[k] * 100; o.textContent = save[k] ? 'On' : 'Off'; o.setAttribute('aria-pressed', !!save[k]); }; s.oninput = () => { save[k] = s.value / 100; paint(); snd.levels(); keep(); }; o.onclick = () => { save[k] = save[k] ? 0 : { voice: 1, music: .7, effects: .8 }[k]; paint(); snd.levels(); keep(); }; paint(); }
const wb = $('#o-words'), wp = () => { wb.textContent = save.words ? 'On' : 'Off'; wb.setAttribute('aria-pressed', save.words); }; wb.onclick = () => { save.words = !save.words; wp(); keep(); if (!save.words) cap.className = ''; }; wp();
document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('touchmove', e => { if (!e.target.closest('#opt,#end')) e.preventDefault(); }, { passive: false });
// ---- run
let last = 0, slow = 0, frames = 0, lost = false;
function frame(now) { if (test) return; requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || .016), raw = now - last; last = now; if (document.hidden || lost) return; update(dt); gl.render(scene, cam); if (raw < 200) { slow = slow * .97 + raw * .03; if (++frames > 90 && slow > 30 && ratio > 1) { ratio = Math.max(1, ratio - .35); frames = 0; slow = 16; resize(); } } }
document.addEventListener('visibilitychange', () => { last = performance.now(); if (!snd.c) return; if (document.hidden) snd.c.suspend(); else snd.c.resume().catch(() => {}); });
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; }); cv.addEventListener('webglcontextrestored', () => { lost = false; });
(async () => {
  try {
    const [m, l] = await Promise.all(['data/models.json', 'data/lines.json'].map(f => fetch(f).then(r => { if (!r.ok) throw Error(f); return r.json(); }))); snd.lines = l; snd.fetchPack(); for (const k in m) { GEO[k] = unpack(m[k]); RAW[k] = { e: m[k].e }; }
    build(); lookTo('after', true); show('title'); sim.part = 0; resize(); title(); $('#note').textContent = l['grownup.note'] + ' ' + l['grownup.pairs'] + ' ' + l['grownup.sad']; $('#thought').textContent = l['grownup.thought'];
    if (test) { update(.016); } else { gl.compile(scene, cam); requestAnimationFrame(t => { last = t; frame(t); }); } $('#load').remove(); window.__ready = true; snd.fetchPack();
  } catch (e) { console.error(e); $('#load').innerHTML = 'The game could not load. <button onclick="location.reload()">Try again</button>'; }
})();
window.__ark = { sim, snd, save, view, cur, goal, begin, title, update, draw: () => gl.render(scene, cam), toS, V, planks, people, get beasts() { return beasts; }, get birds() { return birds; }, get tray() { return tray; }, get bow() { return bow; }, get cut() { return cutK; }, mate, roomAt, BYID, PERCH, get ghost() { return ghost; }, gl, get mode() { return mode; } };
