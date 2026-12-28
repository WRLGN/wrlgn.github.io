// Made by build/make.py: animal voices for every story, then this story's own special moments (build/hooks/).
const CRY = { elephant: 'elephant', whiteelephant: 'elephant', lion: 'lion', lionmouth: 'lion', deer: 'deer', golddeer: 'deer', doe: 'deer', monkey: 'monkey', goldmonkey: 'monkey', goose: 'goose', goldgoose: 'goose', swan: 'goose', cow: 'cow', ox: 'cow', whiteox: 'cow', calf: 'cow', buffalo: 'buffalo', boar: 'boar', dog: 'dog', cat: 'cat', mouse: 'mouse', otter: 'otter', owl: 'owl', frog: 'frog', parrot: 'parrot', woodpecker: 'woodpecker', quail: 'bird', bird1: 'dove', bird2: 'bird', bird3: 'bird' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, start(w, g) { h.start && h.start(w, g); const q = QUIET[k] ? null : w.things.find(t => t.o && CRY[t.o.m]); if (q) w.after(.4, () => cry(w, q)); }, hit(w, i, t, a) { if (!QUIET[k]) cry(w, t) || (a && a.bin && i % 2 === 0 && cry(w, a.bin)); h.hit && h.hit(w, i, t, a); } }; } return o; };
import * as T from 'three'; import { Stage } from '../js/stage.js';
Stage.prototype.lit ||= function (t) { const m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); t.mesh.material = m; t.mesh.castShadow = false; return t; };   // for the moon and stars: bright even at night
const QUIET = {"3": 1, "4": 1};
const H = {
  2: { hit(w, i, t) { t.idle = null; w.after(.25, () => { t.become('lotus'); t.pop(); w.puff(t, 'petal', 14); const x0 = t.x, x = (x0 < 0 ? -1 : 1) * Math.max(1.5, Math.abs(x0)), y0 = t.g.position.y, z0 = t.z, z1 = .6 + (i % 4) * .6; w.tw(2.2, u => { t.g.position.set(x0 + (x - x0) * u + .3 * Math.sin(u * 9) * (1 - u), y0 + (.02 - y0) * u, z0 + (z1 - z0) * u); }); }); }, done(w) { w.time('dusk'); }, pause: 2.2 },
  3: { prog(w, p, i, q) { const g = w.get('gd'); w.rr = (w.rr || 0) + 1; if (w.rr % 36 === 1) { const r = w.ring(g.x, g.z, .4, '#ffe6a0'); w.tw(2.4, u => { r.scale.setScalar(.4 + 7 * u); r.material.opacity = .7 * (1 - u); }, () => w.root.remove(r)); } }, done(w) { w.snd.play('rise'); w.puff(w.get('gd'), 'gold', 30); }, pause: 1.4 },
  4: { hit(w, i, t) { if (i === 0) { t.glow('#fff3b0', 1.6); w.lit(t); } } }
};
export default wrap(H);
