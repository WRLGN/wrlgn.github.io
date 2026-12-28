// Made by build/make.py: animal voices for every story, then this story's own special moments (build/hooks/).
const CRY = { elephant: 'elephant', whiteelephant: 'elephant', lion: 'lion', lionmouth: 'lion', deer: 'deer', golddeer: 'deer', doe: 'deer', monkey: 'monkey', goldmonkey: 'monkey', goose: 'goose', goldgoose: 'goose', swan: 'goose', cow: 'cow', ox: 'cow', whiteox: 'cow', calf: 'cow', buffalo: 'buffalo', boar: 'boar', dog: 'dog', cat: 'cat', mouse: 'mouse', otter: 'otter', owl: 'owl', frog: 'frog', parrot: 'parrot', woodpecker: 'woodpecker', quail: 'bird', bird1: 'dove', bird2: 'bird', bird3: 'bird' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, start(w, g) { h.start && h.start(w, g); const q = QUIET[k] ? null : w.things.find(t => t.o && CRY[t.o.m]); if (q) w.after(.4, () => cry(w, q)); }, hit(w, i, t, a) { if (!QUIET[k]) cry(w, t) || (a && a.bin && i % 2 === 0 && cry(w, a.bin)); h.hit && h.hit(w, i, t, a); } }; } return o; };
import * as T from 'three'; import { Stage } from '../js/stage.js';
Stage.prototype.lit ||= function (t) { const m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); t.mesh.material = m; t.mesh.castShadow = false; return t; };   // for the moon and stars: bright even at night
const QUIET = {"2": 1};
const H = {
  2: { done(w) { w.get('sw').sleep(true); } },
  4: { hit(w, i, t) { w.snd.play('flap'); }, done(w) { const s = w.get('sw'), k = w.portrait ? .55 : 1; s.show(false); const f = w.add({ m: 'swan', at: [0, 0], y: .4, fly: true, fix: true, s: s.s }), x0 = s.x, z0 = s.z; f.g.position.set(x0, .3, z0); w.tw(4.2, u => { const a = u * 6.6; f.g.position.set(x0 + Math.sin(a) * 3.6 * k * Math.min(1, u * 3), .3 + 3.2 * Math.min(1, u * 1.7), z0 - 2.2 + 2.2 * Math.cos(a)); f.face = a + 1.57; }); }, pause: 4 }
};
export default wrap(H);
