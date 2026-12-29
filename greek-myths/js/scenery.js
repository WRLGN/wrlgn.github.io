// Scenery: ground grain, contact shadows, clouds that stay in view, and hazy far mountains.
// Add ?look=old to a game's address to see it without these.
import * as T from 'three';
export const RICH = !/[?&]look=old/.test(location.search);
// ---- one small repeating picture: r soft patches, g grass strokes, b pebbles and grit, a sand ripples
let grainT;
function grain() {
  if (grainT) return grainT; const N = 256, d = new Uint8Array(N * N * 4), H = (x, y, s) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1274126177); n = Math.imul(n ^ n >>> 13, 1103515245); return ((n ^ n >>> 16) >>> 0) / 4294967295; }, f = t => t * t * (3 - 2 * t);
  const wrap = (x, y, P, s) => { const X = Math.floor(x), Y = Math.floor(y), u = f(x - X), v = f(y - Y), q = (a, b) => H((a % P + P) % P, (b % P + P) % P, s); return (q(X, Y) * (1 - u) + q(X + 1, Y) * u) * (1 - v) + (q(X, Y + 1) * (1 - u) + q(X + 1, Y + 1) * u) * v; }, fbm = (x, y, P, s) => .5 * wrap(x * P, y * P, P, s) + .27 * wrap(x * P * 2, y * P * 2, P * 2, s + 1) + .15 * wrap(x * P * 4, y * P * 4, P * 4, s + 2) + .08 * wrap(x * P * 8, y * P * 8, P * 8, s + 3);
  const G = new Float32Array(N * N).fill(.5), B = new Float32Array(N * N).fill(.5), r = (i, s) => H(i, 77, s);
  for (let i = 0; i < 2600; i++) { const x = r(i, 1) * N, y = r(i, 2) * N, L = 5 + 9 * r(i, 3), a = (r(i, 4) - .5) * 1.1, v = r(i, 5) < .5 ? .26 : .78; for (let k = 0; k < L; k++) { const w = 1 - k / L, X = Math.round(x + Math.sin(a) * k + N) % N, Y = Math.round(y - Math.cos(a) * k + N * 2) % N, j = Y * N + X; G[j] += (v - G[j]) * (.35 + .45 * w); const j2 = Y * N + (X + 1) % N; G[j2] += (v - G[j2]) * .35 * w; } }
  for (let i = 0; i < 620; i++) { const x = r(i, 6) * N, y = r(i, 7) * N, R = 1 + 3.2 * r(i, 8) ** 3, v = r(i, 9) < .5 ? .25 : .74; for (let b = -5; b <= 5; b++) for (let a = -5; a <= 5; a++) { const q = Math.hypot(a, b) / R; if (q > 1.25) continue; const j = ((Math.round(y) + b + N) % N) * N + (Math.round(x) + a + N) % N, k = Math.min(1, (1.25 - q) * 2); B[j] += (v + (b < 0 ? .12 : -.12) * q - B[j]) * k * .8; } }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, u = x / N, v = y / N, m = fbm(u, v, 4, 11), w = Math.sin((v * 9 + .55 * fbm(u, v, 3, 31) + .25 * Math.sin(u * 6.2832)) * 6.2832); d[i * 4] = 255 * Math.min(1, Math.max(0, .5 + (m - .5) * 1.7)); d[i * 4 + 1] = 255 * G[i]; d[i * 4 + 2] = 255 * Math.min(1, Math.max(0, B[i] + (H(x, y, 5) - .5) * .16)); d[i * 4 + 3] = 255 * (.5 + .5 * w); }
  const t = grainT = new T.DataTexture(d, N, N); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 2; t.needsUpdate = true; return t;
}
// how much of each: big soft patches, grass strokes, grit, ripples
const MIX = { grass: [.34, .44, 0, 0], dry: [.34, .42, .10, 0], sand: [.20, 0, .16, .13], dirt: [.32, 0, .42, 0], stone: [.24, 0, .24, 0], snow: [.10, 0, .05, .05], mud: [.34, 0, .20, .08], seabed: [.22, 0, .26, .16], ash: [.32, 0, .32, 0], cloud: [.06, 0, 0, 0] };
export function groundMat(g) {
  const m = new T.MeshLambertMaterial({ vertexColors: true }), k = MIX[g] || MIX.grass;
  m.onBeforeCompile = s => { s.uniforms.grainT = { value: grain() }; s.uniforms.gk = { value: new T.Vector4(...k) };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=position.xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vG; uniform sampler2D grainT; uniform vec4 gk;').replace('#include <color_fragment>', `#include <color_fragment>
      { vec4 A=texture2D(grainT,vG*.17), C=texture2D(grainT,vec2(vG.x*.8+vG.y*.6,vG.y*.8-vG.x*.6)*.047);
        float patchy=(C.r-.5)*1.25+(A.r-.5)*.5; float fine=(A.g-.5)*gk.y*1.25+(A.b-.5)*gk.z*1.2+(A.a-.5)*gk.w*smoothstep(.35,.7,C.r+.15);
        diffuseColor.rgb*=1.+patchy*gk.x+fine; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.10,1.02,.82),clamp(patchy*gk.x*2.2,0.,.5)); }`); };
  m.customProgramCacheKey = () => 'ground-grain'; return m;
}
// ---- soft dark patches where things touch the ground: one draw call for all of them
const FEET = new WeakMap(), SHINE = /^(flame|star|stair)$/;
export function feet(g) { // the part of a model within a hand's breadth of its lowest point
  let f = FEET.get(g); if (f) return f; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox, p = g.attributes.position.array, top = b.min.y + Math.max(.1, Math.min(.22, (b.max.y - b.min.y) * .2)); let a = 1e9, c = -1e9, d = 1e9, e = -1e9; for (let i = 0; i < p.length; i += 3) if (p[i + 1] < top) { a = Math.min(a, p[i]); c = Math.max(c, p[i]); d = Math.min(d, p[i + 2]); e = Math.max(e, p[i + 2]); }
  f = { x: (a + c) / 2, z: (d + e) / 2, w: (c - a) / 2, d: (e - d) / 2, y: b.min.y, h: b.max.y - b.min.y }; FEET.set(g, f); return f;
}
export class Contacts {
  constructor(n) {
    this.n = n; this.k = { value: 1 }; const g = new T.PlaneGeometry(2, 2); g.rotateX(-Math.PI / 2); this.sz = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3); g.setAttribute('sz', this.sz);
    const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, uniforms: { k: this.k }, vertexShader: 'attribute vec3 sz; varying vec2 v; varying vec3 s; void main(){ v=position.xz*sz.xy; s=sz; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }',
      fragmentShader: 'uniform float k; varying vec2 v; varying vec3 s; void main(){ vec2 c=s.xy*.42; float d=length(max(abs(v)-c,0.)/(s.xy-c)); float a=1.-smoothstep(0.,1.,d); gl_FragColor=vec4(.05,.055,.075,a*sqrt(a)*s.z*k); }' });
    const o = this.o = new T.InstancedMesh(g, m, n); o.frustumCulled = false; o.renderOrder = 1; o.count = 0; this.fixed = 0; this.q = new T.Quaternion(); this.e = new T.Euler(); this.M = new T.Matrix4(); this.P = new T.Vector3(); this.S = new T.Vector3(); this.N = new T.Vector3(); this.Y = new T.Quaternion(); this.U = new T.Vector3(0, 1, 0);
  }
  clear() { this.fixed = this.o.count = 0; }
  put(W, f, x, y, z, r, s, room) { // y is where the thing stands
    const i = this.o.count; if (i >= this.n) return; const c = Math.cos(r), n = Math.sin(r), X = x + (f.x * c + f.z * n) * s, Z = z + (f.z * c - f.x * n) * s, gy = W.h(X, Z), up = y + f.y * s - gy; if (up > 1.1 || up < -1.5 || W.waterM && gy < W.waterM.position.y + .02) return;
    const hw = f.w * s, hd = f.d * s, m = Math.min(.5, .16 + .25 * Math.min(1.6, f.h * s)), far = Math.max(0, up) / 1.1; this.S.set(hw + m + far * .2, 1, hd + m + far * .2); this.sz.setXYZ(i, this.S.x, this.S.z,   .46 * Math.min(1, f.h * s / .35) * (1 - far) ** 2);
    const e = .25; this.N.set(W.h(X - e, Z) - W.h(X + e, Z), 2 * e, W.h(X, Z - e) - W.h(X, Z + e)).normalize(); this.q.setFromUnitVectors(this.U, this.N).multiply(this.Y.setFromAxisAngle(this.U, r)); this.P.set(X, gy + (room ? .024 : .018), Z); this.o.setMatrixAt(i, this.M.compose(this.P, this.q, this.S)); this.o.count++;
  }
  still(W, g, list) { const f = feet(g); for (const p of list) this.put(W, f, p.x, p.y + .05, p.z, p.r, p.s); this.fixed = this.o.count; }
  tick(W, k) { this.k.value = k; this.o.count = this.fixed; for (const t of W.things) { if (!t.g.visible || t.g.parent !== W.root || SHINE.test(t.mesh?.name) || !t.mesh?.visible || t.o.fly) continue; const s = t.s * t.k; if (s < .05) continue; if (Math.abs(t.b.rotation.x) > .6 || Math.abs(t.b.rotation.z) > .6) { const f = feet(t.mesh.geometry), p = t.g.position, y = t.b.rotation.x, z = t.b.rotation.z; this.put(W, { x: -Math.sin(z) * f.h / 2, z: Math.sin(y) * f.h / 2, w: .2 + Math.abs(Math.sin(z)) * f.h * .4, d: .2 + Math.abs(Math.sin(y)) * f.h * .4, y: 0, h: .5 }, p.x, W.h(p.x, p.z) + Math.max(0, p.y - W.h(p.x, p.z) - .3), p.z, t.g.rotation.y, s, !!W.def?.room); continue; } this.put(W, feet(t.mesh.geometry), t.g.position.x, t.g.position.y + t.b.position.y * s, t.g.position.z, t.g.rotation.y, s, !!W.def?.room); } this.o.instanceMatrix.needsUpdate = this.sz.needsUpdate = true; }
}
// ---- far mountains: two soft hazy ranges in place of a row of blocks
const h1 = (x, s) => { const n = Math.sin(x * 127.1 + s * 311.7) * 43758.5453; return n - Math.floor(n); }, n1 = (x, s) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return h1(i, s) * (1 - u) + h1(i + 1, s) * u; };
export function ranges(R, g, soft) { // soft: rolling green hills instead of mountains
  const green = soft || g === 'grass' || g === 'mud', near = soft && g === 'snow' ? ['#c3d2cf', '#9fb4b8'] : green ? ['#a9bd86', '#7f9a78'] : g === 'snow' ? ['#e6edf5', '#a9b8cc'] : ['#cdb796', '#a08f84'];
  const o = new T.Group(), off = R() * 50; [[-40, soft ? 5 : 4.4, ...near, 1], [-54, soft ? 8 : 7.6, ...(soft ? ['#a7bda0', '#86a199'] : ['#c4b9b0', '#8f90a8']), 2]].forEach(([z0, H, hi, lo, s]) => { const nx = 150, nz = 14, p = [], c = [], ix = [], A = new T.Color(hi), B = new T.Color(lo), q = new T.Color(), W = 74 + s * 12; // ridged height, broad first
    const ht = (x, w) => { const X = x * (soft ? .04 : .055) + off * s; if (soft) return H * (.18 + .75 * n1(X * 1.3, s * 7) + .2 * n1(X * 3.1, s * 7 + 1)); let r = 0, a = 1, f = 1; for (let k = 0; k < 4; k++) { r += a * (1 - Math.abs(2 * n1((X + w * .5 * (k + 1) * .35) * f, s * 7 + k) - 1)); a *= .48; f *= 2.07; } return H * Math.max(0, (r / 1.9 - .22)) * (.62 + .6 * n1(X * .5, 40 + s)); };
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = (i / nx * 2 - 1) * W, t = j / nz, w = (t - .75) * 2, y = ht(x + (h1(i, j) - .5) * .5, w) * (t < .75 ? (t / .75) ** 1.15 : 1 - (t - .75) * 1.2); p.push(x, j ? y - 1.6 : -16, z0 + 10 - t * 13); q.copy(B).lerp(A, Math.min(1, .25 + .75 * n1(x * .5 + y * 1.3, 9 + s))); c.push(q.r, q.g, q.b); }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * (nx + 1) + i; ix.push(k, k + 1, k + nx + 2, k, k + nx + 2, k + nx + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true })); m.renderOrder = 2; o.add(m); }); return o;
}
// ---- a few clouds, kept in the strip of sky that shows whatever the camera does
export function clouds(W, geo, R) {
  const n = 6, C = { storm: ['#8b97ab', .55], night: ['#8f9ccc', .5], lamp: ['#8d7ba8', .5], dim: ['#8f9ccc', .4], grey: ['#dfe4ea', 1], dusk: ['#ffd9c8', .95], dawn: ['#fff0e4', 1], gold: ['#fff7e8', 1] }[W.def?.time?.top ? (W.def.time.sun === 0 ? 'dim' : 'day') : W.def?.time] || ['#ffffff', 1], m = new T.MeshLambertMaterial({ color: C[0], emissive: '#9fb2c8', emissiveIntensity: C[1] < .6 ? .12 : .4, fog: false, transparent: C[1] < 1, opacity: C[1] }), L = [];
  for (let i = 0; i < n; i++) { const c = new T.Mesh(geo, m); c.u = -1.15 + 2.3 * (i + .2 + .6 * R()) / n; c.v = i % 2 ? .2 + .3 * R() : .6 + .35 * R(); c.s = .8 + .55 * R(); W.root.add(c); L.push(c); }
  const v = new T.Vector3(), go = (t, dt) => { const lo = Math.max(.5, Math.min(.86, W.horizon() - .3)), asp = W.cam.aspect; for (const c of L) { c.u += dt * .0035; if (c.u > 1.35) c.u = -1.35; v.set(c.u, lo + (1.02 - lo) * c.v, .5).unproject(W.cam).sub(W.cam.position).normalize(); const D = 92; c.position.copy(W.cam.position).addScaledVector(v, D); c.scale.setScalar(D * .041 * c.s * Math.min(1.25, Math.max(.62, asp * .75))); } }; go(0, 0); return go;
}
// ---- a glow is a flat card standing in the ground: let it fade out near the ground instead of being cut off in a hard line
const gv = new T.Vector3();
export function softGlow(o, t) { const m = o.material, u = { fl: { value: 0 }, fs: { value: 1 } }; m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vY;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvY=dot(vec3(viewMatrix[1]),mvPosition.xyz)+cameraPosition.y;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vY; uniform float fl,fs;').replace('#include <opaque_fragment>', 'diffuseColor.a*=smoothstep(0.,1.,(vY-fl)/fs);\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'soft-glow'; o.onBeforeRender = () => { gv.setFromMatrixPosition(o.matrixWorld); u.fl.value = t.w.h(gv.x, gv.z) + .02; u.fs.value = Math.max(.12, .2 * (o.sc || 1) * t.s); }; }
