// Made by quran/build/build.py from quran/build/hooks.js. Change it there.
import * as T from 'three';
import { V, lerp, clamp } from '../js/stage.js';
const CRY = { sheep: 'sheep', goat: 'sheep', camel: 'camel', rabbit: 'rabbit', lion: 'lion', elephant: 'elephant', giraffe: 'giraffe', bird1: 'dove', bird2: 'bird', bird3: 'bird', quail: 'bird', raven: 'raven', hoopoe: 'dove', dog: 'dog', cat: 'cat', duck: 'duck', frog: 'frog', donkey: 'camel', bee: 'purr', fish1: 'plop', fish2: 'plop', fish3: 'plop', turtle: 'plop', snail: 'plop' };
const cry = (w, t) => { const n = CRY[t?.o?.m]; if (n) w.snd.play(n); };
const tapCry = { hit(w, i, t) { cry(w, t); } };
// what was hiding hops out and lands in front of its hiding place
const out = (d = 1.1) => ({ hit(w, i, t) { cry(w, t); w.after(.75, () => { const p = t.g.position, y0 = p.y, z0 = p.z, x = p.x; w.tw(.32, u => { p.y = lerp(y0, w.h(x, z0 + d) + (t.o.fly && t.o.m === 'bee' ? .9 : /^bird/.test(t.o.m) ? .35 : 0), u * u); p.z = z0 + d * u; }, () => w.puff(t, 'dust', 6)); }); } });
const still = t => { if (t) t.b.rotation.y = -t.g.rotation.y; };       // keeps facing us while it travels
// something carried by another: follows it every frame
const follow = (a, b, x, y, z = 0) => { if (a && b) a.g.position.set(b.x + x, b.g.position.y + y + b.b.position.y, b.z + z); };
// a path through the sky: low, high, low again; the finger follows it there
const skyPath = (id, y0, up, end) => ({
  tick(w, time, g) {
    const t = w.by[id], a = g.act; still(t); if (!a?.pts || a.arch && a.over) return; const X = Math.max(...a.pts.map(p => Math.abs(p.x))), Y = x => y0 + up * (1 - (x / X) ** 2);
    if (!a.arch) { a.arch = 1; a.dots.children.forEach(e => { e.rotation.x = 0; e.position.y = Y(e.position.x); }); if (a.flag) { a.flag.rotation.x = 0; a.flag.position.y = Y(X); }
      a.aim = (x, y) => { const p = w.onZ(x, y, a.pts[0].z); let b = a.s, bd = 1e9; for (let i = Math.floor(a.s); i <= a.N; i++) { const d = Math.abs(a.pts[i].x - p.x); if (d < bd) { bd = d; b = i; } } if (bd < 2.6) a.goal = Math.max(a.s, b); };
      a.hint = () => { const i = Math.min(a.N, Math.floor(a.s + a.N * .2)), q = a.pts[i], s = w.toS(t.mid()), e = w.toS(V(q.x, Y(q.x) + .6, q.z)); return { x: s.x, y: s.y, to: { x: e.x, y: e.y } }; }; }
    t.g.position.y = Y(t.x) - .6;
  }, done(w) { const t = w.by[id]; t.rise(-2.6, 1.6); end && end(w); } });
// an echo game that uses real animal and nature sounds in place of notes
const sounds = names => ({ tick(w, time, g) { const a = g.act; if (a && !a.nat && a.R) { a.nat = 1; const f = a.snd.bind(a); a.snd = (n, x) => n === 'note' ? w.snd.play(names[x[2]]) : f(n, x); } } });
const string = (w, pre, n) => { const P = []; for (let i = 1; i <= n; i++) { const t = w.by[pre + i]; P.push(t.g.position.clone().add(V(0, .88 * t.s, 0))); } for (let i = 0; i + 1 < n; i++) w.line(P[i], P[i + 1], '#8a5f3c', .018); };
// a soft light that isn't cut off where it meets the ground
const soft = (t, k) => { if (t?.gl) { t.gl.sc = k; t.gl.material.depthTest = false; t.gl.material.opacity = .5; } };
const water = (w, x, z, sx, sy, sz) => { const g = new T.Group(), m = new T.Mesh(new T.BoxGeometry(sx, sy, sz), new T.MeshBasicMaterial({ color: '#2c86b3' })), f = new T.Mesh(new T.BoxGeometry(sx * 1.01, .22, sz * 1.02), new T.MeshLambertMaterial({ color: '#e9faff', emissive: '#7fb8cc' })); m.position.y = sy / 2; f.position.y = sy; g.add(m, f); g.position.set(x, 0, z); w.root.add(g); return g; };
export default { 1: { tick(w, time) { const s = w.by.ship; if (s) { s.b.rotation.z = .05 * Math.sin(time * 1.4); } } , hit(w) { w.snd.play('splash'); } }, 2: { done(w) { w.snd.play('whale'); } },
  3: { start(w) { const m = new T.MeshLambertMaterial({ color: '#5b4a78', emissive: '#241b3a' }), f = new T.MeshLambertMaterial({ color: '#6d3f5e', emissive: '#2a1428' }); for (let i = 0; i < 6; i++) { const r = new T.Mesh(new T.TorusGeometry(4.2 - i * .32, .2, 10, 40, Math.PI), m); r.position.set(0, -.4, 2.6 - i * 1.7); r.scale.set(w.portrait ? .62 : 1.15, 1, 1); w.root.add(r); } const p = new T.Mesh(new T.PlaneGeometry(60, 40), f); p.rotation.x = -Math.PI / 2; p.position.y = -.02; w.root.add(p); const b = new T.Mesh(new T.PlaneGeometry(60, 40), new T.MeshBasicMaterial({ color: '#1a1230' })); b.position.set(0, 6, -9); w.root.add(b); const l = w.get('light'); l.lamp = new T.PointLight('#ffcf80', 6, 14, 1.4); l.lamp.position.y = .6; l.g.add(l.lamp); },
    prog(w, p) { const t = w.get('light'); soft(t, 2 + 4 * p); if (t.lamp) t.lamp.intensity = 6 + 40 * p; }, done(w) { w.snd.play('whale'); } },
  4: { hit(w) { w.snd.play('leaf'); }, done(w) { for (const x of [-.65, .7]) { const g = w.add({ m: 'gourd', at: [x, .1], y: .95, s: .1 }); g.size(1.1, .8); w.puff(g, 'leaf', 16); } w.snd.play('grow'); } } };
