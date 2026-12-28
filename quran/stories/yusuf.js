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
export default { 2: { start(w) { const q = w.get('well'), b = w.add({ id: 'bk', m: 'bucket', at: [0, 0], y: 0, fix: true, s: 1.2 }); b.g.position.set(q.x, .4, q.z + .1); b.glow('#ffe9a8', 1.6); b.show(false); this.r = w.line(V(q.x, 1, q.z + .1), V(q.x, 2.9, q.z + .1), '#c9a26b', .03); this.r.visible = false; }, prog(w, p) { const b = w.get('bk'); b.show(true); b.g.position.y = lerp(.5, 2, p); if (b.gl) b.gl.sc = 2 + 4 * p; }, done(w) { w.puff(w.get('bk'), 'gold', 40); w.snd.play('light'); w.puff(w.get('bk'), 'water', 16); } },
  4: { start(w) { w.add({ id: 'sh', m: 'shirt', at: [0, 0], y: 0, fix: true, s: 1, c: '#e9c36a', glow: '#fff0b8' }); }, tick(w) { const c = w.by.camel, s = w.by.sh; if (!s) return; follow(s, c, 0, 2.15, .1); s.b.rotation.x = -.5; }, done(w) { w.puff(w.get('sh'), 'gold', 40); w.snd.play('light'); } } };
